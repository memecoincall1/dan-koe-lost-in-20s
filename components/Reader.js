"use client";

import { useEffect, useMemo, useState } from "react";
import Workbook from "./Workbook";

const MIN_FS = 15;
const MAX_FS = 23;

function extractBlockText(block) {
  if (block.text) return block.text;
  if (block.items) {
    return block.items
      .map((it) => (typeof it === "string" ? it : `${it.label || ""} ${it.text || ""}`))
      .join(" ");
  }
  if (block.parts) {
    return block.parts
      .map(
        (p) =>
          `${p.title} ${p.questions.map((q) => q.prompt).join(" ")}`
      )
      .join(" ");
  }
  return "";
}

function readingMinutes(blocks) {
  const text = blocks.map(extractBlockText).join(" ");
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

function SourceCard({ meta, position }) {
  return (
    <aside className={`source source-${position}`}>
      <p className="source-label">
        {position === "top" ? "Nguyên tác tiếng Anh" : "Đọc nguyên tác"}
      </p>
      <p className="source-author">
        {meta.author} <span>{meta.handle}</span>
      </p>
      <p className="source-title">“{meta.originalTitle}”</p>
      <a
        className="btn"
        href={meta.sourceUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        Đọc bài gốc trên X (Twitter) ↗
      </a>
    </aside>
  );
}

export default function Reader({ meta, blocks }) {
  const [progress, setProgress] = useState(0);
  const [theme, setTheme] = useState("light");
  const [fs, setFs] = useState(18);
  const [copied, setCopied] = useState(false);
  const [tocOpen, setTocOpen] = useState(false);
  const [activeId, setActiveId] = useState("");

  const minutes = useMemo(() => readingMinutes(blocks), [blocks]);
  const tocItems = useMemo(
    () =>
      blocks
        .filter((b) => b.id && (b.tocLabel || b.type === "h2"))
        .map((b) => ({ id: b.id, label: b.tocLabel || b.text })),
    [blocks]
  );

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme || "light");
    const stored = parseInt(localStorage.getItem("fontSize") || "", 10);
    if (stored) setFs(stored);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setProgress(max > 0 ? Math.min(100, (h.scrollTop / max) * 100) : 0);

      let current = tocItems[0]?.id || "";
      for (const item of tocItems) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.getBoundingClientRect().top;
          if (top <= 140) {
            current = item.id;
          }
        }
      }
      setActiveId(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [tocItems]);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch (e) {}
  };

  const changeFs = (delta) => {
    const next = Math.min(MAX_FS, Math.max(MIN_FS, fs + delta));
    setFs(next);
    document.documentElement.style.setProperty("--fs", next + "px");
    try {
      localStorage.setItem("fontSize", String(next));
    } catch (e) {}
  };

  const share = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: meta.title, text: meta.description, url });
        return;
      } catch (e) {
        if (e && e.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (e) {
      window.prompt("Sao chép liên kết:", url);
    }
  };

  const activeIndex = tocItems.findIndex((item) => item.id === activeId);
  const nextSection =
    activeIndex >= 0 && activeIndex < tocItems.length - 1
      ? tocItems[activeIndex + 1]
      : null;

  return (
    <>
      <div
        className="progress"
        role="progressbar"
        aria-label="Tiến độ đọc bài viết"
        aria-valuenow={Math.round(progress)}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div className="progress-bar" style={{ width: `${progress}%` }} />
      </div>

      <header className="toolbar">
        <div className="brand-group">
          <span className="brand">Đọc chậm</span>
          <span className="brand-meta" aria-live="off">
            {minutes} phút đọc · {Math.round(progress)}%
          </span>
        </div>
        <div className="tools">
          <button
            type="button"
            onClick={() => changeFs(-1)}
            aria-label="Giảm cỡ chữ"
            title="Giảm cỡ chữ"
            disabled={fs <= MIN_FS}
          >
            A<small>−</small>
          </button>
          <button
            type="button"
            onClick={() => changeFs(1)}
            aria-label="Tăng cỡ chữ"
            title="Tăng cỡ chữ"
            disabled={fs >= MAX_FS}
          >
            A<small>+</small>
          </button>
          <button
            type="button"
            className="theme-btn"
            onClick={toggleTheme}
            aria-label={
              theme === "dark" ? "Chuyển sang chế độ Sáng" : "Chuyển sang chế độ Tối"
            }
            title={theme === "dark" ? "Chế độ Sáng" : "Chế độ Tối"}
          >
            <span aria-hidden="true">{theme === "dark" ? "☀" : "☾"}</span>
            <span className="btn-label">
              {theme === "dark" ? "Sáng" : "Tối"}
            </span>
          </button>
          <button
            type="button"
            onClick={share}
            aria-label="Chia sẻ bài viết"
          >
            {copied ? "Đã chép ✓" : "Chia sẻ"}
          </button>
        </div>
      </header>

      <main className="article">
        <figure className="cover">
          <img
            src="/cover.svg"
            alt="Hình minh họa trừu tượng: một người đứng trước nhiều con đường chưa có tên"
          />
          <figcaption>
            Minh họa bìa cho ấn bản tiếng Việt · Không thuộc nội dung nguyên tác.
          </figcaption>
        </figure>

        <h1>{meta.title}</h1>
        <p className="subtitle">{meta.subtitle}</p>
        <p className="byline">
          Ước tính {minutes} phút đọc · Tác giả: {meta.author} ({meta.handle}) · {meta.date}
        </p>

        <SourceCard meta={meta} position="top" />

        <nav className="toc" aria-label="Mục lục bài viết">
          <div className="toc-top">
            <button
              type="button"
              className="toc-toggle"
              onClick={() => setTocOpen((v) => !v)}
              aria-expanded={tocOpen}
            >
              Mục lục {tocOpen ? "▴" : "▾"}
            </button>
            {nextSection && (
              <a className="toc-next" href={`#${nextSection.id}`}>
                Phần tiếp theo →
              </a>
            )}
          </div>
          <ol className={tocOpen ? "open" : ""}>
            {tocItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={activeId === item.id ? "active" : ""}
                  onClick={() => setTocOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="content">
          {blocks.map((b, i) => {
            switch (b.type) {
              case "h2":
                return (
                  <h2 id={b.id} key={i}>
                    {b.text}
                  </h2>
                );
              case "ul":
                return (
                  <ul id={b.id} key={i}>
                    {b.items.map((it, j) =>
                      typeof it === "string" ? (
                        <li key={j}>{it}</li>
                      ) : (
                        <li key={j}>
                          <strong>{it.label}</strong> {it.text}
                        </li>
                      )
                    )}
                  </ul>
                );
              case "quote":
                return (
                  <blockquote id={b.id} key={i}>
                    <p>{b.text}</p>
                    {b.cite && <cite>{b.cite}</cite>}
                  </blockquote>
                );
              case "note":
                return (
                  <p className="note" id={b.id} key={i}>
                    {b.text}
                  </p>
                );
              case "workbook":
                return <Workbook key={i} parts={b.parts} />;
              default:
                return (
                  <p id={b.id} className={b.className || undefined} key={i}>
                    {b.text}
                  </p>
                );
            }
          })}
        </div>

        <SourceCard meta={meta} position="bottom" />

        <footer className="footer">
          <button type="button" className="btn ghost" onClick={share}>
            {copied ? "Đã sao chép liên kết ✓" : "Sao chép liên kết bài viết"}
          </button>
          <p>
            Bản dịch tiếng Việt phục vụ mục đích đọc chậm và thực hành cá nhân.
            Mọi quyền đối với nội dung nguyên tác thuộc về tác giả Dan Koe (@thedankoe).
          </p>
        </footer>
      </main>
    </>
  );
}
