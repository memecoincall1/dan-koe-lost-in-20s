"use client";

import { useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "lost-in-20s-workbook-v1";
const THIRTY_MINUTES = 30 * 60;

function formatTimer(totalSeconds) {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export default function Workbook({ parts }) {
  const [answers, setAnswers] = useState({});
  const [hydrated, setHydrated] = useState(false);
  const [saveState, setSaveState] = useState("idle"); // idle | saving | saved

  // Bộ đếm ngược 30 phút tùy chọn
  const [secondsLeft, setSecondsLeft] = useState(THIRTY_MINUTES);
  const [timerRunning, setTimerRunning] = useState(false);

  // Tổng hợp ý tưởng & sao chép
  const [showSynthesis, setShowSynthesis] = useState(false);
  const [copiedAll, setCopiedAll] = useState(false);
  const [copiedIdea, setCopiedIdea] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  // Khôi phục ghi chú từ localStorage
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          setAnswers(parsed);
        }
      }
    } catch (e) {}
    setHydrated(true);
  }, []);

  // Tự động lưu vào localStorage khi nội dung thay đổi
  useEffect(() => {
    if (!hydrated) return;
    setSaveState("saving");
    const id = setTimeout(() => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(answers));
        setSaveState("saved");
      } catch (e) {
        setSaveState("idle");
      }
    }, 200);
    return () => clearTimeout(id);
  }, [answers, hydrated]);

  // Bộ đếm ngược 30 phút
  useEffect(() => {
    if (!timerRunning) return;
    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [timerRunning]);

  const totalQuestions = useMemo(
    () => parts.reduce((sum, part) => sum + part.questions.length, 0),
    [parts]
  );

  const answeredCount = useMemo(
    () =>
      parts.reduce(
        (sum, part) =>
          sum +
          part.questions.filter((q) => (answers[q.id] || "").trim().length > 0).length,
        0
      ),
    [parts, answers]
  );

  const firstAnswers = useMemo(() => {
    const a1 = (answers["p1_q1"] || "").trim();
    const a2 = (answers["p2_q1"] || "").trim();
    const a3 = (answers["p3_q1"] || "").trim();
    return { a1, a2, a3 };
  }, [answers]);

  const synthesizedStatement = useMemo(() => {
    const { a1, a2, a3 } = firstAnswers;
    const part1Text = a1 || "[chủ đề / nỗi ám ảnh của bạn ở Phần 1 – Câu 1]";
    const part2Text = a2 || "[những người đi sau bạn vài bước ở Phần 2 – Câu 1]";
    const part3Text = a3 || "[tài liệu, biểu mẫu hoặc công cụ nhỏ nhất ở Phần 3 – Câu 1]";
    return `Tôi sẽ lấy sự ám ảnh của mình về ${part1Text}, chia sẻ và dạy lại nó trên mạng xã hội cho ${part2Text}, đồng thời xây dựng ${part3Text} mà họ sẵn sàng trả tiền để sở hữu.`;
  }, [firstAnswers]);

  const allThreeFirstFilled =
    firstAnswers.a1.length > 0 &&
    firstAnswers.a2.length > 0 &&
    firstAnswers.a3.length > 0;

  const updateAnswer = (id, value) => {
    setAnswers((prev) => ({ ...prev, [id]: value }));
    if (confirmReset) setConfirmReset(false);
  };

  const toggleTimer = () => {
    if (secondsLeft === 0) {
      setSecondsLeft(THIRTY_MINUTES);
      setTimerRunning(true);
      return;
    }
    setTimerRunning((v) => !v);
  };

  const resetTimer = () => {
    setTimerRunning(false);
    setSecondsLeft(THIRTY_MINUTES);
  };

  const copyText = async (text, onSuccess) => {
    try {
      await navigator.clipboard.writeText(text);
      onSuccess(true);
      setTimeout(() => onSuccess(false), 2200);
    } catch (e) {
      window.prompt("Sao chép nội dung:", text);
    }
  };

  const handleCopyAllNotes = () => {
    const lines = [
      "BÀI TẬP 30 PHÚT — TÌM HƯỚNG ĐI RIÊNG (DAN KOE)",
      "==============================================",
      "",
    ];

    parts.forEach((part) => {
      lines.push(part.title);
      lines.push("-".repeat(part.title.length));
      part.questions.forEach((q, idx) => {
        const val = (answers[q.id] || "").trim();
        lines.push(`${idx + 1}. ${q.prompt}`);
        lines.push(`   Trả lời: ${val || "(Chưa trả lời)"}`);
      });
      lines.push("");
    });

    lines.push("TỔNG HỢP Ý TƯỞNG KINH DOANH KHỞI ĐẦU:");
    lines.push(synthesizedStatement);

    copyText(lines.join("\n"), setCopiedAll);
  };

  const handleResetNotes = () => {
    if (!confirmReset) {
      setConfirmReset(true);
      return;
    }
    setAnswers({});
    setShowSynthesis(false);
    setConfirmReset(false);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (e) {}
  };

  return (
    <section className="workbook" aria-label="Bài tập thực hành 30 phút">
      <div className="workbook-header">
        <div>
          <p className="workbook-eyebrow">Sổ tay thực hành tương tác</p>
          <p className="workbook-status">
            Đã trả lời {answeredCount}/{totalQuestions} câu hỏi
            {saveState === "saved" && " · Đã tự động lưu trên trình duyệt"}
            {saveState === "saving" && " · Đang lưu..."}
          </p>
        </div>

        <div className="timer-box" aria-label="Bộ đếm ngược 30 phút">
          <span
            className={`timer-readout ${secondsLeft === 0 ? "done" : ""}`}
            aria-live="off"
          >
            {formatTimer(secondsLeft)}
          </span>
          <div className="timer-actions">
            <button
              type="button"
              className="wb-btn subtle"
              onClick={toggleTimer}
            >
              {secondsLeft === 0
                ? "Chạy lại 30 phút"
                : timerRunning
                ? "Tạm dừng"
                : secondsLeft < THIRTY_MINUTES
                ? "Tiếp tục"
                : "Bắt đầu 30 phút"}
            </button>
            {(timerRunning || secondsLeft < THIRTY_MINUTES) && (
              <button
                type="button"
                className="wb-btn ghost"
                onClick={resetTimer}
                aria-label="Đặt lại đồng hồ 30 phút"
              >
                Đặt lại
              </button>
            )}
          </div>
        </div>
      </div>

      {secondsLeft === 0 && (
        <div className="timer-banner" role="status">
          Hết 30 phút rồi! Đừng quá cầu toàn — hãy nhấn nút tổng hợp ý tưởng ở cuối
          bài tập để xem điểm khởi đầu của bạn.
        </div>
      )}

      <div className="workbook-parts">
        {parts.map((part) => (
          <div className="workbook-part" key={part.id}>
            <h3>{part.title}</h3>
            <div className="workbook-questions">
              {part.questions.map((q, idx) => {
                const value = answers[q.id] || "";
                return (
                  <div className="workbook-field" key={q.id}>
                    <label htmlFor={q.id}>
                      <span className="q-num">{idx + 1}.</span> {q.prompt}
                    </label>
                    <textarea
                      id={q.id}
                      rows={3}
                      value={value}
                      onChange={(e) => updateAnswer(q.id, e.target.value)}
                      placeholder={q.placeholder}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="workbook-footer">
        <div className="workbook-actions">
          <button
            type="button"
            className="btn"
            onClick={() => setShowSynthesis((v) => !v)}
          >
            {showSynthesis
              ? "Ẩn bản tổng hợp ý tưởng"
              : "Tổng hợp ý tưởng kinh doanh của tôi"}
          </button>
          <button
            type="button"
            className="btn ghost"
            onClick={handleCopyAllNotes}
          >
            {copiedAll ? "Đã sao chép ghi chú ✓" : "Sao chép toàn bộ ghi chú"}
          </button>
          {answeredCount > 0 && (
            <button
              type="button"
              className={`wb-btn danger ${confirmReset ? "armed" : ""}`}
              onClick={handleResetNotes}
            >
              {confirmReset ? "Nhấn lại để xác nhận xóa" : "Xóa ghi chú"}
            </button>
          )}
        </div>

        {showSynthesis && (
          <div className="synthesis-card" role="region" aria-label="Tuyên bố ý tưởng kinh doanh khởi đầu">
            <p className="synthesis-label">
              Tuyên bố khởi đầu của bạn (ghép từ câu trả lời số 1 của 3 phần)
            </p>
            <p className="synthesis-text">“{synthesizedStatement}”</p>
            {!allThreeFirstFilled && (
              <p className="synthesis-hint">
                Gợi ý: Hãy điền câu trả lời đầu tiên ở cả 3 phần để hoàn thiện tuyên
                bố khởi đầu cụ thể cho riêng bạn.
              </p>
            )}
            <div className="synthesis-actions">
              <button
                type="button"
                className="wb-btn subtle"
                onClick={() => copyText(synthesizedStatement, setCopiedIdea)}
              >
                {copiedIdea ? "Đã sao chép tuyên bố ✓" : "Sao chép tuyên bố này"}
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
