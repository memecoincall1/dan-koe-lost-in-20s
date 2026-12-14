// Nội dung đầy đủ bản dịch tiếng Việt bức thư của Dan Koe.
// Mỗi block: { type: "h2" | "p" | "ul" | "quote" | "note" | "workbook", ... }

export const meta = {
  title: "Tôi 30 tuổi. Nếu bạn đang cảm thấy lạc lối ở tuổi 20, hãy đọc bức thư này",
  subtitle:
    "Về cảm giác bất định ở tuổi đôi mươi, học bằng cách bắt tay vào xây dựng, trạng thái dòng chảy (flow) và bài tập 30 phút tìm ra hướng đi của riêng bạn.",
  description:
    "Bản dịch tiếng Việt đầy đủ bức thư của Dan Koe: \"Tôi 30 tuổi. Nếu bạn đang cảm thấy lạc lối ở tuổi 20, hãy đọc bức thư này\" — học qua thực hành, tâm lý học về dòng chảy, trò chơi vô hạn và bài tập thực hành 30 phút.",
  author: "Dan Koe",
  handle: "@thedankoe",
  sourceUrl: "https://x.com/thedankoe/status/2132159151375876178",
  originalTitle: "I'm 30. If you feel lost in your 20s, read this",
  date: "Bản dịch tiếng Việt",
};

export const workbookParts = [
  {
    id: "part1",
    title: "Phần 1 – Tại sao họ chọn bạn (Thương hiệu)",
    questions: [
      {
        id: "p1_q1",
        prompt:
          "Bạn đã bị ám ảnh bởi điều gì suốt nhiều năm qua, ngay cả khi chẳng ai trả tiền cho bạn vì điều đó?",
        placeholder: "Ví dụ: Tối ưu hóa quy trình làm việc, thiết kế tối giản, tâm lý học hành vi, nấu ăn lành mạnh...",
      },
      {
        id: "p1_q2",
        prompt:
          "Vấn đề nào bạn đã tự giải quyết được cho chính mình mà những người khác vẫn đang chật vật?",
        placeholder: "Ví dụ: Vượt qua sự trì hoãn, tự học lập trình từ số 0, xây thói quen đọc sách mỗi ngày...",
      },
      {
        id: "p1_q3",
        prompt: "Bạn của 2 năm trước là ai, và con người đó lúc ấy đã cần gì?",
        placeholder: "Ví dụ: Sinh viên mới ra trường mất định hướng, cần một lộ trình tự học thực tế...",
      },
    ],
  },
  {
    id: "part2",
    title: "Phần 2 – Ai sẽ biết đến bạn (Nội dung)",
    questions: [
      {
        id: "p2_q1",
        prompt: "Ai là những người đang đi sau bạn vài bước trên cùng một hành trình?",
        placeholder: "Ví dụ: Các bạn trẻ 20-25 tuổi mới bắt đầu tự học thiết kế hoặc muốn làm freelance...",
      },
      {
        id: "p2_q2",
        prompt: "Những người đó thường dành thời gian ở đâu trên mạng?",
        placeholder: "Ví dụ: YouTube, Threads, X (Twitter), các hội nhóm Facebook chuyên ngành, Substack...",
      },
      {
        id: "p2_q3",
        prompt: "Một năm nữa, bạn muốn họ nói gì về bạn?",
        placeholder: "Ví dụ: \"Nhờ theo dõi bạn ấy mà mình đã dám bắt tay làm dự án đầu tiên...\"",
      },
    ],
  },
  {
    id: "part3",
    title: "Phần 3 – Bạn sẽ tạo ra gì cho họ (Sản phẩm)",
    questions: [
      {
        id: "p3_q1",
        prompt:
          "Thứ nhỏ nhất bạn có thể tạo ra để giúp họ tiến thêm một bước là gì? Một bài viết, một tài liệu hướng dẫn, một biểu mẫu (template), một công cụ, v.v.?",
        placeholder: "Ví dụ: Một bộ Notion template quản lý dự án cá nhân hoặc tài liệu hướng dẫn 10 trang...",
      },
      {
        id: "p3_q2",
        prompt: "Bạn sẽ phải học thêm điều gì để tạo ra nó?",
        placeholder: "Ví dụ: Cách viết hướng dẫn súc tích, cách đóng gói sản phẩm số, thiết kế giao diện cơ bản...",
      },
      {
        id: "p3_q3",
        prompt: "Điều gì sẽ khiến việc này đủ độ khó để giữ cho bạn luôn hứng thú?",
        placeholder: "Ví dụ: Tự đặt mục tiêu có 10 người dùng thử trong 14 ngày và cải tiến theo phản hồi thật...",
      },
    ],
  },
];

export const blocks = [
  // MỞ ĐẦU
  {
    type: "p",
    id: "mo-dau",
    tocLabel: "Mở đầu",
    text: "Trong tương lai gần...\nSẽ không có sự nghiệp nào ổn định.\nSẽ không có công việc nào được đảm bảo.\nSẽ không có một \"kỹ năng hái ra tiền\" duy nhất nào để bạn học.\nSẽ không có mô hình kinh doanh, sản phẩm hay dịch vụ chắc chắn nào để bạn cung cấp.",
  },
  {
    type: "p",
    text: "Thực ra... tôi rút lại lời nói đó. Mọi thứ đã như vậy rồi. Từ trước đến nay vẫn luôn như vậy.",
  },
  {
    type: "p",
    text: "Chúng ta đã bị nhồi sọ một lời nói dối rằng mọi thứ vốn dĩ phải chắc chắn. Rằng chúng ta chỉ cần đi học, kiếm một công việc, và rồi mọi thứ sẽ ổn thỏa. Và chúng ta đã tin sái cổ điều đó.",
  },
  {
    type: "p",
    text: "Cái bẫy lớn nhất là tin rằng đến một lúc nào đó bạn sẽ \"thành công\", nơi bạn có thể dừng lại và an hưởng phần đời còn lại. Bởi vì nếu bạn hiểu về entropy (sự hỗn loạn) — rằng mọi thứ đều sẽ sụp đổ trừ khi bạn liên tục đổ năng lượng vào nó — bạn sẽ hiểu câu nói \"dậm chân tại chỗ đồng nghĩa với cái chết\" không chỉ là một câu châm ngôn sáo rỗng. Đó là thực tế phũ phàng: ngay khoảnh khắc bạn ngừng di chuyển, ngừng học hỏi và ngừng dấn thân vào quá trình thử-và-sai, tâm trí và cuộc đời bạn sẽ bắt đầu rơi vào hỗn loạn.",
  },
  {
    type: "p",
    text: "Nhưng đây không phải chuyện gì mới mẻ. Nó chỉ đang bị phóng đại lên vì AI đang buộc loài người phải thay đổi cách hành xử trong thế giới này.",
  },
  {
    type: "p",
    text: "Ở tuổi 20 (hoặc ở bất kỳ độ tuổi nào, bởi thế giới đang khiến tất cả mọi người cảm thấy bất định hệt như khi họ ở tuổi 20), những câu hỏi lớn nhất trong đầu bạn luôn xoay quanh việc bạn định làm gì với phần đời còn lại.\nBạn nên học kỹ năng gì?\nBạn sẽ làm công việc gì để kiếm tiền?\nBạn sẽ sử dụng thời gian của mình như thế nào, khi giờ đây không còn bố mẹ chu cấp hay trường học làm \"vùng đệm\" trước khi bước vào đời thực?",
  },
  {
    type: "p",
    text: "Tôi tin đây là một trong những bức thư quan trọng nhất của mình.\nNhưng nhiều người trong số các bạn sẽ không cảm thấy vậy, bởi tâm trí bạn sẽ chống lại bạn trong bài thực hành ở gần cuối thư.\nTất cả những gì tôi mong muốn là bạn hãy dành thời gian ngẫm nghĩ sâu sắc những gì tôi chia sẻ ở đây, và kiên trì vượt qua cảm giác bất định tột độ khi chúng ta cùng nhau tìm xem bạn nên làm gì với tương lai của mình.",
  },
  {
    type: "note",
    text: "(Quảng cáo: Nếu bạn đang xây dựng thương hiệu cá nhân hoặc đang ấp ủ ý định bắt đầu nhưng không biết nói gì để thu hút người theo dõi, cảm thấy mình đang nói lặp lại những gì người khác đã nói, hoặc cạn kiệt ý tưởng để xây dựng uy tín — tôi sắp tổ chức một buổi workshop cùng Paul Musso, người đã tăng trưởng từ 0 lên 26.000 người theo dõi chỉ bằng cách chia sẻ về những sở thích cá nhân và vừa nghỉ việc toàn thời gian. Anh ấy sẽ chia sẻ phương pháp này sau 2 ngày nữa. Hãy đăng ký trước lúc đó nếu bạn quan tâm.)",
  },

  // PHẦN I
  {
    type: "h2",
    id: "phan-1",
    tocLabel: "I – Hãy bắt tay vào xây dựng một thứ gì đó",
    text: "I – Nếu bạn thấy lạc lối, hãy bắt tay vào xây dựng một thứ gì đó. Ngay cả khi đó không phải \"đam mê\" của bạn.",
  },
  {
    type: "p",
    text: "Cách mọi người học một thứ mới đang bị ngược đời.\nHãy lấy Photoshop làm một ví dụ cũ kỹ.\nCách học \"bình thường\" là mua một khóa học, lên YouTube, hoặc theo học một khóa thiết kế đại học suốt 3 tháng, cố gắng học thuộc từng tính năng, công cụ và chức năng bên trong Photoshop trước khi thực sự tạo ra một bức ảnh nào.\nRồi đến khi cần làm ra một sản phẩm thực tế, bạn hoàn toàn mù tịt không biết phải làm gì. Chính lúc này bạn mới thực sự bắt đầu học. Bạn có một dự án đang làm, bạn đụng phải một trở ngại, và thế là bạn đi tìm một hướng dẫn cụ thể để vượt qua nó, hoặc nhờ AI chỉ cách làm, hay bảo AI làm hộ luôn.",
  },
  {
    type: "p",
    text: "Nếu bạn bắt đầu xây dựng hoặc sáng tạo trước, bạn sẽ học nhanh hơn gấp bội.\nGiống như học chơi guitar vậy.\nBạn có thể ngồi nghiên cứu nhạc lý và học từng nốt nhạc, từng hợp âm; hoặc bạn chọn một bài hát mình muốn chơi, rồi tìm cách bấm nốt đầu tiên, nốt thứ hai, và cứ thế tiếp tục. Đến khi người A mất cả tháng trời chỉ để học hợp âm La trưởng (A) là gì, thì bạn đã dùng nó để đệm xong cả một bài hát rồi.",
  },
  {
    type: "p",
    text: "Cách học tốt nhất là chọn một thứ để xây dựng, sau đó học bất cứ thứ gì cần thiết để hoàn thành nó. Đó là cách bạn sinh tồn trong bất kỳ bối cảnh bất định nào.\nTrong tương lai, việc bạn học kỹ năng gì không còn quan trọng nữa. Điều quan trọng là bạn có thể học bất kỳ kỹ năng nào một cách nhanh chóng, và xây dựng ra thứ gì đó được coi là có giá trị dựa trên bối cảnh công nghệ, văn hóa và cơ hội hiện tại.",
  },
  {
    type: "p",
    text: "Điều tương tự cũng áp dụng cho công việc hay cách bạn dự định sinh tồn.\nHầu hết mọi người vẫn đang làm ngược. Điều tồi tệ nhất bạn có thể làm là để bản thân được đào tạo vào một vị trí do người khác sắp đặt — người nắm quyền kiểm soát hướng đi của thứ đang được xây dựng. Ngay giây phút họ quyết định chuyển hướng (mà chắc chắn họ sẽ làm vậy, vì họ cũng cần sinh tồn, và bản năng sinh tồn luôn lấn át việc làm một người tốt), sinh kế của bạn sẽ bị đe dọa.\nNếu nền tảng Eden của tôi bằng cách nào đó trở nên lỗi thời, tôi sẽ rất buồn, nhưng chúng tôi sẽ chuyển hướng cực nhanh, và tôi tin chắc chúng tôi có thể đạt lại mức doanh thu vài triệu đô một năm chỉ trong vòng khoảng một tháng. Tất nhiên, tôi có kinh nghiệm để làm được điều đó, nhưng bạn chỉ có thể có được kinh nghiệm ấy bằng cách xây dựng một thứ gì đó, thất bại, chuyển hướng và kiên trì — vậy nên tốt hơn hết là bạn hãy bắt đầu xây dựng ngay từ bây giờ. Phản ứng ngụy biện thường thấy cho điều này là mặc định rằng những người khác không phải bắt đầu từ con số không.",
  },
  {
    type: "note",
    text: "(Bên lề: Tôi đã đúc kết mọi thứ mình học được từ việc xây dựng doanh nghiệp một người trị giá 10 triệu đô vào file PDF này. Bạn có thể tải về, miễn là bạn vừa học vừa bắt tay vào xây dựng một thứ gì đó).",
  },
  {
    type: "p",
    text: "Ở tuổi 20, có một lý do khiến bạn cảm thấy lạc lối.\nVào những năm 1960, nhà tâm lý học James Marcia đã phỏng vấn các sinh viên đại học về sự nghiệp và niềm tin của họ. Ông phát hiện ra rằng việc bạn trở thành ai phụ thuộc vào hai yếu tố: sự khám phá (thử nghiệm nhiều thứ, đặt câu hỏi về con đường được vạch sẵn) và sự cam kết (chọn một thứ và dốc toàn lực vào nó).",
  },
  {
    type: "p",
    text: "Bạn cảm thấy lạc lối vì bạn đang rơi vào một trong 3 nhóm đầu tiên:",
  },
  {
    type: "ul",
    items: [
      {
        label: "Phân tán (Diffusion):",
        text: "Bạn chưa khám phá, và cũng chưa cam kết. Đây chính xác là cảm giác lạc lối.",
      },
      {
        label: "Đóng khung (Foreclosure):",
        text: "Bạn cam kết mà không khám phá. Bạn đi theo con đường bố mẹ, nhà trường hoặc một công ty giao cho bạn. Đây là kiểu người được đào tạo để ngồi vào một vị trí có sẵn.",
      },
      {
        label: "Trì hoãn (Moratorium):",
        text: "Bạn đang khám phá, nhưng không chịu cam kết. Đây là kiểu người suốt ngày hỏi \"nên học kỹ năng gì?\". Hết khóa học này đến khóa học khác. Hết video này đến video khác. Mắc kẹt trong \"địa ngục hướng dẫn\" (tutorial hell).",
      },
      {
        label: "Thành tựu (Achievement):",
        text: "Bạn đã khám phá, và sau đó cam kết. Bạn chọn một thứ và xây dựng nó.",
      },
    ],
  },
  {
    type: "p",
    text: "Tự xây dựng một thứ của riêng mình — chứ không phải chạy theo tấm bằng hay công việc mà bố mẹ hoặc xã hội kỳ vọng — chính là cách bạn vừa khám phá vừa cam kết cùng một lúc. Bạn cam kết với một dự án, và chính dự án đó ép bạn phải thử những điều mà bình thường bạn chẳng bao giờ nghĩ tới. Nếu nó thất bại thì cũng chẳng sao cả, vì đằng nào bạn cũng dùng thời gian đó làm gì khác đâu?",
  },
  {
    type: "p",
    text: "Nói thẳng ra, hãy ngừng lo lắng xem phải học kỹ năng gì để đảm bảo tương lai một cách thần kỳ. Mọi thứ chưa bao giờ vận hành theo cách đó. Hãy tập trung xây dựng thứ gì đó có giá trị, và học những kỹ năng cần thiết để biến nó thành hiện thực, đưa nó đến trước mắt mọi người, và khiến họ quan tâm.\nVấn đề là những gì được coi là có giá trị luôn thay đổi. Một kỹ năng từng được trả lương hậu hĩnh 5 năm trước có thể hôm nay đã bị AI làm miễn phí.",
  },

  // PHẦN II
  {
    type: "h2",
    id: "phan-2",
    tocLabel: "II – Trạng thái dòng chảy và ý nghĩa cuộc đời",
    text: "II – Nếu bạn không tự xây dựng thứ của riêng mình, cuộc đời mặc định sẽ trở nên vô nghĩa.",
  },
  {
    type: "quote",
    text: "\"Trạng thái dòng chảy (flow) thường xuất hiện khi chúng ta đối mặt với những nhiệm vụ nằm trong khả năng hoàn thành. Thứ hai, chúng ta phải có khả năng tập trung vào việc đang làm. Thứ ba và thứ tư, sự tập trung đó khả thi vì nhiệm vụ có mục tiêu rõ ràng và mang lại phản hồi tức thì. Thứ năm, ta hành động với sự nhập tâm sâu sắc nhưng nhẹ nhàng, gạt bỏ khỏi tâm trí mọi lo âu và bức bối của đời thường. Thứ sáu, những trải nghiệm thú vị cho phép con người thực thi quyền kiểm soát đối với hành động của mình. Thứ bảy, nỗi bận tâm về cái tôi biến mất, nhưng nghịch lý thay, cảm nhận về bản thân lại trỗi dậy mạnh mẽ hơn sau khi trạng thái dòng chảy kết thúc. Cuối cùng, cảm nhận về thời gian bị biến đổi; hàng giờ trôi qua như vài phút, và vài phút có thể kéo dài như hàng giờ.\"",
    cite: "— Mihaly Csikszentmihalyi",
  },
  {
    type: "p",
    text: "Hỗn loạn là trạng thái tự nhiên của tâm trí.\nKhi không có nhiệm vụ, hay không có gì để dồn sức vào, sự chú ý bắt đầu lang thang về phía căng thẳng và lo âu.\nBộ não làm điều này có chủ đích. Nó tiến hóa để rà quét các mối đe dọa nhằm ngăn bạn nghỉ ngơi quá lâu. Và nếu ngẫm kỹ, các kết quả tồi tệ luôn nhiều hơn các kết quả tốt đẹp gấp bội, nên một tâm trí lang thang thường tự tìm đường đến với những viễn cảnh tiêu cực.\nKhi bạn nghĩ về sức khỏe, những viễn cảnh xấu bao gồm bệnh tim, loại thực phẩm nào không gây ung thư (vì theo mạng xã hội, món nào giờ cũng gây ung thư, kể cả đồ ăn lành mạnh), hay việc trở nên yếu ớt khi về già. Trong khi đó, kết quả tốt đẹp ở đầu kia chỉ đơn giản là: có sức khỏe tốt. Kinh doanh cũng vậy. Tâm trí bạn có thể vẽ ra vô vàn kịch bản tồi tệ, nhưng kết quả tốt đẹp chính yếu chỉ có một: thành công về tài chính.",
  },
  {
    type: "p",
    text: "Liều thuốc giải cho sự chú ý phân tán, lang thang này chính là trạng thái dòng chảy (flow).\nTheo Mihaly Csikszentmihalyi, trạng thái dòng chảy đại diện cho sự trật tự trong tâm trí. Đó là khi sự chú ý được gom về một mối, mọi suy nghĩ, cảm xúc và ý định đều hướng thẳng vào một mục tiêu duy nhất. Không còn chút chú ý nào dư thừa cho sự lo âu, và khái niệm về cái tôi dường như tan biến. Dòng chảy được xem là một trong những trạng thái ý thức đáng tận hưởng nhất — nếu không muốn nói là nhất.",
  },
  {
    type: "p",
    text: "Vậy nên, một con đường dẫn đến cuộc sống tốt đẹp là gia tăng cả thời lượng lẫn tần suất của trạng thái dòng chảy, đồng thời giảm bớt thời gian \"không làm gì cả\". Do đó, có một thứ để xây dựng là con đường khả thi để đạt được điều đó, bởi nó đòi hỏi những mục tiêu tự thân tạo ra, chứ không phải mục tiêu bị áp đặt.",
  },
  {
    type: "p",
    text: "Xin đừng nhầm lẫn giữa \"không làm gì cả\" và \"nghỉ ngơi\". Nghỉ ngơi không phải là không làm gì. Nghỉ ngơi là một mục tiêu có chủ đích, và là đối trọng hữu ích cho công việc, đặc biệt trong thế giới ngày nay khi việc làm việc quá sức được đeo lên như một huy chương danh dự. Việc buông trôi bản thân và cuộc đời bằng cách không chọn một hướng đi có lợi mới chính là thứ dẫn đến sự hỗn loạn nội tâm khủng khiếp.",
  },
  {
    type: "p",
    text: "Vậy đâu là điều kiện để đạt được trạng thái ý thức dòng chảy?",
  },
  {
    type: "p",
    text: "Khi mức độ thử thách của mục tiêu quá cao so với kỹ năng của bạn, bạn sẽ lo âu. Điều này dẫn đến trạng thái mất phương hướng (anomie) — bạn không biết điều gì xứng đáng với năng lượng của mình. Đây chính là nơi kiểu người \"học trước làm sau\" mắc kẹt. Họ không biết nên nhắm vào đâu, nên mục tiêu nào cũng thấy quá lớn để bắt đầu.",
  },
  {
    type: "p",
    text: "Khi mức độ thử thách của mục tiêu quá thấp so với kỹ năng của bạn, bạn sẽ chán nản. Điều này dẫn đến sự tha hóa (alienation) — bạn biết mình muốn gì nhưng không thể dồn năng lượng vào đó. Đây là lúc cảm giác ghét công việc của mình xuất hiện. Bởi ở một công việc làm thuê, sẽ đến lúc chuỗi nhiệm vụ lặp đi lặp lại mỗi ngày trở nên quá dễ dàng. Nó không còn thách thức bộ kỹ năng của bạn nữa. Thế là bạn bắt đầu sống trong sự nhàm chán, không có mục tiêu tự thân, và một lần nữa, tâm trí bạn rơi vào hỗn loạn — và bạn nghĩ mình bất lực, vì sự sinh tồn của bạn phụ thuộc vào nguồn thu nhập đó, và bạn tin mình không đủ thời gian để học kỹ năng mới hay tự tạo ra sự nghiệp bằng cách xây dựng thứ gì đó của riêng mình.",
  },
  {
    type: "p",
    text: "Trong các nghiên cứu dùng \"máy nhắn tin\" (beeper) của Csikszentmihalyi, những người tham gia mang theo thiết bị phát tín hiệu ngẫu nhiên trong ngày. Mỗi lần máy kêu, họ ghi lại việc mình đang làm và cảm xúc lúc đó.\nKết quả cho thấy con người rơi vào trạng thái dòng chảy khi làm việc nhiều hơn khi nghỉ ngơi giải trí. Thời gian rảnh rỗi cho phép tâm trí lang thang, lo lắng và căng thẳng về những điều tiêu cực. Tuy nhiên, ngay cả khi đang làm việc, họ vẫn ước mình đang làm một việc khác, bởi họ không làm công việc mà họ thấy có ý nghĩa.",
  },
  {
    type: "p",
    text: "Bí mật ở đây — nghe tưởng chừng quá hiển nhiên — là hãy xây dựng thứ gì đó bạn thấy có ý nghĩa, và tìm cách biến nó thành công việc toàn thời gian, để bạn làm chủ được việc mình làm, thời lượng làm và thời điểm làm.\nNói cách khác, lối thoát duy nhất khỏi cảm giác lạc lối và tuyệt vọng là dấn thân vào con đường khởi nghiệp / tự kinh doanh. Đó là con đường duy nhất trao cho bạn quyền kiểm soát sự tương xứng giữa kỹ năng và thử thách, cho phép bạn tự điều tiết lượng \"dòng chảy\" và niềm vui trong đời. Tất nhiên cuộc sống phức tạp hơn thế, nhưng nhìn ở góc độ rộng lớn, tôi tin điều này hoàn toàn đúng.",
  },
  {
    type: "p",
    text: "Nhưng điều đó không có nghĩa là khởi nghiệp không hỗn loạn, hay lúc nào bạn cũng thấy tuyệt vời. Không hề. Sự khác biệt giữa đi làm thuê và tự xây dựng kinh doanh là bạn thực sự có thể làm gì đó để giải quyết sự hỗn loạn. Đó là toàn bộ bản chất của nó. Kinh doanh là nghệ thuật giải quyết vấn đề, và nếu bạn không nhìn nhận sự hỗn loạn trong đời mình như một vấn đề có thể giải quyết được, thì bạn đang làm sai cách.",
  },
  {
    type: "p",
    text: "Điều đó vẫn để lại một câu hỏi: làm thế quái nào để chúng ta quyết định nên xây dựng cái gì?",
  },

  // PHẦN III
  {
    type: "h2",
    id: "phan-3",
    tocLabel: "III – Làm sao để biết mình nên làm gì với cuộc đời",
    text: "III – Làm sao để biết mình nên làm gì với cuộc đời (cảm giác này sẽ không bao giờ biến mất)",
  },
  {
    type: "p",
    text: "Nỗi sợ lớn nhất của tôi là giữ nguyên một bộ dạng cho đến hết đời.\nThức dậy ở tuổi 40 (bởi nếu nhìn xung quanh, ai cũng đang ngủ mê; bạn chỉ cần tỉnh táo hơn một chút thôi là đã thành công rồi) và không hiểu thời gian đã trôi đi đâu.\nMở mắt vào buổi sáng và lập tức nã vào mắt ánh sáng xanh cùng hàng trăm ý kiến từ những người xa lạ trên internet trước khi bạn kịp có thời gian tự suy nghĩ cho chính mình.\nẤy vậy mà tất cả chúng ta lại sa vào cái bẫy đó quá dễ dàng.",
  },
  {
    type: "p",
    text: "Tôi tin rằng con người có hai động lực cốt lõi dẫn lối đến việc chạm tới tiềm năng của bản thân.\nHầu hết mọi người đều kìm nén hai động lực này, hoặc thậm chí không nhận ra chúng.\nNhững người tò mò về chúng, tò mò về tiềm năng của mình, thì không thể ngừng nghĩ về nó. Nó khiến họ trằn trọc hàng đêm. Đó là lý do họ bị ám ảnh bởi việc đi tìm câu trả lời cho \"kỹ năng tốt nhất nên học là gì\".",
  },
  {
    type: "ul",
    items: [
      {
        label: "Động lực thứ nhất là sự khác biệt hóa (differentiation)",
        text: "— hay trở nên độc bản.",
      },
      {
        label: "Động lực thứ hai là sự hòa nhập/kết nối (integration)",
        text: "— hay đóng góp vào một điều gì đó lớn lao hơn bản thân mình.",
      },
    ],
  },
  {
    type: "p",
    text: "Điều này phản ánh ngay trong sinh học và tự nhiên. Bạn khởi đầu là một tế bào duy nhất phân chia thành nhiều tế bào giống hệt nhau, nhưng sau đó tiếp tục phân hóa để trở thành những tế bào tim, phổi, thần kinh, xương và da độc đáo. Cùng lúc đó, các tế bào ấy kết nối lại thành các cơ quan và hệ thống giao tiếp với nhau qua dây thần kinh, máu và hormone.\nBạn chỉ thực sự trở thành một sinh thể sống khi cả hai quá trình này cùng diễn ra — và ngày nay rất nhiều người trông chẳng khác gì những xác sống biết đi.",
  },
  {
    type: "p",
    text: "Hãy nhìn vào mô hình phân loại này:",
  },
  {
    type: "ul",
    items: [
      {
        label: "Kẻ đứng xem (The Spectator):",
        text: "Không làm cả hai. Họ tiêu thụ cả ngày và không xây dựng gì cả. Đây là vị trí tệ nhất.",
      },
      {
        label: "Bánh răng (The Cog):",
        text: "Hòa nhập nhưng không khác biệt hóa. Họ là một phần của thứ gì đó lớn lao hơn, nhưng bất kỳ ai cũng có thể thay thế họ. Đó là phần lớn các công việc làm thuê.",
      },
      {
        label: "Ẩn sĩ (The Hermit):",
        text: "Khác biệt hóa nhưng không hòa nhập. Họ tạo ra thứ gì đó độc đáo, nhưng chẳng ai bao giờ nhìn thấy. Đây là hình mẫu \"nghệ sĩ nghèo đói\".",
      },
      {
        label: "Người kiến tạo (The Builder):",
        text: "Làm được cả hai. Họ tạo ra thứ mà chỉ họ mới có thể tạo ra, và đưa nó đến trước những người đang cần nó.",
      },
    ],
  },
  {
    type: "p",
    text: "Đây là lý do câu hỏi \"nên học kỹ năng gì\" là một câu hỏi tồi. Chỉ một kỹ năng đơn thuần chỉ biến bạn thành một Bánh răng giỏi hơn hoặc một Ẩn sĩ tài năng hơn mà thôi.",
  },
  {
    type: "p",
    text: "Xây dựng (Building) là hoạt động duy nhất nuôi dưỡng cả hai động lực cùng một lúc.\nMỗi dự án sáng tạo (một kênh YouTube, một bản tin newsletter, một sản phẩm số) giúp bạn trở nên là chính mình hơn.\nMỗi người nhận được giá trị từ nó (một độc giả, một học viên, một khách hàng) giúp bạn trở thành một phần của thứ gì đó lớn lao hơn chính bạn.",
  },
  {
    type: "p",
    text: "Đây cũng là lý do chúng ta thấy trò chơi điện tử (game) cuốn hút đến vậy. Bạn có thể dễ dàng đắm chìm hàng tuần, hàng tháng, thậm chí hàng năm để cày cấp cho nhân vật của mình, vì mọi điều kiện của trạng thái dòng chảy đều hội tụ đủ ở đó. Một trò chơi có sự đánh đổi (cái giá phải trả), có mục tiêu rõ ràng, phản hồi tức thì, và độ khó tăng dần ngay khi kỹ năng của bạn tăng lên.",
  },
  {
    type: "p",
    text: "Vì vậy, vấn đề không phải là bạn thiếu kỷ luật hay thiếu tập trung. Bạn có thừa những thứ đó. Vấn đề là bạn không nhìn thực tế như một trò chơi, bởi bạn đang sống như một nhân vật phụ (NPC) trong trò chơi mà xã hội bày sẵn ra cho bạn.",
  },
  {
    type: "p",
    text: "Tôi sẽ nói thẳng với bạn điều này:\nBạn cần bắt đầu một công việc kinh doanh (business). Tôi không quan tâm nếu bạn nghĩ \"kinh doanh\" là một từ nghe thật thực dụng, hay toàn là chuyện bán chác, hay bất kỳ định kiến chưa từng được kiểm chứng nào bạn đang ôm giữ về nó. Và thẳng thắn mà nói, sẽ luôn có những thứ con người thấy giá trị và sẵn sàng trả tiền, ngay cả khi AI tiếp tục phát triển và thay đổi bức tranh giá trị với tốc độ chóng mặt. Nếu bạn điều hành một doanh nghiệp, bạn có thể thích nghi và chuyển hướng trước mọi biến động. Nếu bạn chỉ đi làm thuê tại một công ty đang phải xoay xở thích nghi, thì ngay khi bộ kỹ năng của bạn không còn giá trị, bạn sẽ bị buộc phải đi tìm một công việc khác — hoặc cuối cùng cũng phải cam kết tự tạo ra thứ của riêng mình.",
  },
  {
    type: "p",
    text: "Nhân tiện, bắt đầu kinh doanh không có nghĩa là phải lập một công ty tỷ đô. Không hề. Doanh nghiệp của bạn có thể kiếm 10.000 đô, 20.000 đô, sáu con số, hoặc xa đến mức nào tùy bạn muốn — bởi bạn có quyền đặt ra mục tiêu cao hơn, rồi thu thập nguồn lực và học các kỹ năng cần thiết để chạm tới mục tiêu đó. Đó là vẻ đẹp của thế giới ngày nay. Chỉ với một cá nhân, bạn có thể đi xa đến mức không tưởng.",
  },
  {
    type: "p",
    text: "Kinh doanh = người biết đến bạn + thứ bạn tạo ra cho họ + lý do họ chọn bạn thay vì người khác.",
  },
  {
    type: "ul",
    items: [
      {
        label: "Người biết đến bạn = Nội dung (Content) = Sự hòa nhập.",
        text: "Chia sẻ ý tưởng của bạn là cách bạn trở thành một phần của cộng đồng lớn lao hơn.",
      },
      {
        label: "Lý do họ chọn bạn = Thương hiệu (Brand) = Sự khác biệt hóa.",
        text: "Câu chuyện của bạn, gu thẩm mỹ của bạn, góc nhìn của bạn. Phần mà không ai có thể sao chép.",
      },
      {
        label: "Thứ bạn tạo ra cho họ = Sản phẩm (Product) = Cách để bạn tiếp tục làm điều này như công việc chính.",
        text: "Những kiến thức mang tính chuyển hóa nhất của bạn được đóng gói thành sản phẩm hoặc dịch vụ. Đây là cách bạn kiếm tiền, để có thể tối đa hóa và làm chủ chất lượng cuộc sống của mình.",
      },
    ],
  },
  {
    type: "p",
    text: "Bạn không cần phải phức tạp hóa nó thêm nữa. Chúng ta đang sống ở năm 2026, sắp bước sang 2027 rồi. Bạn biết mình không cần vốn khởi nghiệp. Bạn biết không có rào cản gia nhập nào cả. Bạn biết mạng xã hội để thu hút mọi người là miễn phí (ngoại trừ thời gian và khoản đầu tư tự học). Bạn biết sản phẩm số cũng miễn phí để tạo ra. Và bạn không có lý do chính đáng nào để than vãn \"thị trường bão hòa rồi\" hay \"quá nhiều người đang làm giống nhau\", khi mà toàn bộ mục đích của thương hiệu chính là để tạo ra sự khác biệt cho bản thân bạn.",
  },
  {
    type: "p",
    text: "James Carse từng viết về hai loại trò chơi:",
  },
  {
    type: "ul",
    items: [
      {
        label: "Trò chơi hữu hạn (Finite game):",
        text: "Chơi để chiến thắng.",
      },
      {
        label: "Trò chơi vô hạn (Infinite game):",
        text: "Chơi để tiếp tục được chơi.",
      },
    ],
  },
  {
    type: "p",
    text: "Một công việc làm thuê là một trò chơi hữu hạn. Có một chức danh để đạt được, một mức tăng lương để giành lấy, và một ngày kết thúc do người khác quyết định.\nKhởi nghiệp/kinh doanh là một trò chơi lớn hơn mà một công việc làm thuê có thể nằm gọn bên trong đó. Bạn hoàn toàn có thể đi làm thuê để học một kỹ năng, lấy vốn nuôi dự án đầu tiên, hoặc gặp gỡ những người phù hợp.\nVấn đề chỉ nảy sinh khi bạn biến công việc làm thuê đó thành toàn bộ trò chơi của đời mình.",
  },

  // BÀI TẬP THỰC HÀNH 30 PHÚT
  {
    type: "h2",
    id: "bai-tap-30-phut",
    tocLabel: "Bài tập thực hành 30 phút (3 phần)",
    text: "Bài tập 30 phút: Phần 1, Phần 2, Phần 3",
  },
  {
    type: "p",
    text: "Bây giờ, tôi muốn bạn lấy ra một cuốn sổ tay. Đặt hẹn giờ 30 phút.\nTâm trí bạn sẽ chống cự ngay lúc này. Nó sẽ bảo rằng bạn chưa biết đủ nhiều đâu. Đó chính là tiếng nói của sự \"trì hoãn\" (moratorium). Cứ viết xuống bất chấp điều đó.",
  },
  {
    type: "workbook",
    parts: workbookParts,
  },

  // KẾT THƯ
  {
    type: "p",
    id: "ket-thu",
    tocLabel: "Kết thư",
    text: "Tôi từng đưa ra bộ câu hỏi này trong một bức thư trước và mọi người cực kỳ yêu thích. Nó giúp bạn vẽ ra một bản đồ toàn diện về thương hiệu và nội dung của riêng mình. Nó sẽ chỉ cho bạn cách tạo sự khác biệt, và thậm chí giúp bạn viết những bài đăng đầu tiên (hay hơn hầu hết các nhà sáng tạo khác). Ngoài ra còn có file PDF tôi làm tổng hợp toàn bộ chiến lược kinh doanh của mình.\nChừng đó là đủ để cho bạn ít nhất một ý tưởng về nơi nên bắt đầu.",
  },
  {
    type: "p",
    text: "Nếu cần phải ép mình chốt hạ, hãy khoanh tròn câu trả lời đầu tiên ở mỗi phần. Xong! Đó chính là điểm khởi đầu cho công việc kinh doanh của bạn. Bạn lấy nỗi ám ảnh của mình, dạy lại nó cho những người đi sau vài bước bằng cách đăng nội dung lên mạng xã hội, và xây dựng một tài liệu hướng dẫn, biểu mẫu hoặc công cụ mà họ sẵn sàng trả tiền để sở hữu.",
  },
  {
    type: "p",
    text: "Giờ thì bạn đã có vô số kỹ năng \"chống chọi với tương lai\" để học dọc đường — những kỹ năng không bao giờ bị thay thế như thu hút sự chú ý, tiếp thị, bán hàng và xây dựng thương hiệu.",
  },
  {
    type: "p",
    text: "Hãy nhớ rằng, bạn sẽ luôn tự hỏi liệu mình có đang đi đúng hướng hay không, hay liệu nó có thất bại không.\nĐiều đó hoàn toàn bình thường, nhưng mọi thứ cũng không vận hành theo kiểu \"chọn đúng ngay từ đầu\".\nBởi vì \"điều đúng đắn\" không phải là thứ được chọn ra, mà được khám phá thông qua việc chọn sai hết lần này đến lần khác, cho đến khi bạn tìm thấy một thứ mà bạn không thể dứt mình ra được. Một công việc làm thuê không cho phép sự khám phá này diễn ra. Chỉ có việc xây dựng hết thứ này đến thứ khác mới làm được điều đó. Đó chính là trò chơi vô hạn.",
  },
  {
    type: "p",
    text: "Chào mừng bạn đến với vùng đất chưa biết. Nơi ý nghĩa nhất để tồn tại.",
  },
  {
    type: "p",
    className: "signature",
    text: "– Dan",
  },
  {
    type: "note",
    text: "P.S. Buổi workshop về thương hiệu cá nhân cùng Paul Musso sẽ diễn ra sau 2 ngày nữa, đăng ký tại đây nếu bạn quan tâm.",
  },
];
