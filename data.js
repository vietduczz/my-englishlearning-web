/**
 * Daily B2 -> C1 English Self-Study Curriculum
 * 30 complete themed days (300 vocab + 300 expressions + full 6 mini-games/day)
 * Easily extensible via AI Generator, JSON Pack Import, or appending to DAYS.
 */
window.ENGLISH_DATA = {
  meta: {
    version: "2.0.0",
    targetLevel: "B2 → C1",
    dailyGoalMinutes: 15,
    totalBuiltInDays: 30
  },
  DAYS: [
    // =========================================================================
    // DAY 1: WORK & PRODUCTIVITY
    // =========================================================================
    {
      day: 1,
      themeVi: "Hiệu suất & Công việc hiện đại",
      themeEn: "Work & Productivity",
      quote: {
        en: "Efficiency is doing things right; effectiveness is doing the right things.",
        author: "Peter Drucker",
        vi: "Hiệu suất là làm mọi việc đúng cách; hiệu quả là làm đúng những việc cần làm."
      },
      vocab: [
        {
          id: "d1v1",
          word: "streamline",
          ipa: "/ˈstriːm.laɪn/",
          pos: "verb",
          level: "C1",
          meaning: "tinh gọn, tối ưu hóa quy trình",
          nuance: "Làm cho một hệ thống hoặc tổ chức hoạt động trơn tru, bớt rườm rà hơn.",
          example: "We redesigned our onboarding workflow to streamline communication across remote teams.",
          exampleVi: "Chúng tôi đã thiết kế lại quy trình hội nhập để tinh gọn việc giao tiếp giữa các nhóm làm việc từ xa."
        },
        {
          id: "d1v2",
          word: "bottleneck",
          ipa: "/ˈbɒt.əl.nek/",
          pos: "noun",
          level: "C1",
          meaning: "điểm nghẽn (gây chậm tiến độ)",
          nuance: "Chỉ khâu tắc nghẽn làm trì trệ cả dây chuyền hoặc dự án.",
          example: "Waiting for manual approvals turned out to be the biggest bottleneck in the launch.",
          exampleVi: "Việc chờ phê duyệt thủ công hóa ra lại là điểm nghẽn lớn nhất trong đợt ra mắt."
        },
        {
          id: "d1v3",
          word: "delegate",
          ipa: "/ˈdel.ɪ.ɡeɪt/",
          pos: "verb",
          level: "B2",
          meaning: "ủy quyền, giao phó công việc",
          nuance: "Giao nhiệm vụ cho cấp dưới hoặc cộng sự để tập trung vào việc quan trọng hơn.",
          example: "Effective managers know how to delegate routine tasks without micromanaging.",
          exampleVi: "Những người quản lý giỏi biết cách giao phó các tác vụ thường ngày mà không kiểm soát quá mức."
        },
        {
          id: "d1v4",
          word: "feasible",
          ipa: "/ˈfiː.zə.bəl/",
          pos: "adj",
          level: "C1",
          meaning: "khả thi, có thể thực hiện được",
          nuance: "Trang trọng và tự nhiên hơn 'possible' khi bàn về kế hoạch hoặc ngân sách.",
          example: "Given our tight budget, hiring three extra engineers simply isn't feasible right now.",
          exampleVi: "Với ngân sách eo hẹp hiện tại, việc tuyển thêm ba kỹ sư đơn giản là không khả thi."
        },
        {
          id: "d1v5",
          word: "prioritize",
          ipa: "/praɪˈɒr.ə.taɪz/",
          pos: "verb",
          level: "B2",
          meaning: "sắp xếp ưu tiên",
          nuance: "Quyết định việc nào cần làm trước dựa trên mức độ quan trọng.",
          example: "When deadlines collide, you have to ruthlessly prioritize high-impact deliverables.",
          exampleVi: "Khi các hạn chót chồng chéo, bạn phải quyết liệt ưu tiên những hạng mục tạo tác động lớn."
        },
        {
          id: "d1v6",
          word: "meticulous",
          ipa: "/məˈtɪk.jə.ləs/",
          pos: "adj",
          level: "C1",
          meaning: "tỉ mỉ, cực kỳ cẩn thận đến từng chi tiết",
          nuance: "Cao cấp hơn 'very careful', mang sắc thái khen ngợi sự chuyên nghiệp.",
          example: "Her meticulous attention to detail saved the team from an embarrassing client error.",
          exampleVi: "Sự tỉ mỉ đến từng chi tiết của cô ấy đã cứu cả nhóm khỏi một sai sót đáng xấu hổ với khách hàng."
        },
        {
          id: "d1v7",
          word: "procrastinate",
          ipa: "/prəˈkræs.tɪ.neɪt/",
          pos: "verb",
          level: "B2",
          meaning: "trì hoãn, chần chừ",
          nuance: "Cố tình trì hoãn việc cần làm vì ngại khó hoặc nhàm chán.",
          example: "I tend to procrastinate whenever a task feels vague or overly ambitious.",
          exampleVi: "Tôi thường có xu hướng trì hoãn mỗi khi một nhiệm vụ có vẻ mơ hồ hoặc quá tham vọng."
        },
        {
          id: "d1v8",
          word: "tangible",
          ipa: "/ˈtæn.dʒə.bəl/",
          pos: "adj",
          level: "C1",
          meaning: "hữu hình, rõ ràng, đo đếm được",
          nuance: "Thường đi với 'results', 'benefits', 'progress' (kết quả thấy rõ).",
          example: "Stakeholders expect to see tangible results within the first quarter.",
          exampleVi: "Các bên liên quan kỳ vọng sẽ thấy kết quả rõ rệt ngay trong quý đầu tiên."
        },
        {
          id: "d1v9",
          word: "burnout",
          ipa: "/ˈbɜːn.aʊt/",
          pos: "noun",
          level: "B2",
          meaning: "sự kiệt sức (do làm việc quá tải kéo dài)",
          nuance: "Kiệt quệ cả về tinh thần lẫn thể chất vì áp lực công việc.",
          example: "Setting firm boundaries after 6 p.m. is essential to prevent long-term burnout.",
          exampleVi: "Thiết lập ranh giới rõ ràng sau 6 giờ tối là điều thiết yếu để ngăn ngừa kiệt sức kéo dài."
        },
        {
          id: "d1v10",
          word: "overhaul",
          ipa: "/ˌəʊ.vəˈhɔːl/",
          pos: "verb / noun",
          level: "C1",
          meaning: "cải tổ toàn diện, đại tu",
          nuance: "Thay đổi triệt để một hệ thống cũ kỹ để nó hoạt động tốt hơn hẳn.",
          example: "The company plans to overhaul its outdated performance review system next year.",
          exampleVi: "Công ty dự định cải tổ toàn diện hệ thống đánh giá hiệu suất lỗi thời vào năm tới."
        }
      ],
      expressions: [
        {
          id: "d1e1",
          phrase: "hit the ground running",
          type: "Idiom",
          meaning: "bắt tay vào việc ngay lập tức và đầy năng lượng",
          context: "Dùng khi nói về người mới vào làm hoặc dự án khởi động trơn tru không cần chần chừ.",
          example: "Thanks to the clear documentation, the new designer was able to hit the ground running.",
          exampleVi: "Nhờ tài liệu rõ ràng, nhà thiết kế mới đã có thể bắt nhịp công việc ngay lập tức."
        },
        {
          id: "d1e2",
          phrase: "on the same page",
          type: "Idiom",
          meaning: "cùng chung quan điểm, hiểu thống nhất với nhau",
          context: "Rất phổ biến trong họp hành để xác nhận cả nhóm đều nắm rõ mục tiêu.",
          example: "Before we wrap up, let's make sure everyone is on the same page about the launch date.",
          exampleVi: "Trước khi kết thúc, hãy đảm bảo mọi người đều thống nhất về ngày ra mắt."
        },
        {
          id: "d1e3",
          phrase: "iron out the kinks",
          type: "Idiom",
          meaning: "giải quyết nốt những trục trặc, lỗi nhỏ",
          context: "Dùng trước khi ra mắt sản phẩm hoặc hoàn thiện quy trình.",
          example: "We need two more days to iron out the kinks in the payment flow.",
          exampleVi: "Chúng ta cần thêm hai ngày nữa để xử lý nốt vài lỗi nhỏ trong luồng thanh toán."
        },
        {
          id: "d1e4",
          phrase: "put something on the back burner",
          type: "Idiom",
          meaning: "tạm gác lại việc gì sang một bên",
          context: "Dùng khi một dự án kém ưu tiên hơn phải tạm hoãn để làm việc gấp.",
          example: "We had to put the website redesign on the back burner until Q3.",
          exampleVi: "Chúng tôi phải tạm gác việc thiết kế lại trang web cho đến quý 3."
        },
        {
          id: "d1e5",
          phrase: "stay on top of things",
          type: "Expression",
          meaning: "kiểm soát tốt mọi đầu việc, không để bị quá tải",
          context: "Dùng khi nói về kỹ năng quản lý thời gian và công việc hiệu quả.",
          example: "I review my task list every morning so I can stay on top of things.",
          exampleVi: "Tôi xem lại danh sách việc cần làm mỗi sáng để luôn kiểm soát tốt tiến độ."
        },
        {
          id: "d1e6",
          phrase: "fall behind schedule",
          type: "Expression",
          meaning: "chậm tiến độ so với kế hoạch",
          context: "Dùng trong báo cáo dự án, họp cập nhật trạng thái công việc.",
          example: "Because of the supplier delay, the construction project fell two weeks behind schedule.",
          exampleVi: "Vì nhà cung cấp giao hàng trễ, dự án xây dựng đã bị chậm tiến độ hai tuần."
        },
        {
          id: "d1e7",
          phrase: "pull your weight",
          type: "Idiom",
          meaning: "làm tròn phần việc của mình trong tập thể",
          context: "Dùng khi nhận xét về tinh thần trách nhiệm khi làm việc nhóm.",
          example: "Team morale drops quickly when people feel someone isn't pulling their weight.",
          exampleVi: "Tinh thần nhóm tụt dốc rất nhanh khi mọi người thấy có ai đó không làm tròn phần việc của mình."
        },
        {
          id: "d1e8",
          phrase: "touch base with someone",
          type: "Phrasal Verb",
          meaning: "liên hệ ngắn gọn để cập nhật tình hình",
          context: "Cách nói chuyên nghiệp, thân thiện trong email hoặc tin nhắn công việc.",
          example: "I just wanted to touch base with you regarding the revised client proposal.",
          exampleVi: "Tôi chỉ muốn liên hệ nhanh để cập nhật với bạn về bản đề xuất khách hàng đã chỉnh sửa."
        },
        {
          id: "d1e9",
          phrase: "cut corners",
          type: "Idiom",
          meaning: "làm ẩu, đốt cháy giai đoạn để tiết kiệm thời gian/tiền bạc",
          context: "Mang nghĩa tiêu cực, cảnh báo việc giảm chất lượng để làm nhanh.",
          example: "Never cut corners on security testing, no matter how tight the deadline is.",
          exampleVi: "Đừng bao giờ làm ẩu khâu kiểm thử bảo mật, bất kể hạn chót gấp gáp thế nào."
        },
        {
          id: "d1e10",
          phrase: "wrap things up",
          type: "Phrasal Verb",
          meaning: "chốt lại, kết thúc công việc hoặc cuộc họp",
          context: "Dùng rất tự nhiên ở cuối buổi họp hoặc cuối ngày làm việc.",
          example: "Let's wrap things up here and continue the discussion tomorrow morning.",
          exampleVi: "Hãy kết thúc buổi họp tại đây và tiếp tục thảo luận vào sáng mai nhé."
        }
      ],
      speakingReflex: [
        {
          id: "d1s1",
          level: 1,
          levelLabel: "Ngắn",
          vi: "Hãy đảm bảo tất cả chúng ta đều thống nhất quan điểm nhé.",
          en: "Let's make sure we're all on the same page.",
          altEn: "Let's ensure everyone is on the same page.",
          keywords: ["make sure", "on the same page"],
          note: "Cụm 'on the same page' tự nhiên hơn nhiều so với 'have the same idea'."
        },
        {
          id: "d1s2",
          level: 1,
          levelLabel: "Ngắn",
          vi: "Tôi cần tạm gác dự án này lại một thời gian.",
          en: "I need to put this project on the back burner for now.",
          altEn: "I have to put this project on hold for a while.",
          keywords: ["put ... on the back burner", "for now"],
          note: "'Put on the back burner' là cách diễn đạt rất chuẩn bản xứ trong môi trường công sở."
        },
        {
          id: "d1s3",
          level: 2,
          levelLabel: "Trung bình",
          vi: "Chúng tôi đang cố gắng tinh gọn quy trình để tiết kiệm thời gian mỗi tuần.",
          en: "We are trying to streamline our workflow to save time every week.",
          altEn: "We're working to streamline the process so we can save time weekly.",
          keywords: ["streamline", "workflow", "save time"],
          note: "Dùng động từ 'streamline' thay cho 'make simpler and faster' nâng câu lên trình độ C1."
        },
        {
          id: "d1s4",
          level: 2,
          levelLabel: "Trung bình",
          vi: "Vì hạn chót rất gấp, chúng ta phải ưu tiên những nhiệm vụ quan trọng nhất trước.",
          en: "Since the deadline is tight, we must prioritize the most critical tasks first.",
          altEn: "Given the tight deadline, we need to prioritize our highest-impact tasks.",
          keywords: ["tight deadline", "prioritize", "critical tasks"],
          note: "Collocation 'tight deadline' tự nhiên hơn 'near deadline' hay 'short deadline'."
        },
        {
          id: "d1s5",
          level: 3,
          levelLabel: "Dài",
          vi: "Mặc dù dự án có vẻ khả thi trên giấy, chúng tôi vẫn cần vài ngày để xử lý các lỗi nhỏ trước khi ra mắt.",
          en: "Although the project seems feasible on paper, we still need a few days to iron out the kinks before launching.",
          altEn: "While the plan looks feasible on paper, we need a couple of days to iron out the kinks prior to launch.",
          keywords: ["feasible on paper", "iron out the kinks", "before launching"],
          note: "Cấu trúc tương phản 'Although..., ...' kết hợp 'feasible' và idiom 'iron out the kinks' đạt chuẩn C1."
        },
        {
          id: "d1s6",
          level: 3,
          levelLabel: "Dài",
          vi: "Nếu người quản lý không học cách ủy quyền công việc thường ngày, họ sẽ sớm bị kiệt sức và trở thành điểm nghẽn của cả nhóm.",
          en: "If managers fail to delegate routine tasks, they will soon face burnout and become a bottleneck for the whole team.",
          altEn: "Unless managers learn to delegate routine work, they'll quickly burn out and become the team's bottleneck.",
          keywords: ["fail to delegate", "routine tasks", "burnout", "bottleneck"],
          note: "Dùng 'fail to + V' thay cho 'don't + V' giúp câu điều kiện sắc nét và học thuật hơn."
        }
      ],
      upgrader: [
        {
          id: "d1u1",
          sentenceBefore: "We need to ",
          weakPhrase: "make the process simpler and faster",
          sentenceAfter: " so customers don't wait so long.",
          options: ["streamline the process", "shrink the process", "shorten the road", "cut down the line"],
          correctIndex: 0,
          c1Phrase: "streamline the process",
          upgradedSentence: "We need to streamline the process so customers don't wait so long.",
          explanation: "'Streamline' mang đúng nghĩa tối ưu hóa quy trình để vận hành nhanh gọn, mượt mà hơn."
        },
        {
          id: "d1u2",
          sentenceBefore: "She is ",
          weakPhrase: "very careful with small details",
          sentenceAfter: " when reviewing legal contracts.",
          options: ["suspicious", "meticulous", "fragile", "anxious"],
          correctIndex: 1,
          c1Phrase: "meticulous",
          upgradedSentence: "She is meticulous when reviewing legal contracts.",
          explanation: "'Meticulous' là tính từ C1 cực kỳ chuẩn xác thay cho 'very careful with small details'."
        },
        {
          id: "d1u3",
          sentenceBefore: "With only two developers, finishing the app in a week is not ",
          weakPhrase: "really possible",
          sentenceAfter: ".",
          options: ["accessible", "available", "feasible", "believable"],
          correctIndex: 2,
          c1Phrase: "feasible",
          upgradedSentence: "With only two developers, finishing the app in a week is not feasible.",
          explanation: "'Feasible' (khả thi) được dùng chuyên biệt để đánh giá kế hoạch hoặc mục tiêu có thực hiện được không."
        },
        {
          id: "d1u4",
          sentenceBefore: "Investors want to see ",
          weakPhrase: "real and clear",
          sentenceAfter: " progress before committing more funding.",
          options: ["touchable", "tangible", "heavy", "sharp"],
          correctIndex: 1,
          c1Phrase: "tangible",
          upgradedSentence: "Investors want to see tangible progress before committing more funding.",
          explanation: "Collocation C1 'tangible progress / tangible results' nghĩa là kết quả rõ rệt, đo đếm được."
        },
        {
          id: "d1u5",
          sentenceBefore: "The new CEO decided to ",
          weakPhrase: "completely change and fix",
          sentenceAfter: " the company's outdated training program.",
          options: ["overlook", "overtake", "overhaul", "overcome"],
          correctIndex: 2,
          c1Phrase: "overhaul",
          upgradedSentence: "The new CEO decided to overhaul the company's outdated training program.",
          explanation: "'Overhaul' nghĩa là cải tổ toàn diện một hệ thống cũ; đừng nhầm với 'overlook' (bỏ qua) hay 'overcome' (vượt qua)."
        }
      ],
      collocations: [
        { id: "d1c1", left: "streamline", right: "a workflow", full: "streamline a workflow", meaning: "tinh gọn quy trình làm việc", example: "Automation helped us streamline a workflow that used to take hours." },
        { id: "d1c2", left: "meet", right: "a tight deadline", full: "meet a tight deadline", meaning: "kịp hạn chót gấp gáp", example: "The whole team pulled together to meet a tight deadline." },
        { id: "d1c3", left: "deliver", right: "tangible results", full: "deliver tangible results", meaning: "mang lại kết quả rõ rệt", example: "This marketing campaign needs to deliver tangible results." },
        { id: "d1c4", left: "iron out", right: "the kinks", full: "iron out the kinks", meaning: "xử lý nốt các lỗi vặt", example: "We held a soft launch to iron out the kinks." },
        { id: "d1c5", left: "delegate", right: "routine tasks", full: "delegate routine tasks", meaning: "ủy quyền công việc thường ngày", example: "Learn to delegate routine tasks so you can think strategically." },
        { id: "d1c6", left: "prevent", right: "long-term burnout", full: "prevent long-term burnout", meaning: "ngăn ngừa kiệt sức kéo dài", example: "Taking regular breaks helps prevent long-term burnout." }
      ],
      cloze: [
        {
          id: "d1cl1",
          answer: "streamline",
          context: "Hội thoại quản lý dự án",
          before: "A: Our invoicing takes forever. — B: Agreed. Let's adopt automated software to ",
          after: " the entire billing process.",
          explanation: "'Streamline' (động từ nguyên mẫu sau 'to') mang nghĩa tối ưu hóa, làm quy trình gọn nhẹ hơn."
        },
        {
          id: "d1cl2",
          answer: "bottleneck",
          context: "Báo cáo tiến độ",
          before: "Every design had to be signed off by one director, which created a serious ",
          after: " in production.",
          explanation: "'Bottleneck' là danh từ chỉ điểm nghẽn làm ùn tắc cả tiến độ chung."
        },
        {
          id: "d1cl3",
          answer: "delegate",
          context: "Lời khuyên lãnh đạo",
          before: "You can't do everything yourself; a great team lead knows when to ",
          after: " responsibilities to trusted colleagues.",
          explanation: "'Delegate responsibilities to someone' là cụm chuẩn nghĩa ủy quyền trách nhiệm."
        },
        {
          id: "d1cl4",
          answer: "feasible",
          context: "Thảo luận ngân sách",
          before: "Expanding into three European markets simultaneously sounds exciting, but is it financially ",
          after: " this year?",
          explanation: "'Financially feasible' nghĩa là khả thi về mặt tài chính."
        },
        {
          id: "d1cl5",
          answer: "prioritize",
          context: "Quản lý thời gian",
          before: "With twenty unread emails and three urgent bugs, I had to pause and ",
          after: " what truly mattered.",
          explanation: "'Prioritize' là sắp xếp thứ tự ưu tiên những việc quan trọng nhất."
        },
        {
          id: "d1cl6",
          answer: "meticulous",
          context: "Đánh giá nhân sự",
          before: "Because of his ",
          after: " research, every single number in the annual report was verified twice.",
          explanation: "'Meticulous research' nghĩa là nghiên cứu cực kỳ tỉ mỉ, kỹ lưỡng."
        },
        {
          id: "d1cl7",
          answer: "procrastinate",
          context: "Thói quen cá nhân",
          before: "Whenever I have to write a long report, I suddenly find excuses to ",
          after: " by organizing my desk.",
          explanation: "'Procrastinate' nghĩa là chần chừ, tìm cớ né tránh việc cần làm."
        },
        {
          id: "d1cl8",
          answer: "tangible",
          context: "Họp với ban giám đốc",
          before: "Training workshops are valuable, provided they lead to ",
          after: " improvements in customer satisfaction.",
          explanation: "'Tangible improvements' chỉ những cải thiện cụ thể, thấy rõ được."
        },
        {
          id: "d1cl9",
          answer: "burnout",
          context: "Văn hóa doanh nghiệp",
          before: "Working 70 hours a week for months left half the engineering team suffering from severe ",
          after: ".",
          explanation: "'Suffer from burnout' nghĩa là chịu đựng tình trạng kiệt sức nghề nghiệp."
        },
        {
          id: "d1cl10",
          answer: "overhaul",
          context: "Chiến lược công ty",
          before: "Rather than making minor tweaks, management chose to completely ",
          after: " the customer support strategy.",
          explanation: "'Completely overhaul' là cải tổ triệt để thay vì chỉ chỉnh sửa nhỏ lẻ."
        }
      ],
      scramble: [
        {
          id: "d1sc1",
          sentence: "Let's make sure everyone is on the same page before we wrap up.",
          chunks: ["Let's make sure", "everyone is", "on the same page", "before we", "wrap up."],
          meaning: "Hãy đảm bảo mọi người đều hiểu thống nhất trước khi chúng ta kết thúc.",
          context: "Chốt lại cuộc họp công việc"
        },
        {
          id: "d1sc2",
          sentence: "We had to put the redesign on the back burner until next quarter.",
          chunks: ["We had to", "put the redesign", "on the back burner", "until", "next quarter."],
          meaning: "Chúng tôi phải tạm gác việc thiết kế lại cho đến quý sau.",
          context: "Thông báo thay đổi ưu tiên dự án"
        },
        {
          id: "d1sc3",
          sentence: "Never cut corners on quality no matter how tight the deadline is.",
          chunks: ["Never cut corners", "on quality", "no matter how", "tight", "the deadline is."],
          meaning: "Đừng bao giờ làm ẩu về chất lượng dù hạn chót có gấp đến đâu.",
          context: "Nhấn mạnh tiêu chuẩn làm việc"
        },
        {
          id: "d1sc4",
          sentence: "Thanks to clear onboarding, she managed to hit the ground running.",
          chunks: ["Thanks to", "clear onboarding,", "she managed to", "hit the ground", "running."],
          meaning: "Nhờ quy trình hội nhập rõ ràng, cô ấy đã bắt nhịp công việc ngay lập tức.",
          context: "Khen ngợi nhân sự mới"
        },
        {
          id: "d1sc5",
          sentence: "I just wanted to touch base with you regarding the revised timeline.",
          chunks: ["I just wanted", "to touch base", "with you", "regarding", "the revised timeline."],
          meaning: "Tôi chỉ muốn liên hệ nhanh với bạn về mốc thời gian đã điều chỉnh.",
          context: "Mở đầu email cập nhật chuyên nghiệp"
        }
      ],
      spotMistake: [
        {
          id: "d1m1",
          category: "Giới từ thừa",
          segments: ["We", "need", "to", "discuss about", "the", "new", "marketing", "budget", "today."],
          errorIndex: 3,
          wrongText: "discuss about",
          options: ["discuss", "discuss on", "discussing about", "discuss with"],
          correctOption: "discuss",
          correctedSentence: "We need to discuss the new marketing budget today.",
          explanation: "Động từ 'discuss' là ngoại động từ, đi thẳng với tân ngữ (discuss something), KHÔNG dùng 'about'. (Chỉ dùng 'discussion about' khi là danh từ)."
        },
        {
          id: "d1m2",
          category: "Collocation công sở",
          segments: ["After", "reviewing", "all", "options,", "we", "finally", "did", "a", "decision."],
          errorIndex: 6,
          wrongText: "did",
          options: ["made", "took", "created", "got"],
          correctOption: "made",
          correctedSentence: "After reviewing all options, we finally made a decision.",
          explanation: "Trong tiếng Anh luôn dùng collocation 'make a decision' (hoặc 'reach a decision'), không dùng 'do a decision'."
        },
        {
          id: "d1m3",
          category: "Danh từ không đếm được",
          segments: ["Could", "you", "give", "me", "some", "advices", "on", "prioritizing", "my", "workload?"],
          errorIndex: 5,
          wrongText: "advices",
          options: ["advice", "an advice", "piece of advices", "advise"],
          correctOption: "advice",
          correctedSentence: "Could you give me some advice on prioritizing my workload?",
          explanation: "'Advice' là danh từ không đếm được nên không thêm '-s'. Có thể nói 'some advice' hoặc 'a piece of advice'."
        },
        {
          id: "d1m4",
          category: "Cấu trúc tương phản",
          segments: ["Despite of", "the", "unexpected", "delay,", "the", "team", "delivered", "exceptional", "work."],
          errorIndex: 0,
          wrongText: "Despite of",
          options: ["Despite", "Although", "Even though of", "In despite of"],
          correctOption: "Despite",
          correctedSentence: "Despite the unexpected delay, the team delivered exceptional work.",
          explanation: "Dùng 'Despite + N/V-ing' hoặc 'In spite of + N/V-ing'. Lỗi ghép 'Despite of' cực kỳ hay gặp ở mức B2."
        },
        {
          id: "d1m5",
          category: "Cấu trúc Look forward to",
          segments: ["I", "look", "forward", "to", "hear", "your", "feedback", "by", "Friday."],
          errorIndex: 4,
          wrongText: "hear",
          options: ["hearing", "heard", "be hearing", "have heard"],
          correctOption: "hearing",
          correctedSentence: "I look forward to hearing your feedback by Friday.",
          explanation: "Trong cụm 'look forward to', 'to' là giới từ nên động từ theo sau bắt buộc phải ở dạng V-ing ('hearing')."
        }
      ]
    },

    // =========================================================================
    // DAY 2: COMMUNICATION & PERSUASION
    // =========================================================================
    {
      day: 2,
      themeVi: "Giao tiếp & Nghệ thuật thuyết phục",
      themeEn: "Communication & Persuasion",
      quote: {
        en: "The single biggest problem in communication is the illusion that it has taken place.",
        author: "George Bernard Shaw",
        vi: "Vấn đề lớn nhất của giao tiếp là ảo tưởng rằng sự thấu hiểu đã thực sự diễn ra."
      },
      vocab: [
        {
          id: "d2v1",
          word: "articulate",
          ipa: "/ɑːˈtɪk.jə.leɪt/",
          pos: "verb / adj",
          level: "C1",
          meaning: "diễn đạt mạch lạc, rõ ràng; ăn nói lưu loát",
          nuance: "Dùng khi ai đó truyền đạt ý tưởng phức tạp một cách gãy gọn, dễ hiểu.",
          example: "She struggled to articulate her concerns during the tense board meeting.",
          exampleVi: "Cô ấy gặp khó khăn khi diễn đạt rõ ràng những lo ngại của mình trong cuộc họp căng thẳng."
        },
        {
          id: "d2v2",
          word: "compelling",
          ipa: "/kəmˈpel.ɪŋ/",
          pos: "adj",
          level: "C1",
          meaning: "đầy sức thuyết phục, lôi cuốn mạnh mẽ",
          nuance: "Nâng cấp từ 'very convincing' hoặc 'very interesting', hay đi với 'argument', 'reason', 'story'.",
          example: "He presented a compelling case for adopting a four-day workweek.",
          exampleVi: "Anh ấy đưa ra một lập luận đầy sức thuyết phục cho việc áp dụng tuần làm việc bốn ngày."
        },
        {
          id: "d2v3",
          word: "ambiguous",
          ipa: "/æmˈbɪɡ.ju.əs/",
          pos: "adj",
          level: "C1",
          meaning: "mơ hồ, mập mờ, có thể hiểu theo nhiều nghĩa",
          nuance: "Chỉ câu nói hoặc điều khoản không rõ ràng dễ gây hiểu nhầm.",
          example: "The wording of the contract was deliberately ambiguous on refund policies.",
          exampleVi: "Câu chữ trong hợp đồng cố tình mập mờ về chính sách hoàn tiền."
        },
        {
          id: "d2v4",
          word: "concise",
          ipa: "/kənˈsaɪs/",
          pos: "adj",
          level: "C1",
          meaning: "ngắn gọn, súc tích mà vẫn đủ ý",
          nuance: "Trái nghĩa với 'wordy / long-winded' (dài dòng).",
          example: "Try to keep your executive summary concise—no longer than one page.",
          exampleVi: "Hãy cố gắng giữ bản tóm tắt ngắn gọn súc tích—không dài quá một trang."
        },
        {
          id: "d2v5",
          word: "rapport",
          ipa: "/ræˈpɔːr/",
          pos: "noun",
          level: "C1",
          meaning: "mối quan hệ gắn kết, sự đồng điệu ăn ý",
          nuance: "Lưu ý phát âm: chữ 't' ở cuối câm! Thường dùng 'build rapport with someone'.",
          example: "Great interviewers build rapport quickly so candidates feel at ease.",
          exampleVi: "Người phỏng vấn giỏi nhanh chóng tạo sự gần gũi để ứng viên cảm thấy thoải mái."
        },
        {
          id: "d2v6",
          word: "tactful",
          ipa: "/ˈtækt.fəl/",
          pos: "adj",
          level: "C1",
          meaning: "khéo léo, tế nhị trong giao tiếp",
          nuance: "Biết cách nói sự thật khó nghe mà không làm người khác tổn thương.",
          example: "There's no easy way to reject a friend's idea, so try to be as tactful as possible.",
          exampleVi: "Không có cách nào dễ dàng để từ chối ý tưởng của bạn bè, nên hãy tế nhị hết mức có thể."
        },
        {
          id: "d2v7",
          word: "nuance",
          ipa: "/ˈnjuː.ɑːns/",
          pos: "noun",
          level: "C1",
          meaning: "sắc thái tinh tế, sự khác biệt nhỏ nhưng quan trọng",
          nuance: "Thường dùng khi nói về ngôn ngữ, văn hóa hoặc lập luận sâu sắc.",
          example: "Text messages often strip away the subtle nuances of tone and body language.",
          exampleVi: "Tin nhắn văn bản thường làm mất đi những sắc thái tinh tế của giọng điệu và ngôn ngữ cơ thể."
        },
        {
          id: "d2v8",
          word: "misconstrue",
          ipa: "/ˌmɪs.kənˈstruː/",
          pos: "verb",
          level: "C1",
          meaning: "hiểu sai ý, diễn giải lệch lạc",
          nuance: "Trang trọng hơn 'misunderstand', đặc biệt khi ai đó suy diễn sai lời nói/hành động.",
          example: "I worried that my silence might be misconstrued as a lack of enthusiasm.",
          exampleVi: "Tôi lo lắng rằng sự im lặng của mình có thể bị hiểu nhầm là thiếu nhiệt tình."
        },
        {
          id: "d2v9",
          word: "candid",
          ipa: "/ˈkæn.dɪd/",
          pos: "adj",
          level: "C1",
          meaning: "thẳng thắn, chân thật, không giấu giếm",
          nuance: "Thường đi với 'feedback', 'conversation', 'admission'.",
          example: "I truly appreciate your candid feedback—it helped me spot blind spots I'd missed.",
          exampleVi: "Tôi thực sự trân trọng những góp ý thẳng thắn của bạn—nó giúp tôi thấy những điểm mù mình bỏ sót."
        },
        {
          id: "d2v10",
          word: "eloquent",
          ipa: "/ˈel.ə.kwənt/",
          pos: "adj",
          level: "C1",
          meaning: "hùng hồn, có tài ăn nói truyền cảm",
          nuance: "Khen ngợi cách nói hoặc viết vừa mượt mà vừa lay động người nghe.",
          example: "She delivered an eloquent speech that moved the entire audience to applause.",
          exampleVi: "Cô ấy có bài phát biểu hùng hồn khiến cả khán phòng phải vỗ tay tán thưởng."
        }
      ],
      expressions: [
        {
          id: "d2e1",
          phrase: "beat around the bush",
          type: "Idiom",
          meaning: "nói vòng vo tam quốc, tránh đi thẳng vào vấn đề",
          context: "Thường dùng ở thể phủ định: 'Stop beating around the bush' (Đừng vòng vo nữa).",
          example: "Let's not beat around the bush—our sales figures fell short of expectations.",
          exampleVi: "Đừng nói vòng vo nữa—doanh số của chúng ta đã không đạt kỳ vọng."
        },
        {
          id: "d2e2",
          phrase: "get your point across",
          type: "Expression",
          meaning: "truyền đạt rõ ràng ý mình muốn nói",
          context: "Rất hữu ích khi nói về thuyết trình, tranh luận hoặc giao tiếp bằng tiếng Anh.",
          example: "Using real-life examples is the easiest way to get your point across.",
          exampleVi: "Dùng ví dụ thực tế là cách dễ nhất để truyền đạt rõ ý của bạn."
        },
        {
          id: "d2e3",
          phrase: "read between the lines",
          type: "Idiom",
          meaning: "hiểu ẩn ý đằng sau câu chữ",
          context: "Dùng khi người nói không nói thẳng mà bạn cần tự suy ra ý ngầm.",
          example: "If you read between the lines of his email, he's clearly hesitant about the merger.",
          exampleVi: "Nếu đọc kỹ ẩn ý trong email của anh ấy, rõ ràng anh ấy đang do dự về vụ sáp nhập."
        },
        {
          id: "d2e4",
          phrase: "take something with a grain of salt",
          type: "Idiom",
          meaning: "nghe có chọn lọc, đừng tin hoàn toàn 100%",
          context: "Dùng khi nghe tin đồn, nhận xét phóng đại hoặc đánh giá thiếu kiểm chứng.",
          example: "I always take anonymous online reviews with a grain of salt.",
          exampleVi: "Tôi luôn xem các bài đánh giá ẩn danh trên mạng một cách có chọn lọc."
        },
        {
          id: "d2e5",
          phrase: "speak your mind",
          type: "Expression",
          meaning: "nói thẳng suy nghĩ thật lòng của mình",
          context: "Khuyến khích sự cởi mở trong thảo luận hoặc mô tả người thẳng tính.",
          example: "We want a culture where junior staff feel safe to speak their minds.",
          exampleVi: "Chúng tôi muốn một môi trường nơi nhân viên trẻ cảm thấy an toàn khi nói lên suy nghĩ của mình."
        },
        {
          id: "d2e6",
          phrase: "bring something up",
          type: "Phrasal Verb",
          meaning: "đề cập đến, khơi ra một chủ đề trong cuộc trò chuyện",
          context: "Rất tự nhiên trong cả giao tiếp thường ngày lẫn cuộc họp.",
          example: "I'm glad you brought that up—it's something we definitely need to address.",
          exampleVi: "Tôi rất mừng vì bạn đã nhắc đến điều đó—đó chắc chắn là việc ta cần giải quyết."
        },
        {
          id: "d2e7",
          phrase: "play devil's advocate",
          type: "Idiom",
          meaning: "đóng vai người phản biện (cố tình nêu ý trái chiều để kiểm chứng ý tưởng)",
          context: "Cụm cực đỉnh ở trình độ C1 khi bạn muốn phản biện lịch sự trong cuộc họp.",
          example: "Just to play devil's advocate, what happens if our main assumptions turn out wrong?",
          exampleVi: "Thử đóng vai người phản biện một chút nhé, điều gì sẽ xảy ra nếu các giả định chính của ta sai?"
        },
        {
          id: "d2e8",
          phrase: "clear the air",
          type: "Idiom",
          meaning: "giải tỏa hiểu lầm, xóa tan không khí căng thẳng",
          context: "Dùng sau một cuộc tranh cãi hoặc khi giữa hai người có sự ngại ngùng.",
          example: "We grabbed coffee after the meeting to clear the air and move forward.",
          exampleVi: "Chúng tôi đi uống cà phê sau buổi họp để giải tỏa hiểu lầm và bước tiếp."
        },
        {
          id: "d2e9",
          phrase: "see eye to eye",
          type: "Idiom",
          meaning: "đồng thuận, có chung cách nhìn nhận",
          context: "Thường dùng ở dạng phủ định: 'don't always see eye to eye'.",
          example: "We don't always see eye to eye on design choices, but we respect each other's craft.",
          exampleVi: "Chúng tôi không phải lúc nào cũng đồng quan điểm về thiết kế, nhưng luôn tôn trọng tay nghề của nhau."
        },
        {
          id: "d2e10",
          phrase: "hit a nerve",
          type: "Idiom",
          meaning: "chạm trúng nỗi đau / điểm nhạy cảm của ai đó",
          context: "Dùng khi một câu nói vô tình khiến người nghe phản ứng mạnh.",
          example: "Her remark about work-life balance clearly hit a nerve with the exhausted team.",
          exampleVi: "Nhận xét của cô ấy về cân bằng công việc-cuộc sống rõ ràng đã chạm trúng tâm lý của cả nhóm đang kiệt sức."
        }
      ],
      speakingReflex: [
        {
          id: "d2s1",
          level: 1,
          levelLabel: "Ngắn",
          vi: "Đừng nói vòng vo nữa, hãy nói thẳng cho tôi biết chuyện gì đang xảy ra.",
          en: "Stop beating around the bush and tell me what's going on.",
          altEn: "Don't beat around the bush—just tell me directly what happened.",
          keywords: ["beat around the bush", "tell me"],
          note: "'Beat around the bush' diễn đạt sự vòng vo tự nhiên hơn nhiều so với 'don't talk in circles'."
        },
        {
          id: "d2s2",
          level: 1,
          levelLabel: "Ngắn",
          vi: "Tôi rất trân trọng sự góp ý thẳng thắn của bạn.",
          en: "I really appreciate your candid feedback.",
          altEn: "I truly value your honest and candid feedback.",
          keywords: ["appreciate", "candid feedback"],
          note: "'Candid feedback' là collocation cực chuẩn ở trình độ C1."
        },
        {
          id: "d2s3",
          level: 2,
          levelLabel: "Trung bình",
          vi: "Tôi đóng vai người phản biện một chút nhé: liệu khách hàng có sẵn sàng trả thêm tiền không?",
          en: "Just to play devil's advocate, would customers actually be willing to pay more?",
          altEn: "Let me play devil's advocate here: are customers really willing to pay extra?",
          keywords: ["play devil's advocate", "willing to pay"],
          note: "Mở đầu bằng 'Just to play devil's advocate,' giúp bạn phản biện sắc bén mà vẫn cực kỳ lịch sự."
        },
        {
          id: "d2s4",
          level: 2,
          levelLabel: "Trung bình",
          vi: "Thỉnh thoảng chúng tôi không đồng quan điểm, nhưng luôn tìm được cách giải tỏa căng thẳng.",
          en: "We don't always see eye to eye, but we always find a way to clear the air.",
          altEn: "Although we don't always see eye to eye, we manage to clear the air.",
          keywords: ["see eye to eye", "clear the air"],
          note: "Kết hợp hai thành ngữ nhẹ nhàng trong một câu giúp diễn đạt cực kỳ tự nhiên."
        },
        {
          id: "d2s5",
          level: 3,
          levelLabel: "Dài",
          vi: "Cô ấy đã đưa ra một lập luận đầy sức thuyết phục, đồng thời diễn đạt các ý tưởng phức tạp một cách ngắn gọn và dễ hiểu.",
          en: "She presented a compelling argument while articulating complex ideas in a concise and accessible way.",
          altEn: "She made a compelling case and articulated complicated concepts concisely.",
          keywords: ["compelling argument", "articulating", "concise"],
          note: "Cấu trúc rút gọn 'while + V-ing' làm câu dài mạch lạc và đậm chất C1."
        },
        {
          id: "d2s6",
          level: 3,
          levelLabel: "Dài",
          vi: "Vì tin nhắn thường làm mất đi sắc thái giọng điệu, lời nhận xét của bạn có thể dễ dàng bị hiểu sai nếu bạn không đủ tế nhị.",
          en: "Because text messages often lose subtle nuances of tone, your remarks can easily be misconstrued unless you are tactful.",
          altEn: "Since texting strips away nuances in tone, your comments may be misconstrued if you aren't tactful.",
          keywords: ["nuances of tone", "misconstrued", "tactful"],
          note: "Dùng thể bị động 'be misconstrued' kết hợp mệnh đề 'unless' tạo sắc thái phân tích sắc sảo."
        }
      ],
      upgrader: [
        {
          id: "d2u1",
          sentenceBefore: "The speaker gave a ",
          weakPhrase: "very convincing",
          sentenceAfter: " presentation on renewable energy.",
          options: ["compelling", "demanding", "forcing", "pushing"],
          correctIndex: 0,
          c1Phrase: "compelling",
          upgradedSentence: "The speaker gave a compelling presentation on renewable energy.",
          explanation: "'Compelling' mang nghĩa thuyết phục và cuốn hút mạnh mẽ hơn nhiều so với 'very convincing'."
        },
        {
          id: "d2u2",
          sentenceBefore: "Keep your explanation ",
          weakPhrase: "short and clear",
          sentenceAfter: " so the audience doesn't lose focus.",
          options: ["narrow", "concise", "tiny", "shallow"],
          correctIndex: 1,
          c1Phrase: "concise",
          upgradedSentence: "Keep your explanation concise so the audience doesn't lose focus.",
          explanation: "'Concise' chuyên dùng cho lời nói/văn bản ngắn gọn nhưng hàm súc, đủ ý."
        },
        {
          id: "d2u3",
          sentenceBefore: "His instructions were ",
          weakPhrase: "unclear and confusing",
          sentenceAfter: ", leaving everyone unsure of what to do next.",
          options: ["ambitious", "ambiguous", "anonymous", "obvious"],
          correctIndex: 1,
          c1Phrase: "ambiguous",
          upgradedSentence: "His instructions were ambiguous, leaving everyone unsure of what to do next.",
          explanation: "'Ambiguous' nghĩa là mơ hồ, đa nghĩa. Chú ý tránh nhầm với 'ambitious' (tham vọng)."
        },
        {
          id: "d2u4",
          sentenceBefore: "I hope my joke wasn't ",
          weakPhrase: "understood in the wrong way",
          sentenceAfter: " by our international partners.",
          options: ["misplaced", "mislaid", "misconstrued", "misguided"],
          correctIndex: 2,
          c1Phrase: "misconstrued",
          upgradedSentence: "I hope my joke wasn't misconstrued by our international partners.",
          explanation: "'Be misconstrued' là động từ C1 chuẩn xác cho 'bị hiểu lệch ý, diễn giải sai'."
        },
        {
          id: "d2u5",
          sentenceBefore: "We need a ",
          weakPhrase: "polite and careful",
          sentenceAfter: " way to tell the client their timeline isn't realistic.",
          options: ["tactful", "thankful", "fearful", "bashful"],
          correctIndex: 0,
          c1Phrase: "tactful",
          upgradedSentence: "We need a tactful way to tell the client their timeline isn't realistic.",
          explanation: "'Tactful' là khéo léo, tế nhị trong tình huống nhạy cảm."
        }
      ],
      collocations: [
        { id: "d2c1", left: "build", right: "strong rapport", full: "build strong rapport", meaning: "xây dựng sự gắn kết, ăn ý", example: "Small talk helps you build strong rapport with new clients." },
        { id: "d2c2", left: "present", right: "a compelling case", full: "present a compelling case", meaning: "trình bày lập luận đầy thuyết phục", example: "She presented a compelling case for remote flexibility." },
        { id: "d2c3", left: "offer", right: "candid feedback", full: "offer candid feedback", meaning: "đưa ra góp ý thẳng thắn", example: "A good mentor isn't afraid to offer candid feedback." },
        { id: "d2c4", left: "get", right: "your point across", full: "get your point across", meaning: "truyền đạt rõ quan điểm", example: "Slides should support you as you get your point across." },
        { id: "d2c5", left: "read", right: "between the lines", full: "read between the lines", meaning: "hiểu được ẩn ý sâu xa", example: "Try to read between the lines of diplomatic emails." },
        { id: "d2c6", left: "play", right: "devil's advocate", full: "play devil's advocate", meaning: "đóng vai người phản biện", example: "Let me play devil's advocate before we finalize this plan." }
      ],
      cloze: [
        {
          id: "d2cl1",
          answer: "articulate",
          context: "Phỏng vấn việc làm",
          before: "Even if you have great experience, you need to clearly ",
          after: " the value you bring to the role.",
          explanation: "'Articulate' (động từ) nghĩa là diễn đạt rõ ràng, mạch lạc."
        },
        {
          id: "d2cl2",
          answer: "compelling",
          context: "Gọi vốn khởi nghiệp",
          before: "Without a ",
          after: " story behind the data, investors rarely remember a pitch.",
          explanation: "'A compelling story' nghĩa là một câu chuyện lôi cuốn, giàu sức thuyết phục."
        },
        {
          id: "d2cl3",
          answer: "ambiguous",
          context: "Soạn thảo chính sách",
          before: "Avoid using ",
          after: " phrases like 'as soon as possible'—give exact dates instead.",
          explanation: "'Ambiguous phrases' là những cách nói mơ hồ, dễ hiểu khác nhau."
        },
        {
          id: "d2cl4",
          answer: "concise",
          context: "Viết email chuyên nghiệp",
          before: "Busy executives appreciate emails that are polite, structured, and ",
          after: ".",
          explanation: "'Concise' là ngắn gọn, đi thẳng vào trọng tâm."
        },
        {
          id: "d2cl5",
          answer: "rapport",
          context: "Kỹ năng bán hàng",
          before: "Instead of pitching immediately, spend the first five minutes building ",
          after: " with the client.",
          explanation: "'Build rapport with someone' là cụm cố định rất hay dùng trong giao tiếp."
        },
        {
          id: "d2cl6",
          answer: "tactful",
          context: "Góp ý đồng nghiệp",
          before: "Giving honest criticism requires being ",
          after: " enough not to put the other person on the defensive.",
          explanation: "'Tactful' là khéo léo, tinh tế khi nói điều nhạy cảm."
        },
        {
          id: "d2cl7",
          answer: "nuance",
          context: "Học ngoại ngữ C1",
          before: "Moving from B2 to C1 is largely about capturing every subtle ",
          after: " in word choice.",
          explanation: "'Subtle nuance' chỉ sắc thái tinh tế giữa các từ gần nghĩa."
        },
        {
          id: "d2cl8",
          answer: "misconstrue",
          context: "Tranh luận trực tuyến",
          before: "People online are surprisingly quick to ",
          after: " a harmless comment as a personal attack.",
          explanation: "'Misconstrue A as B' nghĩa là hiểu nhầm A thành B."
        },
        {
          id: "d2cl9",
          answer: "candid",
          context: "Phỏng vấn báo chí",
          before: "In a surprisingly ",
          after: " interview, the founder admitted to making early strategic mistakes.",
          explanation: "'A candid interview' là cuộc phỏng vấn thẳng thắn, chân thật."
        },
        {
          id: "d2cl10",
          answer: "eloquent",
          context: "Sự kiện hội thảo",
          before: "Her ",
          after: " closing remarks left everyone inspired to take action.",
          explanation: "'Eloquent remarks' là những lời phát biểu truyền cảm, sắc sảo."
        }
      ],
      scramble: [
        {
          id: "d2sc1",
          sentence: "Using concrete examples is the best way to get your point across.",
          chunks: ["Using concrete examples", "is the best way", "to get", "your point", "across."],
          meaning: "Dùng ví dụ cụ thể là cách tốt nhất để truyền đạt rõ ý của bạn.",
          context: "Mẹo thuyết trình hiệu quả"
        },
        {
          id: "d2sc2",
          sentence: "I always take exaggerated online reviews with a grain of salt.",
          chunks: ["I always take", "exaggerated online reviews", "with a", "grain of", "salt."],
          meaning: "Tôi luôn đón nhận các đánh giá phóng đại trên mạng một cách có chọn lọc.",
          context: "Tư duy tiếp nhận thông tin"
        },
        {
          id: "d2sc3",
          sentence: "We met for coffee after work to clear the air between us.",
          chunks: ["We met", "for coffee", "after work", "to clear the air", "between us."],
          meaning: "Chúng tôi gặp nhau uống cà phê sau giờ làm để giải tỏa hiểu lầm.",
          context: "Hàn gắn quan hệ đồng nghiệp"
        },
        {
          id: "d2sc4",
          sentence: "Just to play devil's advocate, what if our assumptions are wrong?",
          chunks: ["Just to play", "devil's advocate,", "what if", "our assumptions", "are wrong?"],
          meaning: "Đóng vai người phản biện một chút nhé, lỡ như các giả định của ta sai thì sao?",
          context: "Phản biện trong cuộc họp"
        },
        {
          id: "d2sc5",
          sentence: "If you read between the lines, he is clearly hesitant about relocating.",
          chunks: ["If you read", "between the lines,", "he is clearly", "hesitant about", "relocating."],
          meaning: "Nếu hiểu ẩn ý, rõ ràng anh ấy đang do dự về việc chuyển nơi ở.",
          context: "Phân tích tình huống giao tiếp"
        }
      ],
      spotMistake: [
        {
          id: "d2m1",
          category: "Cấu trúc động từ Explain",
          segments: ["Could", "you", "explain me", "how", "this", "new", "policy", "works?"],
          errorIndex: 2,
          wrongText: "explain me",
          options: ["explain to me", "explain for me", "explain at me", "explain with me"],
          correctOption: "explain to me",
          correctedSentence: "Could you explain to me how this new policy works?",
          explanation: "Không dùng 'explain someone something'. Phải dùng 'explain something TO someone' hoặc 'explain to someone how/why...'."
        },
        {
          id: "d2m2",
          category: "Cấu trúc Suggest",
          segments: ["She", "suggested", "me to rewrite", "the", "opening", "paragraph", "more", "concisely."],
          errorIndex: 2,
          wrongText: "me to rewrite",
          options: ["that I rewrite", "me rewriting", "to me rewrite", "for me rewrite"],
          correctOption: "that I rewrite",
          correctedSentence: "She suggested that I rewrite the opening paragraph more concisely.",
          explanation: "Động từ 'suggest' KHÔNG dùng cấu trúc 'suggest somebody to do something'. Hãy dùng 'suggest + V-ing' hoặc 'suggest (that) + S + (should) V'."
        },
        {
          id: "d2m3",
          category: "Giới từ đi với Emphasis",
          segments: ["The", "trainer", "placed", "great", "emphasis", "in", "active", "listening", "skills."],
          errorIndex: 5,
          wrongText: "in",
          options: ["on", "at", "for", "with"],
          correctOption: "on",
          correctedSentence: "The trainer placed great emphasis on active listening skills.",
          explanation: "Cụm chuẩn là 'place / put emphasis ON something' (nhấn mạnh vào điều gì)."
        },
        {
          id: "d2m4",
          category: "Phân biệt Say / Tell",
          segments: ["He", "didn't", "tell", "anything", "about", "the", "upcoming", "reorganization."],
          errorIndex: 2,
          wrongText: "tell",
          options: ["say", "speak", "talk", "inform"],
          correctOption: "say",
          correctedSentence: "He didn't say anything about the upcoming reorganization.",
          explanation: "'Tell' cần có tân ngữ chỉ người đi sau (tell ME something), còn 'say' dùng với 'anything/something' trực tiếp."
        },
        {
          id: "d2m5",
          category: "Động từ Mention",
          segments: ["She", "briefly", "mentioned about", "her", "concern", "at", "the", "end", "of", "the", "call."],
          errorIndex: 2,
          wrongText: "mentioned about",
          options: ["mentioned", "mentioned on", "mentioned to", "mentioned over"],
          correctOption: "mentioned",
          correctedSentence: "She briefly mentioned her concern at the end of the call.",
          explanation: "Giống như 'discuss', động từ 'mention' đi thẳng với tân ngữ (mention something), KHÔNG thêm 'about'."
        }
      ]
    },

    // =========================================================================
    // DAY 3: CRITICAL THINKING & DECISIONS
    // =========================================================================
    {
      day: 3,
      themeVi: "Tư duy phản biện & Ra quyết định",
      themeEn: "Critical Thinking & Decisions",
      quote: {
        en: "It is the mark of an educated mind to entertain a thought without accepting it.",
        author: "Aristotle",
        vi: "Dấu hiệu của một trí tuệ sâu sắc là có thể cân nhắc một ý tưởng mà không vội vàng chấp nhận nó."
      },
      vocab: [
        {
          id: "d3v1",
          word: "pragmatic",
          ipa: "/præɡˈmæt.ɪk/",
          pos: "adj",
          level: "C1",
          meaning: "thực tế, thực dụng theo hướng hiệu quả",
          nuance: "Giải quyết vấn đề dựa trên thực tế thay vì lý thuyết suông.",
          example: "Rather than chasing perfection, we took a pragmatic approach to ship version one.",
          exampleVi: "Thay vì chạy theo sự hoàn hảo, chúng tôi chọn hướng tiếp cận thực tế để tung ra phiên bản đầu tiên."
        },
        {
          id: "d3v2",
          word: "scrutinize",
          ipa: "/ˈskruː.tɪ.naɪz/",
          pos: "verb",
          level: "C1",
          meaning: "xem xét kỹ lưỡng, soi xét cẩn mật",
          nuance: "Nâng cấp mạnh từ 'look closely at' hoặc 'check carefully'.",
          example: "Analysts began to scrutinize the data for any signs of hidden bias.",
          exampleVi: "Các nhà phân tích bắt đầu soi xét kỹ dữ liệu để tìm dấu hiệu thiên lệch ẩn giấu."
        },
        {
          id: "d3v3",
          word: "dilemma",
          ipa: "/daɪˈlem.ə/",
          pos: "noun",
          level: "B2",
          meaning: "tình thế tiến thoái lưỡng nan",
          nuance: "Phải chọn giữa hai phương án đều khó khăn hoặc có đánh đổi lớn.",
          example: "Many graduates face the dilemma of choosing between high pay and meaningful work.",
          exampleVi: "Nhiều sinh viên mới ra trường đối mặt với thế lưỡng nan giữa lương cao và công việc ý nghĩa."
        },
        {
          id: "d3v4",
          word: "ramification",
          ipa: "/ˌræm.ɪ.fɪˈkeɪ.ʃən/",
          pos: "noun",
          level: "C1",
          meaning: "hệ lụy, hậu quả phức tạp về sau",
          nuance: "Thường dùng ở số nhiều 'ramifications' cho các kết quả không lường trước.",
          example: "Have we fully considered the legal ramifications of storing user data overseas?",
          exampleVi: "Chúng ta đã cân nhắc hết các hệ lụy pháp lý của việc lưu dữ liệu người dùng ở nước ngoài chưa?"
        },
        {
          id: "d3v5",
          word: "plausible",
          ipa: "/ˈplɔː.zə.bəl/",
          pos: "adj",
          level: "C1",
          meaning: "có vẻ hợp lý, đáng tin, có khả năng đúng",
          nuance: "Dùng cho lời giải thích, giả thuyết nghe có lý ('a plausible explanation').",
          example: "His excuse sounded plausible at first, though a few details didn't add up.",
          exampleVi: "Lý do của anh ta ban đầu nghe khá hợp lý, dù có vài chi tiết không khớp nhau."
        },
        {
          id: "d3v6",
          word: "impartial",
          ipa: "/ɪmˈpɑː.ʃəl/",
          pos: "adj",
          level: "C1",
          meaning: "công tâm, khách quan, không thiên vị",
          nuance: "Cao cấp hơn 'fair', đặc biệt trong đánh giá, báo chí, tranh luận.",
          example: "We invited an impartial consultant to audit the hiring process.",
          exampleVi: "Chúng tôi mời một chuyên gia tư vấn khách quan đến kiểm toán quy trình tuyển dụng."
        },
        {
          id: "d3v7",
          word: "trade-off",
          ipa: "/ˈtreɪd.ɒf/",
          pos: "noun",
          level: "C1",
          meaning: "sự đánh đổi (được cái này mất cái kia)",
          nuance: "Rất đắt giá khi phân tích ưu-nhược điểm trong IELTS Writing/Speaking và công việc.",
          example: "There is always a trade-off between speed and thoroughness.",
          exampleVi: "Luôn có sự đánh đổi giữa tốc độ và độ kỹ lưỡng."
        },
        {
          id: "d3v8",
          word: "unanimous",
          ipa: "/juːˈnæn.ɪ.məs/",
          pos: "adj",
          level: "C1",
          meaning: "nhất trí hoàn toàn (100% đồng thuận)",
          nuance: "Thường đi với 'decision', 'vote', 'agreement'.",
          example: "After hours of debate, the committee reached a unanimous decision.",
          exampleVi: "Sau nhiều giờ tranh luận, ủy ban đã đạt được quyết định nhất trí hoàn toàn."
        },
        {
          id: "d3v9",
          word: "foresight",
          ipa: "/ˈfɔː.saɪt/",
          pos: "noun",
          level: "C1",
          meaning: "tầm nhìn xa, sự nhìn xa trông rộng",
          nuance: "Khả năng dự đoán trước điều gì sẽ cần thiết trong tương lai.",
          example: "She had the foresight to build an emergency fund before quitting her job.",
          exampleVi: "Cô ấy có tầm nhìn xa khi xây dựng quỹ dự phòng trước khi nghỉ việc."
        },
        {
          id: "d3v10",
          word: "fallacy",
          ipa: "/ˈfæl.ə.si/",
          pos: "noun",
          level: "C1",
          meaning: "ngụy biện, niềm tin sai lầm phổ biến",
          nuance: "Chỉ lập luận sai logic (ví dụ: 'sunk cost fallacy' - ngụy biện chi phí chìm).",
          example: "Believing that longer hours automatically mean higher output is a common fallacy.",
          exampleVi: "Tin rằng làm nhiều giờ hơn đồng nghĩa với năng suất cao hơn là một ngộ nhận phổ biến."
        }
      ],
      expressions: [
        {
          id: "d3e1",
          phrase: "weigh the pros and cons",
          type: "Expression",
          meaning: "cân nhắc kỹ mặt lợi và mặt hại",
          context: "Cụm chuẩn mực trước khi đưa ra quyết định lớn.",
          example: "Take your time to weigh the pros and cons before accepting the relocation offer.",
          exampleVi: "Hãy dành thời gian cân nhắc kỹ lợi hại trước khi nhận lời chuyển công tác."
        },
        {
          id: "d3e2",
          phrase: "jump to conclusions",
          type: "Idiom",
          meaning: "vội vàng kết luận khi chưa đủ thông tin",
          context: "Thường dùng để nhắc nhở giữ sự bình tĩnh và khách quan.",
          example: "Let's check the server logs before jumping to conclusions about what caused the outage.",
          exampleVi: "Hãy kiểm tra nhật ký máy chủ trước khi vội kết luận nguyên nhân gây sập hệ thống."
        },
        {
          id: "d3e3",
          phrase: "on the fence",
          type: "Idiom",
          meaning: "lưỡng lự, đứng giữa chưa nghiêng về bên nào",
          context: "Dùng khi bạn chưa quyết định được giữa hai lựa chọn.",
          example: "I'm still on the fence about whether to pursue a master's degree abroad.",
          exampleVi: "Tôi vẫn đang phân vân không biết có nên học thạc sĩ ở nước ngoài hay không."
        },
        {
          id: "d3e4",
          phrase: "in hindsight",
          type: "Expression",
          meaning: "nhìn lại mới thấy (sau khi sự việc đã qua)",
          context: "Cực kỳ tự nhiên khi rút kinh nghiệm từ quá khứ.",
          example: "In hindsight, expanding so aggressively without testing local demand was a mistake.",
          exampleVi: "Nhìn lại mới thấy, mở rộng quá ồ ạt mà chưa thử nghiệm nhu cầu địa phương là một sai lầm."
        },
        {
          id: "d3e5",
          phrase: "think outside the box",
          type: "Idiom",
          meaning: "tư duy đột phá, thoát khỏi lối mòn",
          context: "Dùng trong brainstorming hoặc khen ngợi giải pháp sáng tạo.",
          example: "When traditional ads stopped working, the team had to think outside the box.",
          exampleVi: "Khi quảng cáo truyền thống hết hiệu quả, cả nhóm buộc phải nghĩ ra hướng đột phá."
        },
        {
          id: "d3e6",
          phrase: "food for thought",
          type: "Idiom",
          meaning: "điều đáng để suy ngẫm",
          context: "Dùng khi ai đó chia sẻ một góc nhìn thú vị khiến bạn phải suy nghĩ thêm.",
          example: "Your point about long-term sustainability definitely gives us food for thought.",
          exampleVi: "Quan điểm của bạn về tính bền vững dài hạn thực sự cho chúng tôi nhiều điều đáng suy ngẫm."
        },
        {
          id: "d3e7",
          phrase: "rule something out",
          type: "Phrasal Verb",
          meaning: "loại trừ khả năng nào đó",
          context: "Dùng trong phân tích, chẩn đoán vấn đề hoặc loại bỏ phương án.",
          example: "We can't rule out the possibility of another interest rate hike this year.",
          exampleVi: "Chúng ta không thể loại trừ khả năng lãi suất tăng thêm một lần nữa trong năm nay."
        },
        {
          id: "d3e8",
          phrase: "the bottom line",
          type: "Idiom",
          meaning: "điểm mấu chốt cuối cùng, kết luận cốt lõi",
          context: "Dùng để tóm gọn vấn đề phức tạp thành ý quan trọng nhất.",
          example: "The bottom line is that we need a sustainable business model, not just viral growth.",
          exampleVi: "Điểm mấu chốt là chúng ta cần mô hình kinh doanh bền vững, chứ không chỉ tăng trưởng ảo."
        },
        {
          id: "d3e9",
          phrase: "play it by ear",
          type: "Idiom",
          meaning: "tùy cơ ứng biến, xem tình hình rồi tính tiếp",
          context: "Dùng khi chưa thể chốt kế hoạch cứng mà phải linh hoạt theo diễn biến.",
          example: "Since the weather forecast is unpredictable, let's just play it by ear this weekend.",
          exampleVi: "Vì dự báo thời tiết khó lường, cuối tuần này ta cứ tùy cơ ứng biến nhé."
        },
        {
          id: "d3e10",
          phrase: "narrow something down",
          type: "Phrasal Verb",
          meaning: "thu hẹp phạm vi lựa chọn",
          context: "Dùng khi lọc danh sách ứng viên, ý tưởng hay sản phẩm.",
          example: "We reviewed fifty resumes and narrowed the list down to four strong finalists.",
          exampleVi: "Chúng tôi xem năm mươi hồ sơ và thu hẹp danh sách xuống còn bốn ứng viên sáng giá nhất."
        }
      ],
      speakingReflex: [
        {
          id: "d3s1",
          level: 1,
          levelLabel: "Ngắn",
          vi: "Đừng vội kết luận trước khi nghe cả hai phía.",
          en: "Don't jump to conclusions before hearing both sides.",
          altEn: "Let's not jump to conclusions until we hear both sides.",
          keywords: ["jump to conclusions", "both sides"],
          note: "Cấu trúc 'before + V-ing' gọn gàng và tự nhiên."
        },
        {
          id: "d3s2",
          level: 1,
          levelLabel: "Ngắn",
          vi: "Tôi vẫn đang phân vân chưa quyết định được nên chọn phương án nào.",
          en: "I'm still on the fence about which option to choose.",
          altEn: "I'm still sitting on the fence regarding which option to pick.",
          keywords: ["on the fence", "which option"],
          note: "'Be on the fence about something' chuẩn bản xứ hơn nhiều so với 'I'm still hesitating'."
        },
        {
          id: "d3s3",
          level: 2,
          levelLabel: "Trung bình",
          vi: "Nhìn lại mới thấy, chúng ta nên cân nhắc kỹ các hệ lụy dài hạn trước khi ký hợp đồng.",
          en: "In hindsight, we should have weighed the long-term ramifications before signing the contract.",
          altEn: "Looking back, we ought to have considered the long-term ramifications before signing.",
          keywords: ["In hindsight", "should have weighed", "ramifications"],
          note: "Cấu trúc 'should have + V3/ed' kết hợp 'In hindsight' diễn tả sự rút kinh nghiệm chuẩn xác."
        },
        {
          id: "d3s4",
          level: 2,
          levelLabel: "Trung bình",
          vi: "Luôn có sự đánh đổi giữa việc tung sản phẩm nhanh và đảm bảo chất lượng hoàn hảo.",
          en: "There is always a trade-off between launching quickly and ensuring flawless quality.",
          altEn: "You always face a trade-off between speed to market and top-notch quality.",
          keywords: ["trade-off between", "launching quickly", "quality"],
          note: "'A trade-off between A and B' là cấu trúc đinh để ghi điểm C1."
        },
        {
          id: "d3s5",
          level: 3,
          levelLabel: "Dài",
          vi: "Mặc dù lời giải thích của anh ấy nghe có vẻ hợp lý, hội đồng vẫn muốn soi xét kỹ bằng chứng một cách hoàn toàn khách quan.",
          en: "Although his explanation sounded plausible, the panel still wanted to scrutinize the evidence in an impartial manner.",
          altEn: "While his explanation seemed plausible, the board insisted on scrutinizing the evidence impartially.",
          keywords: ["plausible", "scrutinize the evidence", "impartial"],
          note: "Sử dụng liền 3 từ khóa C1 tự nhiên: 'plausible', 'scrutinize', 'impartial'."
        },
        {
          id: "d3s6",
          level: 3,
          levelLabel: "Dài",
          vi: "Điểm mấu chốt là chúng ta cần chọn một giải pháp thực tế thay vì bị mắc kẹt trong thế lưỡng nan giữa hai lựa chọn không hoàn hảo.",
          en: "The bottom line is that we need to take a pragmatic approach instead of getting stuck in a dilemma between two imperfect choices.",
          altEn: "The bottom line is we must be pragmatic rather than staying trapped in a dilemma.",
          keywords: ["The bottom line is", "pragmatic approach", "dilemma"],
          note: "Khung mở đầu 'The bottom line is that...' giúp dẫn dắt lập luận cực kỳ thuyết phục."
        }
      ],
      upgrader: [
        {
          id: "d3u1",
          sentenceBefore: "We need a ",
          weakPhrase: "practical and realistic",
          sentenceAfter: " solution that works within our current constraints.",
          options: ["dramatic", "pragmatic", "automatic", "erratic"],
          correctIndex: 1,
          c1Phrase: "pragmatic",
          upgradedSentence: "We need a pragmatic solution that works within our current constraints.",
          explanation: "'Pragmatic' là tính từ C1 chuẩn xác chỉ tư duy thực tế, giải quyết vấn đề hiệu quả."
        },
        {
          id: "d3u2",
          sentenceBefore: "Auditors will ",
          weakPhrase: "look very closely at",
          sentenceAfter: " every financial statement from the last five years.",
          options: ["glimpse", "scrutinize", "browse", "skim"],
          correctIndex: 1,
          c1Phrase: "scrutinize",
          upgradedSentence: "Auditors will scrutinize every financial statement from the last five years.",
          explanation: "'Scrutinize' diễn tả hành động kiểm tra, soi xét cực kỳ chi tiết và nghiêm ngặt."
        },
        {
          id: "d3u3",
          sentenceBefore: "That sounds like a ",
          weakPhrase: "believable and logical",
          sentenceAfter: " theory, though we still need proof.",
          options: ["plausible", "portable", "palpable", "perishable"],
          correctIndex: 0,
          c1Phrase: "plausible",
          upgradedSentence: "That sounds like a plausible theory, though we still need proof.",
          explanation: "'Plausible' nghĩa là nghe có lý, có khả năng đúng."
        },
        {
          id: "d3u4",
          sentenceBefore: "Judges must remain completely ",
          weakPhrase: "fair and not taking sides",
          sentenceAfter: " throughout the trial.",
          options: ["incomplete", "impartial", "impatient", "immature"],
          correctIndex: 1,
          c1Phrase: "impartial",
          upgradedSentence: "Judges must remain completely impartial throughout the trial.",
          explanation: "'Impartial' nghĩa là công tâm, không thiên vị bên nào."
        },
        {
          id: "d3u5",
          sentenceBefore: "Have you considered the long-term ",
          weakPhrase: "bad and complex results",
          sentenceAfter: " of cutting the research budget?",
          options: ["ramifications", "decorations", "celebrations", "illustrations"],
          correctIndex: 0,
          c1Phrase: "ramifications",
          upgradedSentence: "Have you considered the long-term ramifications of cutting the research budget?",
          explanation: "'Ramifications' là danh từ C1 dùng cho các hệ lụy phức tạp, kéo dài từ một quyết định."
        }
      ],
      collocations: [
        { id: "d3c1", left: "weigh", right: "the pros and cons", full: "weigh the pros and cons", meaning: "cân nhắc lợi hại", example: "We need to weigh the pros and cons before deciding." },
        { id: "d3c2", left: "jump", right: "to conclusions", full: "jump to conclusions", meaning: "vội vàng kết luận", example: "Don't jump to conclusions without seeing the facts." },
        { id: "d3c3", left: "reach", right: "a unanimous decision", full: "reach a unanimous decision", meaning: "đạt quyết định nhất trí hoàn toàn", example: "The jury reached a unanimous decision in two hours." },
        { id: "d3c4", left: "rule out", right: "a possibility", full: "rule out a possibility", meaning: "loại trừ một khả năng", example: "Doctors couldn't rule out an allergic reaction." },
        { id: "d3c5", left: "face", right: "an ethical dilemma", full: "face an ethical dilemma", meaning: "đối mặt tình thế tiến thoái lưỡng nan về đạo đức", example: "AI researchers often face an ethical dilemma." },
        { id: "d3c6", left: "draw", right: "a conclusion", full: "draw a conclusion", meaning: "rút ra kết luận", example: "It's too early to draw a conclusion from this small sample." }
      ],
      cloze: [
        {
          id: "d3cl1",
          answer: "pragmatic",
          context: "Ra quyết định kinh doanh",
          before: "Instead of debating ideal scenarios, let's be ",
          after: " and focus on what we can actually deliver this month.",
          explanation: "'Pragmatic' là thực tế, tập trung vào giải pháp khả thi."
        },
        {
          id: "d3cl2",
          answer: "scrutinize",
          context: "Kiểm định chất lượng",
          before: "Journalists must ",
          after: " their sources carefully before publishing sensitive claims.",
          explanation: "'Scrutinize sources' nghĩa là thẩm tra, soi xét nguồn tin cẩn mật."
        },
        {
          id: "d3cl3",
          answer: "dilemma",
          context: "Lựa chọn cá nhân",
          before: "Choosing between staying close to family and taking a dream job overseas was a real ",
          after: ".",
          explanation: "'Dilemma' là tình huống khó xử phải chọn một trong hai."
        },
        {
          id: "d3cl4",
          answer: "ramification",
          context: "Phân tích chính sách",
          before: "One unintended ",
          after: " of the new tax rule was a drop in small-business hiring.",
          explanation: "'Unintended ramification' là hệ lụy ngoài ý muốn."
        },
        {
          id: "d3cl5",
          answer: "plausible",
          context: "Điều tra sự cố",
          before: "Of all the theories proposed, human error seemed the most ",
          after: " explanation.",
          explanation: "'Plausible explanation' nghĩa là lời giải thích có lý nhất."
        },
        {
          id: "d3cl6",
          answer: "impartial",
          context: "Hòa giải tranh chấp",
          before: "To resolve the dispute fairly, both sides requested an ",
          after: " mediator.",
          explanation: "'Impartial mediator' là người trung gian công tâm, không thiên vị."
        },
        {
          id: "d3cl7",
          answer: "trade-off",
          context: "Thiết kế sản phẩm",
          before: "Adding extra security layers comes with a ",
          after: " in user convenience.",
          explanation: "'Come with a trade-off' nghĩa là đi kèm với sự đánh đổi."
        },
        {
          id: "d3cl8",
          answer: "unanimous",
          context: "Biểu quyết hội đồng",
          before: "The proposal passed with ",
          after: " support—not a single member voted against it.",
          explanation: "'Unanimous support' là sự ủng hộ tuyệt đối 100%."
        },
        {
          id: "d3cl9",
          answer: "foresight",
          context: "Quản trị rủi ro",
          before: "Thankfully, the engineers had the ",
          after: " to design backup servers before traffic spiked.",
          explanation: "'Have the foresight to do something' là có tầm nhìn xa để chuẩn bị trước."
        },
        {
          id: "d3cl10",
          answer: "fallacy",
          context: "Tư duy phản biện",
          before: "Continuing a failing project solely because you already invested time in it is the sunk cost ",
          after: ".",
          explanation: "'Sunk cost fallacy' là ngụy biện chi phí chìm."
        }
      ],
      scramble: [
        {
          id: "d3sc1",
          sentence: "Take your time to weigh the pros and cons before making a decision.",
          chunks: ["Take your time", "to weigh", "the pros and cons", "before making", "a decision."],
          meaning: "Hãy dành thời gian cân nhắc lợi hại trước khi đưa ra quyết định.",
          context: "Khuyên người khác suy nghĩ kỹ"
        },
        {
          id: "d3sc2",
          sentence: "In hindsight, we should have tested the idea with real users first.",
          chunks: ["In hindsight,", "we should have", "tested the idea", "with real users", "first."],
          meaning: "Nhìn lại mới thấy, đáng lẽ ta nên thử ý tưởng với người dùng thật trước.",
          context: "Rút kinh nghiệm sau dự án"
        },
        {
          id: "d3sc3",
          sentence: "We reviewed fifty candidates and narrowed the list down to three.",
          chunks: ["We reviewed", "fifty candidates", "and narrowed", "the list down", "to three."],
          meaning: "Chúng tôi xem năm mươi ứng viên và rút gọn danh sách xuống còn ba người.",
          context: "Cập nhật tuyển dụng"
        },
        {
          id: "d3sc4",
          sentence: "Your insight about hidden costs definitely gives us food for thought.",
          chunks: ["Your insight", "about hidden costs", "definitely gives us", "food for", "thought."],
          meaning: "Góc nhìn của bạn về chi phí ẩn thực sự cho chúng tôi nhiều điều đáng suy ngẫm.",
          context: "Phản hồi tích cực trong thảo luận"
        },
        {
          id: "d3sc5",
          sentence: "We cannot rule out the possibility of delays during peak season.",
          chunks: ["We cannot", "rule out", "the possibility", "of delays", "during peak season."],
          meaning: "Chúng ta không thể loại trừ khả năng chậm trễ vào mùa cao điểm.",
          context: "Đánh giá rủi ro kế hoạch"
        }
      ],
      spotMistake: [
        {
          id: "d3m1",
          category: "Mệnh đề phụ thuộc",
          segments: ["The", "reason", "we", "delayed", "the", "launch", "is because", "testing", "took", "longer."],
          errorIndex: 6,
          wrongText: "is because",
          options: ["is that", "is due", "was because", "is for"],
          correctOption: "is that",
          correctedSentence: "The reason we delayed the launch is that testing took longer.",
          explanation: "Trong tiếng Anh trang trọng B2–C1, tránh lặp nghĩa 'The reason ... is because'. Hãy dùng 'The reason ... is that + mệnh đề'."
        },
        {
          id: "d3m2",
          category: "Cấu trúc Consist of",
          segments: ["The", "committee", "is consisted of", "five", "independent", "experts."],
          errorIndex: 2,
          wrongText: "is consisted of",
          options: ["consists of", "consists with", "is consisting of", "consist of"],
          correctOption: "consists of",
          correctedSentence: "The committee consists of five independent experts.",
          explanation: "'Consist of' KHÔNG bao giờ dùng ở dạng bị động! Dùng chủ động 'consists of' (hoặc bị động với 'is composed of / is made up of')."
        },
        {
          id: "d3m3",
          category: "Phân biệt Compare",
          segments: ["Comparing to", "last", "year's", "results,", "our", "current", "growth", "is", "impressive."],
          errorIndex: 0,
          wrongText: "Comparing to",
          options: ["Compared to", "Compare with", "Being compare to", "In comparing to"],
          correctOption: "Compared to",
          correctedSentence: "Compared to last year's results, our current growth is impressive.",
          explanation: "Chủ ngữ 'our current growth' được so sánh (nghĩa bị động), nên mệnh đề rút gọn phải dùng phân từ quá khứ 'Compared to / Compared with'."
        },
        {
          id: "d3m4",
          category: "Thì với Since",
          segments: ["I", "am", "working", "on", "this", "research", "project", "since", "January."],
          errorIndex: 1,
          wrongText: "am",
          options: ["have been", "was", "will be", "had"],
          correctOption: "have been",
          correctedSentence: "I have been working on this research project since January.",
          explanation: "Với mốc thời gian 'since + mốc quá khứ' kéo dài đến hiện tại, phải dùng Hiện tại hoàn thành tiếp diễn ('have been working'), không dùng Hiện tại tiếp diễn."
        },
        {
          id: "d3m5",
          category: "Số ít / Số nhiều với Number of",
          segments: ["A", "large", "number", "of", "analysts", "has", "questioned", "the", "new", "forecast."],
          errorIndex: 5,
          wrongText: "has",
          options: ["have", "is", "was", "does"],
          correctOption: "have",
          correctedSentence: "A large number of analysts have questioned the new forecast.",
          explanation: "'A number of + N số nhiều' đi với động từ SỐ NHIỀU ('have'), còn 'The number of + N số nhiều' mới đi với động từ số ít ('has')."
        }
      ]
    },

    // =========================================================================
    // DAY 4: TECHNOLOGY & INNOVATION
    // =========================================================================
    {
      day: 4,
      themeVi: "Công nghệ & Đổi mới sáng tạo",
      themeEn: "Technology & Innovation",
      quote: {
        en: "Technology is a useful servant but a dangerous master.",
        author: "Christian Lous Lange",
        vi: "Công nghệ là người đầy tớ hữu ích nhưng lại là một ông chủ nguy hiểm."
      },
      vocab: [
        {
          id: "d4v1",
          word: "ubiquitous",
          ipa: "/juːˈbɪk.wɪ.təs/",
          pos: "adj",
          level: "C1",
          meaning: "có mặt ở khắp mọi nơi, phổ biến tràn ngập",
          nuance: "Từ C1 cực kỳ ấn tượng thay cho 'everywhere' khi nói về smartphone, AI, Wi-Fi.",
          example: "Smartphones have become so ubiquitous that it's hard to imagine commuting without them.",
          exampleVi: "Điện thoại thông minh đã trở nên phổ biến khắp mọi nơi đến mức khó tưởng tượng việc đi lại mà thiếu chúng."
        },
        {
          id: "d4v2",
          word: "obsolete",
          ipa: "/ˌɒb.səlˈiːt/",
          pos: "adj",
          level: "C1",
          meaning: "lỗi thời, không còn được dùng nữa",
          nuance: "Mạnh hơn 'old-fashioned', thường đi với cụm 'render something obsolete' (làm cho lỗi thời).",
          example: "Rapid advances in streaming quickly rendered DVD players obsolete.",
          exampleVi: "Sự tiến bộ nhanh chóng của phát trực tuyến đã nhanh chóng khiến đầu đĩa DVD trở nên lỗi thời."
        },
        {
          id: "d4v3",
          word: "disruptive",
          ipa: "/dɪsˈrʌp.tɪv/",
          pos: "adj",
          level: "C1",
          meaning: "mang tính đột phá (làm thay đổi cuộc chơi); hoặc gây gián đoạn",
          nuance: "Trong công nghệ, 'disruptive innovation' mang nghĩa tích cực: đổi mới làm đảo lộn thị trường cũ.",
          example: "Generative AI is proving to be one of the most disruptive technologies of the decade.",
          exampleVi: "AI tạo sinh đang chứng tỏ là một trong những công nghệ mang tính đột phá nhất thập kỷ."
        },
        {
          id: "d4v4",
          word: "seamless",
          ipa: "/ˈsiːm.ləs/",
          pos: "adj",
          level: "C1",
          meaning: "liền mạch, mượt mà, không vết gợn",
          nuance: "Rất phổ biến trong UX/sản phẩm: 'a seamless experience / seamless integration'.",
          example: "Users expect a seamless transition when switching between desktop and mobile apps.",
          exampleVi: "Người dùng kỳ vọng sự chuyển đổi mượt mà khi chuyển qua lại giữa ứng dụng máy tính và điện thoại."
        },
        {
          id: "d4v5",
          word: "vulnerability",
          ipa: "/ˌvʌl.nər.əˈbɪl.ə.ti/",
          pos: "noun",
          level: "C1",
          meaning: "lỗ hổng (bảo mật), điểm dễ bị tổn thương",
          nuance: "Dùng trong cả an ninh mạng lẫn tâm lý/sức khỏe.",
          example: "Engineers rushed to patch a critical security vulnerability before it could be exploited.",
          exampleVi: "Các kỹ sư khẩn trương vá một lỗ hổng bảo mật nghiêm trọng trước khi nó bị khai thác."
        },
        {
          id: "d4v6",
          word: "scalable",
          ipa: "/ˈskeɪ.lə.bəl/",
          pos: "adj",
          level: "C1",
          meaning: "có khả năng mở rộng quy mô dễ dàng",
          nuance: "Từ khóa cốt lõi khi nói về phần mềm, hệ thống hoặc mô hình kinh doanh.",
          example: "We chose cloud infrastructure because it offers a highly scalable solution.",
          exampleVi: "Chúng tôi chọn hạ tầng đám mây vì nó cung cấp giải pháp có khả năng mở rộng rất cao."
        },
        {
          id: "d4v7",
          word: "automation",
          ipa: "/ˌɔː.təˈmeɪ.ʃən/",
          pos: "noun",
          level: "B2",
          meaning: "sự tự động hóa",
          nuance: "Thay thế thao tác lặp lại của con người bằng máy móc hoặc phần mềm.",
          example: "Automation can eliminate tedious data entry and free up employees for creative work.",
          exampleVi: "Tự động hóa có thể loại bỏ việc nhập liệu nhàm chán và giải phóng nhân viên cho công việc sáng tạo."
        },
        {
          id: "d4v8",
          word: "intuitive",
          ipa: "/ɪnˈtʃuː.ɪ.tɪv/",
          pos: "adj",
          level: "C1",
          meaning: "trực quan, dễ hiểu ngay theo bản năng",
          nuance: "Dùng khen giao diện ứng dụng dễ dùng mà không cần đọc hướng dẫn.",
          example: "The app's interface is so intuitive that even first-time users master it within minutes.",
          exampleVi: "Giao diện ứng dụng trực quan đến mức ngay cả người dùng lần đầu cũng thành thạo trong vài phút."
        },
        {
          id: "d4v9",
          word: "safeguard",
          ipa: "/ˈseɪf.ɡɑːd/",
          pos: "verb / noun",
          level: "C1",
          meaning: "bảo vệ nghiêm ngặt; biện pháp bảo vệ",
          nuance: "Trang trọng hơn 'protect', hay đi với 'privacy', 'personal data', 'democracy'.",
          example: "Stricter regulations are needed to safeguard consumer privacy in the digital age.",
          exampleVi: "Cần có những quy định chặt chẽ hơn để bảo vệ quyền riêng tư người tiêu dùng trong kỷ nguyên số."
        },
        {
          id: "d4v10",
          word: "cutting-edge",
          ipa: "/ˌkʌt.ɪŋˈedʒ/",
          pos: "adj",
          level: "C1",
          meaning: "tiên tiến nhất, tối tân hàng đầu",
          nuance: "Thay thế hoàn hảo cho 'very modern / most advanced'.",
          example: "The lab uses cutting-edge imaging tools to detect diseases far earlier.",
          exampleVi: "Phòng thí nghiệm sử dụng công cụ chẩn đoán hình ảnh tiên tiến nhất để phát hiện bệnh sớm hơn nhiều."
        }
      ],
      expressions: [
        {
          id: "d4e1",
          phrase: "ahead of the curve",
          type: "Idiom",
          meaning: "đi trước thời đại, dẫn đầu xu hướng",
          context: "Dùng khi nói về công ty hoặc cá nhân nhanh nhạy đón đầu công nghệ mới.",
          example: "Continuous learning is the best way to stay ahead of the curve in tech.",
          exampleVi: "Học tập liên tục là cách tốt nhất để luôn dẫn đầu xu hướng trong ngành công nghệ."
        },
        {
          id: "d4e2",
          phrase: "a double-edged sword",
          type: "Idiom",
          meaning: "con dao hai lưỡi (vừa có lợi vừa có hại)",
          context: "Cực kỳ hữu ích khi bàn luận về AI, mạng xã hội, làm việc từ xa.",
          example: "Constant connectivity is a double-edged sword: it boosts speed but erodes personal time.",
          exampleVi: "Kết nối liên tục là con dao hai lưỡi: nó tăng tốc độ nhưng lại bào mòn thời gian cá nhân."
        },
        {
          id: "d4e3",
          phrase: "reinvent the wheel",
          type: "Idiom",
          meaning: "làm lại thứ đã có sẵn một cách không cần thiết",
          context: "Thường dùng ở dạng phủ định: 'No need to reinvent the wheel'.",
          example: "Why reinvent the wheel when an open-source library already solves this problem?",
          exampleVi: "Tội gì phải làm lại từ đầu khi đã có thư viện mã nguồn mở giải quyết vấn đề này rồi?"
        },
        {
          id: "d4e4",
          phrase: "a game changer",
          type: "Expression",
          meaning: "nhân tố thay đổi hoàn toàn cuộc chơi",
          context: "Dùng khen ngợi phát minh, công cụ hoặc chiến lược tạo bước ngoặt lớn.",
          example: "Real-time translation earbuds could be a total game changer for international travel.",
          exampleVi: "Tai nghe dịch thuật thời gian thực có thể thay đổi hoàn toàn trải nghiệm du lịch quốc tế."
        },
        {
          id: "d4e5",
          phrase: "roll something out",
          type: "Phrasal Verb",
          meaning: "triển khai, phát hành dần một sản phẩm/tính năng mới",
          context: "Cụm động từ cực kỳ phổ biến trong giới công nghệ và kinh doanh.",
          example: "They plan to roll out the new privacy controls to all users next month.",
          exampleVi: "Họ dự định triển khai các công cụ kiểm soát quyền riêng tư mới cho toàn bộ người dùng vào tháng tới."
        },
        {
          id: "d4e6",
          phrase: "phase something out",
          type: "Phrasal Verb",
          meaning: "loại bỏ dần dần, ngừng sử dụng theo lộ trình",
          context: "Trái nghĩa với 'roll out', hay dùng cho phần mềm cũ hoặc nhiên liệu hóa thạch.",
          example: "The browser will gradually phase out third-party tracking cookies.",
          exampleVi: "Trình duyệt sẽ dần loại bỏ cookie theo dõi của bên thứ ba."
        },
        {
          id: "d4e7",
          phrase: "at your fingertips",
          type: "Idiom",
          meaning: "ngay trong tầm tay, sẵn sàng bất cứ lúc nào",
          context: "Dùng khi nói về kho tri thức hoặc tiện ích công nghệ dễ tiếp cận.",
          example: "With modern search engines, virtually any information is right at your fingertips.",
          exampleVi: "Với các công cụ tìm kiếm hiện đại, hầu như mọi thông tin đều nằm ngay trong tầm tay bạn."
        },
        {
          id: "d4e8",
          phrase: "pull the plug on something",
          type: "Idiom",
          meaning: "chấm dứt, khai tử một dự án hoặc dịch vụ",
          context: "Dùng khi công ty ngừng đầu tư hoặc đóng cửa một sản phẩm.",
          example: "After two years of low adoption, the studio decided to pull the plug on the app.",
          exampleVi: "Sau hai năm lượng người dùng thấp, studio quyết định khai tử ứng dụng đó."
        },
        {
          id: "d4e9",
          phrase: "bridge the gap",
          type: "Expression",
          meaning: "thu hẹp khoảng cách, kết nối hai phía",
          context: "Rất hay dùng trong chủ đề giáo dục, công nghệ và bất bình đẳng số.",
          example: "Affordable laptops help bridge the digital gap in rural communities.",
          exampleVi: "Máy tính xách tay giá phải chăng giúp thu hẹp khoảng cách số ở các vùng nông thôn."
        },
        {
          id: "d4e10",
          phrase: "keep pace with",
          type: "Expression",
          meaning: "bắt kịp nhịp độ phát triển của cái gì",
          context: "Dùng khi nói về luật pháp, kỹ năng chạy theo tốc độ công nghệ.",
          example: "Education systems often struggle to keep pace with rapid technological change.",
          exampleVi: "Hệ thống giáo dục thường chật vật để bắt kịp tốc độ thay đổi nhanh chóng của công nghệ."
        }
      ],
      speakingReflex: [
        {
          id: "d4s1",
          level: 1,
          levelLabel: "Ngắn",
          vi: "Trí tuệ nhân tạo thực sự là con dao hai lưỡi.",
          en: "Artificial intelligence is truly a double-edged sword.",
          altEn: "AI is really a double-edged sword.",
          keywords: ["double-edged sword", "Artificial intelligence"],
          note: "Cách diễn đạt súc tích và cực kỳ tự nhiên để mở đầu quan điểm."
        },
        {
          id: "d4s2",
          level: 1,
          levelLabel: "Ngắn",
          vi: "Không cần phải làm lại từ đầu khi đã có giải pháp sẵn rồi.",
          en: "There's no need to reinvent the wheel when a solution already exists.",
          altEn: "We don't need to reinvent the wheel when a ready-made solution exists.",
          keywords: ["no need to", "reinvent the wheel"],
          note: "Idiom 'reinvent the wheel' rất ghi điểm trong môi trường làm việc quốc tế."
        },
        {
          id: "d4s3",
          level: 2,
          levelLabel: "Trung bình",
          vi: "Giao diện ứng dụng này rất trực quan và mang lại trải nghiệm liền mạch.",
          en: "This app's interface is remarkably intuitive and offers a seamless experience.",
          altEn: "The app has an intuitive interface that delivers a seamless user experience.",
          keywords: ["intuitive", "seamless experience"],
          note: "Cặp tính từ 'intuitive' + 'seamless' chuẩn ngôn ngữ thiết kế sản phẩm C1."
        },
        {
          id: "d4s4",
          level: 2,
          levelLabel: "Trung bình",
          vi: "Nhiều quy định pháp luật hiện nay đang chật vật để bắt kịp tốc độ phát triển công nghệ.",
          en: "Many current regulations are struggling to keep pace with technological advances.",
          altEn: "Existing laws struggle to keep pace with the rapid evolution of technology.",
          keywords: ["struggling to", "keep pace with", "technological advances"],
          note: "'Keep pace with' trang trọng và hay hơn 'catch up with' trong ngữ cảnh công nghệ."
        },
        {
          id: "d4s5",
          level: 3,
          levelLabel: "Dài",
          vi: "Mặc dù tự động hóa có thể khiến một số công việc lặp đi lặp lại trở nên lỗi thời, nó cũng giải phóng con người để tập trung vào sáng tạo.",
          en: "While automation may render some repetitive jobs obsolete, it also frees people to focus on creative work.",
          altEn: "Although automation could make certain routine roles obsolete, it frees humans up for creative tasks.",
          keywords: ["render ... obsolete", "repetitive jobs", "frees people"],
          note: "Cấu trúc 'render + O + obsolete' là cấu trúc C1 cực kỳ đắt giá."
        },
        {
          id: "d4s6",
          level: 3,
          levelLabel: "Dài",
          vi: "Khi điện thoại thông minh đã có mặt ở khắp mọi nơi, các công ty cần biện pháp mạnh mẽ hơn để bảo vệ quyền riêng tư và vá lỗ hổng bảo mật.",
          en: "Now that smartphones have become ubiquitous, companies need stronger measures to safeguard privacy and patch security vulnerabilities.",
          altEn: "Since smartphones are ubiquitous today, firms must take stronger steps to safeguard privacy and fix vulnerabilities.",
          keywords: ["Now that", "ubiquitous", "safeguard privacy", "vulnerabilities"],
          note: "Liên từ 'Now that...' (giờ đây khi mà...) tạo sắc thái thời sự rất tự nhiên."
        }
      ],
      upgrader: [
        {
          id: "d4u1",
          sentenceBefore: "Contactless payments have become ",
          weakPhrase: "seen everywhere",
          sentenceAfter: " in major cities around the world.",
          options: ["unanimous", "ubiquitous", "ambiguous", "curious"],
          correctIndex: 1,
          c1Phrase: "ubiquitous",
          upgradedSentence: "Contactless payments have become ubiquitous in major cities around the world.",
          explanation: "'Ubiquitous' mang nghĩa xuất hiện ở khắp mọi nơi, phổ biến toàn diện."
        },
        {
          id: "d4u2",
          sentenceBefore: "Cloud storage has made floppy disks completely ",
          weakPhrase: "too old to be used anymore",
          sentenceAfter: ".",
          options: ["absolute", "obsolete", "resolute", "dilute"],
          correctIndex: 1,
          c1Phrase: "obsolete",
          upgradedSentence: "Cloud storage has made floppy disks completely obsolete.",
          explanation: "'Obsolete' nghĩa là lỗi thời, không còn giá trị sử dụng nữa."
        },
        {
          id: "d4u3",
          sentenceBefore: "The hospital invested in ",
          weakPhrase: "the newest and most advanced",
          sentenceAfter: " robotic surgery equipment.",
          options: ["cutting-edge", "sharp-edged", "double-edged", "hard-edged"],
          correctIndex: 0,
          c1Phrase: "cutting-edge",
          upgradedSentence: "The hospital invested in cutting-edge robotic surgery equipment.",
          explanation: "'Cutting-edge' là tính từ ghép C1 chuẩn cho công nghệ tiên tiến nhất."
        },
        {
          id: "d4u4",
          sentenceBefore: "Customers love the ",
          weakPhrase: "smooth and uninterrupted",
          sentenceAfter: " checkout experience on mobile.",
          options: ["endless", "seamless", "careless", "priceless"],
          correctIndex: 1,
          c1Phrase: "seamless",
          upgradedSentence: "Customers love the seamless checkout experience on mobile.",
          explanation: "'Seamless' diễn tả trải nghiệm mượt mà, liền mạch không vướng mắc."
        },
        {
          id: "d4u5",
          sentenceBefore: "Strong encryption helps ",
          weakPhrase: "carefully protect",
          sentenceAfter: " sensitive medical records from hackers.",
          options: ["safeguard", "overlook", "withhold", "undermine"],
          correctIndex: 0,
          c1Phrase: "safeguard",
          upgradedSentence: "Strong encryption helps safeguard sensitive medical records from hackers.",
          explanation: "'Safeguard' (bảo vệ nghiêm ngặt) chuẩn và trang trọng hơn 'carefully protect'."
        }
      ],
      collocations: [
        { id: "d4c1", left: "stay", right: "ahead of the curve", full: "stay ahead of the curve", meaning: "luôn dẫn đầu xu hướng", example: "We invest in R&D to stay ahead of the curve." },
        { id: "d4c2", left: "render", right: "a skill obsolete", full: "render a skill obsolete", meaning: "khiến một kỹ năng trở nên lỗi thời", example: "Automation may render manual bookkeeping obsolete." },
        { id: "d4c3", left: "safeguard", right: "user privacy", full: "safeguard user privacy", meaning: "bảo vệ quyền riêng tư người dùng", example: "Tech platforms have a duty to safeguard user privacy." },
        { id: "d4c4", left: "bridge", right: "the digital gap", full: "bridge the digital gap", meaning: "thu hẹp khoảng cách số", example: "Public Wi-Fi initiatives help bridge the digital gap." },
        { id: "d4c5", left: "roll out", right: "a major update", full: "roll out a major update", meaning: "triển khai bản cập nhật lớn", example: "The team will roll out a major update next Tuesday." },
        { id: "d4c6", left: "patch", right: "a security vulnerability", full: "patch a security vulnerability", meaning: "vá lỗ hổng bảo mật", example: "Update your browser immediately to patch a security vulnerability." }
      ],
      cloze: [
        {
          id: "d4cl1",
          answer: "ubiquitous",
          context: "Xu hướng công nghệ",
          before: "QR codes used to feel like a novelty, yet today they are ",
          after: " in restaurants and shops everywhere.",
          explanation: "'Ubiquitous' chỉ thứ phổ biến ở mọi ngóc ngách."
        },
        {
          id: "d4cl2",
          answer: "obsolete",
          context: "Lịch sử thiết bị",
          before: "Within a single decade, digital cameras made film rolls largely ",
          after: " for everyday consumers.",
          explanation: "'Make something obsolete' nghĩa là khiến thứ gì trở nên lỗi thời."
        },
        {
          id: "d4cl3",
          answer: "disruptive",
          context: "Phân tích thị trường",
          before: "Ride-hailing apps proved deeply ",
          after: " to the traditional taxi industry.",
          explanation: "'Disruptive' chỉ sự đổi mới làm đảo lộn ngành công nghiệp truyền thống."
        },
        {
          id: "d4cl4",
          answer: "seamless",
          context: "Đánh giá ứng dụng",
          before: "Syncing notes across my phone and laptop is completely ",
          after: "—it happens instantly in the background.",
          explanation: "'Seamless' nghĩa là mượt mà, liền mạch không trục trặc."
        },
        {
          id: "d4cl5",
          answer: "vulnerability",
          context: "An ninh mạng",
          before: "Researchers alerted the software vendor after discovering a critical ",
          after: " in the login system.",
          explanation: "'Critical vulnerability' là lỗ hổng bảo mật nghiêm trọng."
        },
        {
          id: "d4cl6",
          answer: "scalable",
          context: "Kiến trúc khởi nghiệp",
          before: "Before pitching to venture capitalists, prove that your business model is truly ",
          after: ".",
          explanation: "'Scalable business model' là mô hình kinh doanh có khả năng nhân rộng quy mô."
        },
        {
          id: "d4cl7",
          answer: "automation",
          context: "Tương lai việc làm",
          before: "Factory ",
          after: " has increased output dramatically while reducing workplace injuries.",
          explanation: "'Factory automation' nghĩa là tự động hóa nhà máy."
        },
        {
          id: "d4cl8",
          answer: "intuitive",
          context: "Thiết kế giao diện",
          before: "Good design should feel ",
          after: "; if users need a 50-page manual, something went wrong.",
          explanation: "'Feel intuitive' là mang lại cảm giác trực quan, dễ dùng tự nhiên."
        },
        {
          id: "d4cl9",
          answer: "safeguard",
          context: "Luật dữ liệu",
          before: "Two-factor authentication is a simple way to ",
          after: " your online banking accounts.",
          explanation: "'Safeguard accounts' nghĩa là bảo vệ tài khoản an toàn."
        },
        {
          id: "d4cl10",
          answer: "cutting-edge",
          context: "Nghiên cứu y học",
          before: "The startup combines ",
          after: " machine learning with affordable medical sensors.",
          explanation: "'Cutting-edge machine learning' là công nghệ học máy tối tân hàng đầu."
        }
      ],
      scramble: [
        {
          id: "d4sc1",
          sentence: "Constant connectivity is a double-edged sword for modern workers.",
          chunks: ["Constant connectivity", "is a", "double-edged sword", "for modern", "workers."],
          meaning: "Kết nối liên tục là con dao hai lưỡi đối với người lao động hiện đại.",
          context: "Thảo luận về công nghệ và công việc"
        },
        {
          id: "d4sc2",
          sentence: "Education systems often struggle to keep pace with rapid innovation.",
          chunks: ["Education systems", "often struggle", "to keep pace", "with rapid", "innovation."],
          meaning: "Hệ thống giáo dục thường chật vật bắt kịp tốc độ đổi mới nhanh chóng.",
          context: "Chủ đề giáo dục & công nghệ"
        },
        {
          id: "d4sc3",
          sentence: "Why reinvent the wheel when reliable tools already exist?",
          chunks: ["Why reinvent", "the wheel", "when reliable", "tools", "already exist?"],
          meaning: "Tội gì phải làm lại từ đầu khi đã có những công cụ đáng tin cậy rồi?",
          context: "Góp ý kỹ thuật thông minh"
        },
        {
          id: "d4sc4",
          sentence: "They plan to phase out legacy software by the end of the year.",
          chunks: ["They plan to", "phase out", "legacy software", "by the end", "of the year."],
          meaning: "Họ dự định loại bỏ dần phần mềm cũ trước cuối năm nay.",
          context: "Thông báo lộ trình kỹ thuật"
        },
        {
          id: "d4sc5",
          sentence: "Continuous curiosity helps you stay ahead of the curve in any field.",
          chunks: ["Continuous curiosity", "helps you stay", "ahead of", "the curve", "in any field."],
          meaning: "Sự tò mò học hỏi liên tục giúp bạn dẫn đầu xu hướng ở bất kỳ lĩnh vực nào.",
          context: "Phát triển bản thân"
        }
      ],
      spotMistake: [
        {
          id: "d4m1",
          category: "Danh từ không đếm được",
          segments: ["The", "platform", "collects", "too", "many informations", "about", "user", "habits."],
          errorIndex: 4,
          wrongText: "many informations",
          options: ["much information", "many information", "much informations", "a lot informations"],
          correctOption: "much information",
          correctedSentence: "The platform collects too much information about user habits.",
          explanation: "'Information' là danh từ không đếm được: không thêm '-s' và phải dùng 'much' thay vì 'many'."
        },
        {
          id: "d4m2",
          category: "Mệnh đề quan hệ",
          segments: ["This", "is", "the", "software", "what", "helped", "us", "automate", "our", "reports."],
          errorIndex: 4,
          wrongText: "what",
          options: ["that", "whom", "where", "who"],
          correctOption: "that",
          correctedSentence: "This is the software that helped us automate our reports.",
          explanation: "Không dùng 'what' làm đại từ quan hệ sau danh từ ('the software'). Phải dùng 'that' hoặc 'which'."
        },
        {
          id: "d4m3",
          category: "Cấu trúc Enable",
          segments: ["Cloud", "tools", "enable", "teams", "collaborating", "in", "real", "time."],
          errorIndex: 4,
          wrongText: "collaborating",
          options: ["to collaborate", "collaborate", "for collaborating", "collaborated"],
          correctOption: "to collaborate",
          correctedSentence: "Cloud tools enable teams to collaborate in real time.",
          explanation: "Động từ 'enable' đi với cấu trúc 'enable somebody TO DO something'."
        },
        {
          id: "d4m4",
          category: "Phân biệt Depend",
          segments: ["Whether", "the", "app", "succeeds", "is depend on", "how", "intuitive", "it", "feels."],
          errorIndex: 4,
          wrongText: "is depend on",
          options: ["depends on", "depending on", "is depending to", "depend of"],
          correctOption: "depends on",
          correctedSentence: "Whether the app succeeds depends on how intuitive it feels.",
          explanation: "'Depend' là động từ thường, KHÔNG đi với 'be' ('is depend'). Dùng 'depends on' (hoặc dùng tính từ 'is dependent on')."
        },
        {
          id: "d4m5",
          category: "Cấu trúc Prevent",
          segments: ["Encryption", "prevents", "hackers", "to read", "your", "private", "messages."],
          errorIndex: 3,
          wrongText: "to read",
          options: ["from reading", "of reading", "not reading", "reading to"],
          correctOption: "from reading",
          correctedSentence: "Encryption prevents hackers from reading your private messages.",
          explanation: "Cấu trúc chuẩn là 'prevent somebody FROM doing something' (ngăn cản ai làm gì)."
        }
      ]
    },

    // =========================================================================
    // DAY 5: WELL-BEING & LIFESTYLE
    // =========================================================================
    {
      day: 5,
      themeVi: "Sức khỏe tinh thần & Lối sống cân bằng",
      themeEn: "Well-being & Lifestyle",
      quote: {
        en: "Almost everything will work again if you unplug it for a few minutes, including you.",
        author: "Anne Lamott",
        vi: "Hầu như mọi thứ sẽ hoạt động lại tốt hơn nếu bạn rút phích cắm vài phút, kể cả chính bạn."
      },
      vocab: [
        {
          id: "d5v1",
          word: "resilient",
          ipa: "/rɪˈzɪl.jənt/",
          pos: "adj",
          level: "C1",
          meaning: "kiên cường, có khả năng phục hồi nhanh sau khó khăn",
          nuance: "Từ rất đẹp để miêu tả sức bật tinh thần ('emotionally resilient').",
          example: "Regular exercise and strong friendships help people stay resilient during tough times.",
          exampleVi: "Tập thể dục đều đặn và tình bạn bền chặt giúp con người vững vàng vượt qua giai đoạn khó khăn."
        },
        {
          id: "d5v2",
          word: "sedentary",
          ipa: "/ˈsed.ən.tər.i/",
          pos: "adj",
          level: "C1",
          meaning: "ít vận động, ngồi nhiều một chỗ",
          nuance: "Collocation kinh điển ở trình độ C1: 'a sedentary lifestyle'.",
          example: "A sedentary lifestyle increases the risk of back pain and chronic fatigue.",
          exampleVi: "Lối sống ít vận động làm tăng nguy cơ đau lưng và mệt mỏi mãn tính."
        },
        {
          id: "d5v3",
          word: "alleviate",
          ipa: "/əˈliː.vi.eɪt/",
          pos: "verb",
          level: "C1",
          meaning: "làm dịu bớt, giảm nhẹ (cơn đau, căng thẳng, triệu chứng)",
          nuance: "Nâng cấp từ 'reduce / make less painful'. Hay đi với 'stress', 'symptoms', 'anxiety'.",
          example: "Even a ten-minute walk outdoors can significantly alleviate afternoon stress.",
          exampleVi: "Ngay cả một chuyến đi bộ mười phút ngoài trời cũng có thể giảm căng thẳng buổi chiều đáng kể."
        },
        {
          id: "d5v4",
          word: "mindful",
          ipa: "/ˈmaɪnd.fəl/",
          pos: "adj",
          level: "C1",
          meaning: "chánh niệm, để tâm trọn vẹn vào hiện tại; lưu tâm",
          nuance: "Dùng cho lối sống tỉnh thức ('be mindful of your screen time').",
          example: "I'm trying to be more mindful of how much time I spend scrolling before bed.",
          exampleVi: "Tôi đang cố gắng để ý hơn đến lượng thời gian mình lướt điện thoại trước khi ngủ."
        },
        {
          id: "d5v5",
          word: "detrimental",
          ipa: "/ˌdet.rɪˈmen.təl/",
          pos: "adj",
          level: "C1",
          meaning: "gây hại, bất lợi nghiêm trọng",
          nuance: "Nâng cấp học thuật của 'very harmful'; luôn đi với giới từ 'to' ('detrimental to health').",
          example: "Chronic sleep deprivation is deeply detrimental to both memory and mood.",
          exampleVi: "Thiếu ngủ kéo dài gây hại nghiêm trọng cho cả trí nhớ lẫn tâm trạng."
        },
        {
          id: "d5v6",
          word: "rejuvenate",
          ipa: "/rɪˈdʒuː.və.neɪt/",
          pos: "verb",
          level: "C1",
          meaning: "tái tạo năng lượng, làm tươi mới lại",
          nuance: "Cảm giác tràn đầy sức sống trở lại sau kỳ nghỉ hoặc giấc ngủ ngon.",
          example: "A quiet weekend in the mountains completely rejuvenated me.",
          exampleVi: "Một cuối tuần yên tĩnh trên núi đã giúp tôi tái tạo năng lượng hoàn toàn."
        },
        {
          id: "d5v7",
          word: "overwhelmed",
          ipa: "/ˌəʊ.vəˈwelmd/",
          pos: "adj",
          level: "B2",
          meaning: "choáng ngợp, quá tải cảm xúc/công việc",
          nuance: "Cảm giác có quá nhiều thứ ập đến cùng lúc khiến bạn không biết bắt đầu từ đâu.",
          example: "When I feel overwhelmed, I break the day down into three tiny, manageable steps.",
          exampleVi: "Khi cảm thấy quá tải, tôi chia nhỏ ngày hôm đó thành ba bước bé xíu dễ xử lý."
        },
        {
          id: "d5v8",
          word: "holistic",
          ipa: "/həʊˈlɪs.tɪk/",
          pos: "adj",
          level: "C1",
          meaning: "toàn diện, nhìn nhận tổng thể các yếu tố liên kết",
          nuance: "Thường đi với 'approach to health / well-being' (tiếp cận sức khỏe cả thân lẫn tâm).",
          example: "Modern clinics increasingly promote a holistic approach combining nutrition, sleep, and mental care.",
          exampleVi: "Các phòng khám hiện đại ngày càng thúc đẩy hướng tiếp cận toàn diện kết hợp dinh dưỡng, giấc ngủ và tinh thần."
        },
        {
          id: "d5v9",
          word: "sustainable",
          ipa: "/səˈsteɪ.nə.bəl/",
          pos: "adj",
          level: "B2",
          meaning: "bền vững, có thể duy trì lâu dài",
          nuance: "Không chỉ dùng cho môi trường mà còn cho thói quen ('a sustainable routine').",
          example: "Extreme diets rarely work; focus on building sustainable eating habits instead.",
          exampleVi: "Ăn kiêng khắc nghiệt hiếm khi hiệu quả; hãy tập trung xây dựng thói quen ăn uống bền vững."
        },
        {
          id: "d5v10",
          word: "unwind",
          ipa: "/ʌnˈwaɪnd/",
          pos: "verb",
          level: "B2",
          meaning: "thư giãn, thả lỏng đầu óc sau giờ làm",
          nuance: "Tự nhiên hơn hẳn 'relax' khi nói về việc xả hơi buổi tối.",
          example: "Listening to jazz while cooking is my favorite way to unwind after a hectic day.",
          exampleVi: "Nghe nhạc jazz trong lúc nấu ăn là cách yêu thích của tôi để thư giãn sau một ngày bận rộn."
        }
      ],
      expressions: [
        {
          id: "d5e1",
          phrase: "recharge your batteries",
          type: "Idiom",
          meaning: "nạp lại năng lượng",
          context: "Cách nói cực kỳ phổ biến khi cần nghỉ ngơi ngắn ngày hoặc cuối tuần.",
          example: "I'm switching off work notifications this Sunday to recharge my batteries.",
          exampleVi: "Tôi sẽ tắt thông báo công việc Chủ nhật này để nạp lại năng lượng."
        },
        {
          id: "d5e2",
          phrase: "take a toll on something",
          type: "Idiom",
          meaning: "gây ảnh hưởng xấu dần, bào mòn sức khỏe/tinh thần",
          context: "Cụm C1 cực hay cho chủ đề áp lực cuộc sống và sức khỏe.",
          example: "Years of late-night shifts eventually took a heavy toll on his health.",
          exampleVi: "Nhiều năm làm ca đêm cuối cùng đã bào mòn sức khỏe của anh ấy nặng nề."
        },
        {
          id: "d5e3",
          phrase: "strike a balance",
          type: "Expression",
          meaning: "tìm được sự cân bằng hài hòa giữa hai thái cực",
          context: "Collocation đắt giá hơn nhiều so với 'find a balance'.",
          example: "Working from home makes it harder to strike a healthy balance between work and rest.",
          exampleVi: "Làm việc tại nhà khiến việc giữ cân bằng lành mạnh giữa làm việc và nghỉ ngơi khó hơn."
        },
        {
          id: "d5e4",
          phrase: "burn the candle at both ends",
          type: "Idiom",
          meaning: "làm việc/thức khuya dậy sớm quá sức, vắt kiệt bản thân",
          context: "Miêu tả người làm việc từ sáng sớm đến đêm muộn không nghỉ.",
          example: "If you keep burning the candle at both ends, your immune system will give out.",
          exampleVi: "Nếu bạn cứ làm việc vắt kiệt sức ngày đêm như vậy, hệ miễn dịch sẽ sớm sụp đổ."
        },
        {
          id: "d5e5",
          phrase: "cut back on something",
          type: "Phrasal Verb",
          meaning: "cắt giảm bớt thứ gì (cà phê, đường, thời gian dùng màn hình)",
          context: "Tự nhiên hơn nhiều so với 'reduce the amount of'.",
          example: "I've been trying to cut back on caffeine after 2 p.m. to sleep more deeply.",
          exampleVi: "Tôi đang cố cắt giảm caffeine sau 2 giờ chiều để ngủ sâu giấc hơn."
        },
        {
          id: "d5e6",
          phrase: "under the weather",
          type: "Idiom",
          meaning: "cảm thấy hơi mệt, không được khỏe trong người",
          context: "Cách nói lịch sự, tự nhiên khi xin nghỉ ốm nhẹ hoặc hỏi thăm sức khỏe.",
          example: "I'm feeling a bit under the weather today, so I'll work from home.",
          exampleVi: "Hôm nay tôi thấy hơi mệt trong người nên sẽ làm việc tại nhà."
        },
        {
          id: "d5e7",
          phrase: "take a breather",
          type: "Expression",
          meaning: "nghỉ xả hơi một chút để lấy lại sức",
          context: "Dùng khi bạn cần dừng vài phút giữa lúc căng thẳng.",
          example: "Let's step away from the screen for ten minutes and take a breather.",
          exampleVi: "Hãy rời màn hình mười phút để nghỉ xả hơi một chút nhé."
        },
        {
          id: "d5e8",
          phrase: "get into the habit of",
          type: "Expression",
          meaning: "hình thành thói quen làm việc gì",
          context: "Rất tốt khi kể về hành trình xây dựng nếp sống tích cực.",
          example: "Once you get into the habit of stretching every morning, your body craves it.",
          exampleVi: "Một khi bạn đã quen với việc giãn cơ mỗi sáng, cơ thể bạn sẽ tự mong chờ điều đó."
        },
        {
          id: "d5e9",
          phrase: "clear your head",
          type: "Expression",
          meaning: "làm đầu óc thanh thản, tỉnh táo lại",
          context: "Dùng khi ra ngoài đi dạo, chạy bộ lúc đang bế tắc suy nghĩ.",
          example: "Whenever I'm stuck on a problem, a brisk walk helps me clear my head.",
          exampleVi: "Mỗi khi bí ý tưởng, một cuộc đi bộ nhanh giúp tôi thông suốt đầu óc."
        },
        {
          id: "d5e10",
          phrase: "in the long run",
          type: "Idiom",
          meaning: "về lâu dài, xét trong dài hạn",
          context: "Dùng để nhấn mạnh giá trị bền vững theo thời gian.",
          example: "Investing fifteen minutes a day in your health pays off hugely in the long run.",
          exampleVi: "Đầu tư mười lăm phút mỗi ngày cho sức khỏe sẽ mang lại quả ngọt lớn về lâu dài."
        }
      ],
      speakingReflex: [
        {
          id: "d5s1",
          level: 1,
          levelLabel: "Ngắn",
          vi: "Tôi cần cuối tuần này để nạp lại năng lượng.",
          en: "I really need this weekend to recharge my batteries.",
          altEn: "I need the weekend to recharge my batteries.",
          keywords: ["recharge my batteries", "this weekend"],
          note: "'Recharge my batteries' sinh động hơn nhiều so với 'get my energy back'."
        },
        {
          id: "d5s2",
          level: 1,
          levelLabel: "Ngắn",
          vi: "Tôi đang cố cắt giảm cà phê để ngủ ngon hơn.",
          en: "I'm trying to cut back on coffee so I can sleep better.",
          altEn: "I've been cutting back on caffeine to improve my sleep.",
          keywords: ["cut back on", "sleep better"],
          note: "Phrasal verb 'cut back on' là cách người bản xứ nói khi giảm bớt thói quen xấu."
        },
        {
          id: "d5s3",
          level: 2,
          levelLabel: "Trung bình",
          vi: "Thức khuya làm việc thường xuyên đang dần bào mòn sức khỏe tinh thần của bạn đấy.",
          en: "Regularly working late is gradually taking a toll on your mental health.",
          altEn: "Staying up late to work is taking a heavy toll on your well-being.",
          keywords: ["taking a toll on", "mental health"],
          note: "'Take a toll on something' là collocation cực ghi điểm ở trình độ C1."
        },
        {
          id: "d5s4",
          level: 2,
          levelLabel: "Trung bình",
          vi: "Đi bộ ngoài trời sau bữa trưa giúp tôi thư giãn và làm đầu óc tỉnh táo lại.",
          en: "Going for a walk outdoors after lunch helps me unwind and clear my head.",
          altEn: "Taking a stroll outside after lunch helps me unwind and clear my head.",
          keywords: ["unwind", "clear my head"],
          note: "Kết hợp 'unwind' và 'clear my head' nghe cực kỳ tự nhiên, mượt mà."
        },
        {
          id: "d5s5",
          level: 3,
          levelLabel: "Dài",
          vi: "Lối sống ít vận động và thiếu ngủ kéo dài gây hại nghiêm trọng cho cả sức khỏe thể chất lẫn khả năng tập trung.",
          en: "A sedentary lifestyle and chronic sleep deprivation are deeply detrimental to both physical health and concentration.",
          altEn: "Leading a sedentary lifestyle while lacking sleep is seriously detrimental to your body and focus.",
          keywords: ["sedentary lifestyle", "detrimental to", "concentration"],
          note: "Nhớ giới từ 'to' đi sau 'detrimental' ('detrimental to + N')."
        },
        {
          id: "d5s6",
          level: 3,
          levelLabel: "Dài",
          vi: "Về lâu dài, việc tìm được sự cân bằng lành mạnh và duy trì thói quen bền vững quan trọng hơn nhiều so với những nỗ lực nhất thời.",
          en: "In the long run, striking a healthy balance and maintaining sustainable habits matter far more than short-lived bursts of effort.",
          altEn: "In the long run, striking a balance and building sustainable routines are much more important than temporary efforts.",
          keywords: ["In the long run", "striking a healthy balance", "sustainable habits"],
          note: "Dùng danh động từ làm chủ ngữ ('striking... and maintaining...') giúp câu văn sang trọng, chuẩn C1."
        }
      ],
      upgrader: [
        {
          id: "d5u1",
          sentenceBefore: "Excessive sugar intake is ",
          weakPhrase: "very harmful",
          sentenceAfter: " to cardiovascular health.",
          options: ["detrimental", "fundamental", "ornamental", "sentimental"],
          correctIndex: 0,
          c1Phrase: "detrimental",
          upgradedSentence: "Excessive sugar intake is detrimental to cardiovascular health.",
          explanation: "'Detrimental to something' là cách nâng cấp chuẩn xác nhất cho 'very harmful to'."
        },
        {
          id: "d5u2",
          sentenceBefore: "Deep breathing exercises can quickly ",
          weakPhrase: "make less severe",
          sentenceAfter: " symptoms of anxiety.",
          options: ["elevate", "alleviate", "aggravate", "calculate"],
          correctIndex: 1,
          c1Phrase: "alleviate",
          upgradedSentence: "Deep breathing exercises can quickly alleviate symptoms of anxiety.",
          explanation: "'Alleviate symptoms / pain / stress' nghĩa là làm dịu nhẹ; đừng nhầm với 'aggravate' (làm trầm trọng thêm)."
        },
        {
          id: "d5u3",
          sentenceBefore: "Many office workers lead a ",
          weakPhrase: "sitting-too-much",
          sentenceAfter: " lifestyle without realizing its risks.",
          options: ["secondary", "sedentary", "solitary", "sanitary"],
          correctIndex: 1,
          c1Phrase: "sedentary",
          upgradedSentence: "Many office workers lead a sedentary lifestyle without realizing its risks.",
          explanation: "'Lead a sedentary lifestyle' là cụm từ chuẩn mực cho lối sống ngồi nhiều, ít vận động."
        },
        {
          id: "d5u4",
          sentenceBefore: "I enjoy reading fiction at night to ",
          weakPhrase: "relax after stress",
          sentenceAfter: " before going to sleep.",
          options: ["unwind", "undo", "undergo", "underline"],
          correctIndex: 0,
          c1Phrase: "unwind",
          upgradedSentence: "I enjoy reading fiction at night to unwind before going to sleep.",
          explanation: "'Unwind' mang đúng sắc thái thả lỏng tinh thần sau một ngày căng thẳng."
        },
        {
          id: "d5u5",
          sentenceBefore: "Children are often surprisingly ",
          weakPhrase: "strong and quick to recover",
          sentenceAfter: " when adapting to new environments.",
          options: ["reluctant", "resilient", "redundant", "resistant"],
          correctIndex: 1,
          c1Phrase: "resilient",
          upgradedSentence: "Children are often surprisingly resilient when adapting to new environments.",
          explanation: "'Resilient' diễn tả khả năng phục hồi và thích nghi kiên cường."
        }
      ],
      collocations: [
        { id: "d5c1", left: "alleviate", right: "symptoms", full: "alleviate symptoms", meaning: "làm dịu các triệu chứng", example: "Ginger tea can help alleviate symptoms of a mild cold." },
        { id: "d5c2", left: "lead", right: "a sedentary lifestyle", full: "lead a sedentary lifestyle", meaning: "sống lối sống ít vận động", example: "Standing desks help if you lead a sedentary lifestyle." },
        { id: "d5c3", left: "strike", right: "a healthy balance", full: "strike a healthy balance", meaning: "tìm sự cân bằng lành mạnh", example: "It takes practice to strike a healthy balance between ambition and rest." },
        { id: "d5c4", left: "take", right: "a heavy toll on", full: "take a heavy toll on", meaning: "gây tổn hại nặng nề đến", example: "Chronic stress can take a heavy toll on your sleep." },
        { id: "d5c5", left: "recharge", right: "your batteries", full: "recharge your batteries", meaning: "nạp lại năng lượng", example: "Take a few days off to recharge your batteries." },
        { id: "d5c6", left: "adopt", right: "a holistic approach", full: "adopt a holistic approach", meaning: "áp dụng cách tiếp cận toàn diện", example: "She decided to adopt a holistic approach to fitness." }
      ],
      cloze: [
        {
          id: "d5cl1",
          answer: "resilient",
          context: "Tâm lý học tích cực",
          before: "Practicing gratitude daily makes your mind noticeably more ",
          after: " in the face of setbacks.",
          explanation: "'Resilient in the face of setbacks' nghĩa là kiên cường trước nghịch cảnh."
        },
        {
          id: "d5cl2",
          answer: "sedentary",
          context: "Sức khỏe văn phòng",
          before: "Because my job is mostly ",
          after: ", I set an hourly reminder to stand up and stretch.",
          explanation: "'Sedentary' mô tả công việc ngồi nhiều, ít vận động."
        },
        {
          id: "d5cl3",
          answer: "alleviate",
          context: "Chăm sóc sức khỏe",
          before: "Gentle yoga stretches can effectively ",
          after: " tension in your neck and shoulders.",
          explanation: "'Alleviate tension' nghĩa là làm dịu sự căng cứng/căng thẳng."
        },
        {
          id: "d5cl4",
          answer: "mindful",
          context: "Thói quen lành mạnh",
          before: "Try to be ",
          after: " of your breathing whenever you notice your heart racing.",
          explanation: "'Be mindful of something' nghĩa là chú tâm, nhận biết rõ điều gì."
        },
        {
          id: "d5cl5",
          answer: "detrimental",
          context: "Nghiên cứu giấc ngủ",
          before: "Blue light right before bedtime can be ",
          after: " to natural melatonin production.",
          explanation: "'Detrimental to something' nghĩa là gây hại cho điều gì."
        },
        {
          id: "d5cl6",
          answer: "rejuvenate",
          context: "Kỳ nghỉ cuối tuần",
          before: "Even a short digital detox can ",
          after: " your creativity and energy levels.",
          explanation: "'Rejuvenate' là phục hồi, làm tươi mới sức sống."
        },
        {
          id: "d5cl7",
          answer: "overwhelmed",
          context: "Quản lý cảm xúc",
          before: "It's completely normal to feel ",
          after: " when juggling full-time work and evening classes.",
          explanation: "'Feel overwhelmed' diễn tả trạng thái bị choáng ngợp, quá sức."
        },
        {
          id: "d5cl8",
          answer: "holistic",
          context: "Y học hiện đại",
          before: "Rather than treating only one symptom, the doctor took a ",
          after: " view of my lifestyle.",
          explanation: "'A holistic view' là góc nhìn toàn diện mọi khía cạnh."
        },
        {
          id: "d5cl9",
          answer: "sustainable",
          context: "Thể dục thể thao",
          before: "Running twenty minutes three times a week is far more ",
          after: " than exhausting yourself once a month.",
          explanation: "'Sustainable' nghĩa là có thể duy trì đều đặn lâu dài."
        },
        {
          id: "d5cl10",
          answer: "unwind",
          context: "Thói quen buổi tối",
          before: "How do you usually ",
          after: " after an intense week at the office?",
          explanation: "'Unwind' là động từ tự nhiên cho việc xả hơi, thư giãn."
        }
      ],
      scramble: [
        {
          id: "d5sc1",
          sentence: "Working from home makes it harder to strike a healthy balance.",
          chunks: ["Working from home", "makes it harder", "to strike", "a healthy", "balance."],
          meaning: "Làm việc tại nhà khiến việc giữ sự cân bằng lành mạnh trở nên khó hơn.",
          context: "Bàn về cân bằng công việc - cuộc sống"
        },
        {
          id: "d5sc2",
          sentence: "Years of poor sleep eventually took a heavy toll on his focus.",
          chunks: ["Years of", "poor sleep", "eventually took", "a heavy toll", "on his focus."],
          meaning: "Nhiều năm ngủ kém cuối cùng đã ảnh hưởng nặng nề đến sự tập trung của anh ấy.",
          context: "Cảnh báo về giấc ngủ"
        },
        {
          id: "d5sc3",
          sentence: "Small daily habits pay off enormously in the long run.",
          chunks: ["Small daily habits", "pay off", "enormously", "in the", "long run."],
          meaning: "Những thói quen nhỏ hàng ngày sẽ mang lại thành quả to lớn về lâu dài.",
          context: "Động lực tự học mỗi ngày"
        },
        {
          id: "d5sc4",
          sentence: "Whenever I feel stuck, a brisk walk helps me clear my head.",
          chunks: ["Whenever I", "feel stuck,", "a brisk walk", "helps me", "clear my head."],
          meaning: "Mỗi khi cảm thấy bế tắc, một chuyến đi bộ nhanh giúp tôi thông suốt đầu óc.",
          context: "Mẹo giải tỏa căng thẳng"
        },
        {
          id: "d5sc5",
          sentence: "I'm feeling a bit under the weather so I'll rest early tonight.",
          chunks: ["I'm feeling", "a bit", "under the weather", "so I'll rest", "early tonight."],
          meaning: "Tôi thấy hơi mệt trong người nên tối nay tôi sẽ nghỉ sớm.",
          context: "Giao tiếp hàng ngày"
        }
      ],
      spotMistake: [
        {
          id: "d5m1",
          category: "Cấu trúc Used to vs Be used to",
          segments: ["After", "a", "month", "of", "practice,", "I", "am", "used", "to", "wake up", "at", "6 a.m."],
          errorIndex: 9,
          wrongText: "wake up",
          options: ["waking up", "woke up", "have woken up", "be waking up"],
          correctOption: "waking up",
          correctedSentence: "After a month of practice, I am used to waking up at 6 a.m.",
          explanation: "'Be used to + V-ing' nghĩa là đã quen với việc gì (khác với 'used to + V' là đã từng làm trong quá khứ)."
        },
        {
          id: "d5m2",
          category: "Giới từ đi với Detrimental",
          segments: ["Skipping", "breakfast", "every", "day", "can", "be", "detrimental", "for", "your", "energy."],
          errorIndex: 7,
          wrongText: "for",
          options: ["to", "with", "at", "on"],
          correctOption: "to",
          correctedSentence: "Skipping breakfast every day can be detrimental to your energy.",
          explanation: "Tính từ 'detrimental' (và 'harmful') luôn đi với giới từ 'TO' ('detrimental to something')."
        },
        {
          id: "d5m3",
          category: "Tính từ đuôi -ed và -ing",
          segments: ["After", "ten", "hours", "of", "meetings,", "everyone", "in", "the", "room", "felt", "exhausting."],
          errorIndex: 10,
          wrongText: "exhausting",
          options: ["exhausted", "exhaust", "exhaustion", "exhaustively"],
          correctOption: "exhausted",
          correctedSentence: "After ten hours of meetings, everyone in the room felt exhausted.",
          explanation: "Diễn tả cảm giác của con người phải dùng tính từ đuôi '-ed' ('exhausted'); đuôi '-ing' ('exhausting') dùng để mô tả tính chất sự vật/công việc gây mệt mỏi."
        },
        {
          id: "d5m4",
          category: "Cấu trúc Recommend",
          segments: ["My", "doctor", "recommended", "me to cut back", "on", "processed", "food."],
          errorIndex: 3,
          wrongText: "me to cut back",
          options: ["that I cut back", "me cutting back", "to me cutting back", "for me cut back"],
          correctOption: "that I cut back",
          correctedSentence: "My doctor recommended that I cut back on processed food.",
          explanation: "Tương tự 'suggest', tránh dùng 'recommend somebody to do something'. Dùng 'recommend + V-ing' hoặc 'recommend (that) + S + V'."
        },
        {
          id: "d5m5",
          category: "Phân biệt Affect / Effect",
          segments: ["Poor", "posture", "can", "negatively", "effect", "your", "breathing", "and", "mood."],
          errorIndex: 4,
          wrongText: "effect",
          options: ["affect", "affection", "effective", "effecting"],
          correctOption: "affect",
          correctedSentence: "Poor posture can negatively affect your breathing and mood.",
          explanation: "Ở vị trí động từ mang nghĩa 'tác động đến', phải dùng 'affect' (còn 'effect' chủ yếu là danh từ: tác động/hiệu ứng)."
        }
      ]
    },

    // =========================================================================
    // DAY 6: CAREER & ECONOMICS
    // =========================================================================
    {
      day: 6,
      themeVi: "Sự nghiệp, Tài chính & Kinh tế",
      themeEn: "Career & Economics",
      quote: {
        en: "An investment in knowledge pays the best interest.",
        author: "Benjamin Franklin",
        vi: "Đầu tư vào tri thức luôn mang lại mức lãi suất cao nhất."
      },
      vocab: [
        {
          id: "d6v1",
          word: "lucrative",
          ipa: "/ˈluː.krə.tɪv/",
          pos: "adj",
          level: "C1",
          meaning: "sinh lời cao, hái ra tiền",
          nuance: "Nâng cấp từ 'makes a lot of money', đi với 'career', 'deal', 'market'.",
          example: "Specializing in cybersecurity has become an increasingly lucrative career path.",
          exampleVi: "Chuyên sâu về an ninh mạng đã trở thành một con đường sự nghiệp ngày càng mang lại thu nhập cao."
        },
        {
          id: "d6v2",
          word: "leverage",
          ipa: "/ˈlev.ər.ɪdʒ/",
          pos: "verb / noun",
          level: "C1",
          meaning: "tận dụng tối đa làm đòn bẩy; lợi thế đàm phán",
          nuance: "Cực kỳ thông dụng trong kinh doanh: 'leverage your network / skills'.",
          example: "She leveraged her bilingual fluency to land a regional leadership role.",
          exampleVi: "Cô ấy tận dụng lợi thế thành thạo song ngữ để giành vị trí lãnh đạo khu vực."
        },
        {
          id: "d6v3",
          word: "volatile",
          ipa: "/ˈvɒl.ə.taɪl/",
          pos: "adj",
          level: "C1",
          meaning: "biến động thất thường, khó lường",
          nuance: "Hay dùng cho thị trường tài chính, giá cả, hoặc cảm xúc dễ thay đổi.",
          example: "Financial advisors warn against putting emergency savings into volatile assets.",
          exampleVi: "Cố vấn tài chính cảnh báo không nên bỏ quỹ dự phòng vào các tài sản biến động mạnh."
        },
        {
          id: "d6v4",
          word: "frugal",
          ipa: "/ˈfruː.ɡəl/",
          pos: "adj",
          level: "C1",
          meaning: "tiết kiệm khôn ngoan, chi tiêu chừng mực",
          nuance: "Mang nghĩa tích cực (khác với 'stingy / cheap' là keo kiệt).",
          example: "Living a frugal lifestyle in his twenties allowed him to start his own studio debt-free.",
          exampleVi: "Sống tiết kiệm có kế hoạch ở tuổi đôi mươi giúp anh mở studio riêng mà không mắc nợ."
        },
        {
          id: "d6v5",
          word: "stagnant",
          ipa: "/ˈstæɡ.nənt/",
          pos: "adj",
          level: "C1",
          meaning: "trì trệ, dậm chân tại chỗ",
          nuance: "Dùng cho nền kinh tế, mức lương hoặc sự nghiệp không tăng trưởng.",
          example: "He decided to switch industries after feeling his personal growth had become stagnant.",
          exampleVi: "Anh ấy quyết định chuyển ngành sau khi cảm thấy sự phát triển của bản thân bị dậm chân tại chỗ."
        },
        {
          id: "d6v6",
          word: "incentive",
          ipa: "/ɪnˈsen.tɪv/",
          pos: "noun",
          level: "C1",
          meaning: "động lực khuyến khích, ưu đãi",
          nuance: "Có thể là ưu đãi tài chính ('financial incentive') hoặc động lực tinh thần.",
          example: "Flexible hours proved to be a stronger incentive for talent retention than free snacks.",
          exampleVi: "Giờ làm linh hoạt chứng tỏ là động lực giữ chân nhân tài mạnh hơn nhiều so với đồ ăn miễn phí."
        },
        {
          id: "d6v7",
          word: "allocate",
          ipa: "/ˈæl.ə.keɪt/",
          pos: "verb",
          level: "C1",
          meaning: "phân bổ (ngân sách, nguồn lực, thời gian)",
          nuance: "Trang trọng hơn 'give / share out', hay đi với 'resources', 'funds', 'budget'.",
          example: "The firm chose to allocate twenty percent of its budget to employee upskilling.",
          exampleVi: "Công ty chọn phân bổ hai mươi phần trăm ngân sách cho việc nâng cao kỹ năng nhân viên."
        },
        {
          id: "d6v8",
          word: "mentor",
          ipa: "/ˈmen.tɔːr/",
          pos: "noun / verb",
          level: "B2",
          meaning: "người cố vấn dẫn dắt; hướng dẫn nghề nghiệp",
          nuance: "Người giàu kinh nghiệm chia sẻ định hướng lâu dài cho người đi sau.",
          example: "Finding a supportive mentor early in your career can accelerate your progress by years.",
          exampleVi: "Tìm được một người cố vấn tận tâm từ đầu sự nghiệp có thể giúp bạn tiến nhanh hơn nhiều năm."
        },
        {
          id: "d6v9",
          word: "diversify",
          ipa: "/daɪˈvɜː.sɪ.faɪ/",
          pos: "verb",
          level: "C1",
          meaning: "đa dạng hóa (nguồn thu, danh mục đầu tư, kỹ năng)",
          nuance: "Giảm thiểu rủi ro bằng cách không phụ thuộc vào một nguồn duy nhất.",
          example: "Smart investors diversify their portfolios rather than betting on a single stock.",
          exampleVi: "Nhà đầu tư thông minh đa dạng hóa danh mục thay vì đặt cược vào một cổ phiếu duy nhất."
        },
        {
          id: "d6v10",
          word: "prospect",
          ipa: "/ˈprɒs.pekt/",
          pos: "noun",
          level: "C1",
          meaning: "triển vọng, cơ hội phát triển trong tương lai",
          nuance: "Thường dùng số nhiều 'career prospects / job prospects'.",
          example: "Mastering fluent English dramatically broadens your international career prospects.",
          exampleVi: "Làm chủ tiếng Anh lưu loát mở rộng đáng kể triển vọng nghề nghiệp quốc tế của bạn."
        }
      ],
      expressions: [
        {
          id: "d6e1",
          phrase: "make ends meet",
          type: "Idiom",
          meaning: "xoay xở đủ trang trải chi phí sinh hoạt",
          context: "Dùng khi nói về áp lực tài chính hoặc lạm phát tăng cao.",
          example: "With rising rent prices, many young graduates struggle to make ends meet.",
          exampleVi: "Với giá thuê nhà tăng cao, nhiều sinh viên mới ra trường chật vật xoay xở chi phí sống."
        },
        {
          id: "d6e2",
          phrase: "climb the corporate ladder",
          type: "Idiom",
          meaning: "thăng tiến trên nấc thang sự nghiệp",
          context: "Dùng khi bàn về mục tiêu thăng chức trong doanh nghiệp.",
          example: "Not everyone wants to climb the corporate ladder; some prefer deep specialist roles.",
          exampleVi: "Không phải ai cũng muốn leo lên nấc thang quản lý; nhiều người thích vai trò chuyên gia sâu."
        },
        {
          id: "d6e3",
          phrase: "break even",
          type: "Expression",
          meaning: "hòa vốn (doanh thu bằng chi phí)",
          context: "Thuật ngữ kinh doanh thiết yếu, rất tự nhiên trong hội thoại.",
          example: "The coffee shop expects to break even within its first eighteen months.",
          exampleVi: "Quán cà phê kỳ vọng sẽ hòa vốn trong vòng mười tám tháng đầu tiên."
        },
        {
          id: "d6e4",
          phrase: "get your foot in the door",
          type: "Idiom",
          meaning: "đặt được bước chân đầu tiên vào một ngành/công ty",
          context: "Khuyên người mới bắt đầu nắm lấy cơ hội nhập môn để phát triển dần.",
          example: "Taking an internship was how she got her foot in the door at a top consultancy.",
          exampleVi: "Nhận vị trí thực tập là cách cô ấy đặt bước chân đầu tiên vào một hãng tư vấn hàng đầu."
        },
        {
          id: "d6e5",
          phrase: "pay off",
          type: "Phrasal Verb",
          meaning: "mang lại kết quả xứng đáng, đền đáp công sức",
          context: "Dùng cho cả nỗ lực học tập, đầu tư dài hạn lẫn trả hết nợ.",
          example: "All those evenings spent practicing speaking really paid off during the interview.",
          exampleVi: "Tất cả những buổi tối luyện nói thực sự đã được đền đáp xứng đáng trong buổi phỏng vấn."
        },
        {
          id: "d6e6",
          phrase: "think twice about something",
          type: "Expression",
          meaning: "suy nghĩ lại thật kỹ trước khi làm",
          context: "Dùng khi đưa lời khuyên thận trọng về tài chính hoặc chuyển việc.",
          example: "I'd think twice before taking out a high-interest loan for a luxury car.",
          exampleVi: "Tôi sẽ suy nghĩ thật kỹ trước khi vay lãi suất cao để mua xe sang."
        },
        {
          id: "d6e7",
          phrase: "live within your means",
          type: "Expression",
          meaning: "chi tiêu trong khả năng thu nhập của mình",
          context: "Nguyên tắc vàng trong quản lý tài chính cá nhân.",
          example: "Learning to live within your means brings far more peace of mind than impulse buying.",
          exampleVi: "Học cách chi tiêu trong khả năng mang lại sự bình an hơn nhiều so với mua sắm bốc đồng."
        },
        {
          id: "d6e8",
          phrase: "put all your eggs in one basket",
          type: "Idiom",
          meaning: "bỏ hết trứng vào một giỏ (rủi ro cao vì phụ thuộc một chỗ)",
          context: "Dùng cho đầu tư, sự nghiệp hoặc nguồn khách hàng.",
          example: "Freelancers should avoid putting all their eggs in one basket with a single client.",
          exampleVi: "Người làm tự do nên tránh bỏ hết trứng vào một giỏ khi chỉ phụ thuộc một khách hàng duy nhất."
        },
        {
          id: "d6e9",
          phrase: "stand out from the crowd",
          type: "Expression",
          meaning: "nổi bật hẳn lên giữa đám đông",
          context: "Rất hay dùng trong phỏng vấn, xây dựng thương hiệu cá nhân.",
          example: "Building a portfolio of real projects helps applicants stand out from the crowd.",
          exampleVi: "Xây dựng hồ sơ các dự án thực tế giúp ứng viên nổi bật hẳn giữa hàng loạt hồ sơ khác."
        },
        {
          id: "d6e10",
          phrase: "weather the storm",
          type: "Idiom",
          meaning: "vượt qua giai đoạn khủng hoảng, sóng gió",
          context: "Dùng cho doanh nghiệp hoặc cá nhân đứng vững trước suy thoái.",
          example: "Companies with healthy cash reserves are far better equipped to weather the storm.",
          exampleVi: "Những công ty có dự trữ tiền mặt tốt sẽ có đủ sức vượt qua giai đoạn sóng gió hơn nhiều."
        }
      ],
      speakingReflex: [
        {
          id: "d6s1",
          level: 1,
          levelLabel: "Ngắn",
          vi: "Mọi công sức luyện tập của bạn cuối cùng sẽ được đền đáp xứng đáng.",
          en: "All your hard practice will eventually pay off.",
          altEn: "All the effort you put into practicing will pay off in the end.",
          keywords: ["hard practice", "pay off"],
          note: "'Pay off' gọn gàng và tự nhiên hơn nhiều so với 'give you good results'."
        },
        {
          id: "d6s2",
          level: 1,
          levelLabel: "Ngắn",
          vi: "Đừng bao giờ bỏ hết trứng vào một giỏ khi đầu tư.",
          en: "Never put all your eggs in one basket when investing.",
          altEn: "You should never put all your eggs in one basket when you invest.",
          keywords: ["put all your eggs in one basket", "investing"],
          note: "Thành ngữ kinh điển về quản trị rủi ro."
        },
        {
          id: "d6s3",
          level: 2,
          levelLabel: "Trung bình",
          vi: "Học cách chi tiêu trong khả năng giúp bạn chủ động hơn khi thị trường biến động.",
          en: "Learning to live within your means keeps you secure when the market gets volatile.",
          altEn: "Living within your means helps you stay prepared during volatile markets.",
          keywords: ["live within your means", "volatile"],
          note: "Kết hợp cụm tài chính 'live within your means' với tính từ C1 'volatile'."
        },
        {
          id: "d6s4",
          level: 2,
          levelLabel: "Trung bình",
          vi: "Cô ấy đã tận dụng lợi thế tiếng Anh lưu loát để nổi bật giữa hàng trăm ứng viên.",
          en: "She leveraged her fluent English to stand out from the crowd of applicants.",
          altEn: "She leveraged her strong English skills to stand out from the crowd.",
          keywords: ["leveraged", "stand out from the crowd"],
          note: "Động từ 'leverage' chuyên nghiệp hơn hẳn 'used' trong ngữ cảnh sự nghiệp."
        },
        {
          id: "d6s5",
          level: 3,
          levelLabel: "Dài",
          vi: "Khi cảm thấy sự nghiệp bị trì trệ, việc tìm một người cố vấn và đa dạng hóa kỹ năng có thể mở rộng đáng kể triển vọng tương lai của bạn.",
          en: "When your career starts to feel stagnant, finding a mentor and diversifying your skills can dramatically broaden your future prospects.",
          altEn: "If you feel stagnant at work, seeking a mentor and diversifying your skillset will widen your career prospects.",
          keywords: ["stagnant", "diversifying your skills", "broaden your prospects"],
          note: "Collocation 'broaden your prospects' (mở rộng triển vọng) cực chuẩn C1."
        },
        {
          id: "d6s6",
          level: 3,
          levelLabel: "Dài",
          vi: "Thay vì chỉ cắt giảm chi phí, các công ty thông minh phân bổ nguồn lực vào đào tạo nhân sự để vượt qua sóng gió kinh tế.",
          en: "Rather than merely cutting costs, smart companies allocate resources to staff training so they can weather the economic storm.",
          altEn: "Instead of just slashing budgets, wise firms allocate funds to upskilling employees to weather the storm.",
          keywords: ["Rather than", "allocate resources", "weather the storm"],
          note: "Cấu trúc 'Rather than merely + V-ing' tạo sắc thái lập luận cực kỳ sắc sảo."
        }
      ],
      upgrader: [
        {
          id: "d6u1",
          sentenceBefore: "Consulting has become a very ",
          weakPhrase: "high-earning and profitable",
          sentenceAfter: " industry for experienced specialists.",
          options: ["lucrative", "talkative", "decorative", "primitive"],
          correctIndex: 0,
          c1Phrase: "lucrative",
          upgradedSentence: "Consulting has become a very lucrative industry for experienced specialists.",
          explanation: "'Lucrative' là tính từ C1 chuẩn xác cho ngành nghề/thương vụ mang lại lợi nhuận cao."
        },
        {
          id: "d6u2",
          sentenceBefore: "You should ",
          weakPhrase: "use to your advantage",
          sentenceAfter: " your professional network when looking for a new role.",
          options: ["average", "leverage", "coverage", "beverage"],
          correctIndex: 1,
          c1Phrase: "leverage",
          upgradedSentence: "You should leverage your professional network when looking for a new role.",
          explanation: "'Leverage' (động từ) nghĩa là tận dụng tối đa nguồn lực sẵn có làm đòn bẩy."
        },
        {
          id: "d6u3",
          sentenceBefore: "Cryptocurrency prices remain notoriously ",
          weakPhrase: "unstable and changing fast",
          sentenceAfter: ".",
          options: ["versatile", "volatile", "fertile", "fragile"],
          correctIndex: 1,
          c1Phrase: "volatile",
          upgradedSentence: "Cryptocurrency prices remain notoriously volatile.",
          explanation: "'Volatile' là từ chuyên ngành kinh tế chỉ sự biến động thất thường."
        },
        {
          id: "d6u4",
          sentenceBefore: "The charity decided to ",
          weakPhrase: "divide and give",
          sentenceAfter: " half of its funds to rural schools.",
          options: ["advocate", "allocate", "locate", "relocate"],
          correctIndex: 1,
          c1Phrase: "allocate",
          upgradedSentence: "The charity decided to allocate half of its funds to rural schools.",
          explanation: "'Allocate funds/resources to something' là phân bổ nguồn lực một cách có kế hoạch."
        },
        {
          id: "d6u5",
          sentenceBefore: "Wages have remained ",
          weakPhrase: "not growing at all",
          sentenceAfter: " despite rising living costs.",
          options: ["vibrant", "stagnant", "abundant", "dominant"],
          correctIndex: 1,
          c1Phrase: "stagnant",
          upgradedSentence: "Wages have remained stagnant despite rising living costs.",
          explanation: "'Stagnant wages / economy' nghĩa là lương/kinh tế dậm chân tại chỗ, không tăng trưởng."
        }
      ],
      collocations: [
        { id: "d6c1", left: "allocate", right: "scarce resources", full: "allocate scarce resources", meaning: "phân bổ nguồn lực khan hiếm", example: "Leaders must allocate scarce resources wisely." },
        { id: "d6c2", left: "broaden", right: "career prospects", full: "broaden career prospects", meaning: "mở rộng triển vọng nghề nghiệp", example: "Learning data skills will broaden career prospects." },
        { id: "d6c3", left: "make", right: "ends meet", full: "make ends meet", meaning: "xoay xở đủ trang trải cuộc sống", example: "Inflation made it harder for families to make ends meet." },
        { id: "d6c4", left: "diversify", right: "income streams", full: "diversify income streams", meaning: "đa dạng hóa nguồn thu nhập", example: "Many creators diversify income streams through courses and consulting." },
        { id: "d6c5", left: "offer", right: "financial incentives", full: "offer financial incentives", meaning: "đưa ra ưu đãi tài chính", example: "The city offered financial incentives for green businesses." },
        { id: "d6c6", left: "weather", right: "an economic storm", full: "weather an economic storm", meaning: "vượt qua sóng gió kinh tế", example: "Prudent savings help businesses weather an economic storm." }
      ],
      cloze: [
        {
          id: "d6cl1",
          answer: "lucrative",
          context: "Thương vụ kinh doanh",
          before: "The startup signed a ",
          after: " partnership with two major airlines.",
          explanation: "'A lucrative partnership' là hợp tác sinh lời cao."
        },
        {
          id: "d6cl2",
          answer: "leverage",
          context: "Phát triển sự nghiệp",
          before: "Think about how you can ",
          after: " your past achievements to negotiate a better salary.",
          explanation: "'Leverage achievements' nghĩa là tận dụng thành tích làm lợi thế đàm phán."
        },
        {
          id: "d6cl3",
          answer: "volatile",
          context: "Tin tức tài chính",
          before: "Global energy markets have grown increasingly ",
          after: " over the past two years.",
          explanation: "'Volatile markets' là thị trường biến động khó lường."
        },
        {
          id: "d6cl4",
          answer: "frugal",
          context: "Tài chính cá nhân",
          before: "Being ",
          after: " doesn't mean depriving yourself—it means spending intentionally on what matters.",
          explanation: "'Frugal' mang nghĩa tiết kiệm thông minh, có chủ đích."
        },
        {
          id: "d6cl5",
          answer: "stagnant",
          context: "Phân tích kinh tế",
          before: "Without fresh innovation, sales remained ",
          after: " for three consecutive quarters.",
          explanation: "'Remain stagnant' nghĩa là dậm chân tại chỗ, không tăng trưởng."
        },
        {
          id: "d6cl6",
          answer: "incentive",
          context: "Chính sách công ty",
          before: "Offering annual learning stipends gives staff a real ",
          after: " to keep growing.",
          explanation: "'Give someone an incentive to do something' là tạo động lực khuyến khích."
        },
        {
          id: "d6cl7",
          answer: "allocate",
          context: "Lập kế hoạch năm",
          before: "How much time should we ",
          after: " to customer research before building the prototype?",
          explanation: "'Allocate time to something' là phân bổ thời gian cho việc gì."
        },
        {
          id: "d6cl8",
          answer: "mentor",
          context: "Lời khuyên nghề nghiệp",
          before: "Having an experienced ",
          after: " helped me navigate my first management role with confidence.",
          explanation: "'Mentor' là người cố vấn giàu kinh nghiệm."
        },
        {
          id: "d6cl9",
          answer: "diversify",
          context: "Quản trị rủi ro",
          before: "To reduce dependence on tourism, the island is working to ",
          after: " its local economy.",
          explanation: "'Diversify the economy' là đa dạng hóa nền kinh tế."
        },
        {
          id: "d6cl10",
          answer: "prospect",
          context: "Cơ hội mới",
          before: "The ",
          after: " of leading an international team excited her more than the salary bump.",
          explanation: "'The prospect of + V-ing' nghĩa là viễn cảnh/triển vọng làm việc gì."
        }
      ],
      scramble: [
        {
          id: "d6sc1",
          sentence: "All those hours of daily practice really paid off in the interview.",
          chunks: ["All those hours", "of daily practice", "really paid off", "in the", "interview."],
          meaning: "Tất cả những giờ luyện tập mỗi ngày thực sự đã được đền đáp trong buổi phỏng vấn.",
          context: "Chia sẻ thành quả học tập"
        },
        {
          id: "d6sc2",
          sentence: "Learning to live within your means brings lasting peace of mind.",
          chunks: ["Learning to live", "within your means", "brings lasting", "peace of", "mind."],
          meaning: "Học cách sống trong khả năng tài chính mang lại sự bình an bền lâu.",
          context: "Triết lý tài chính cá nhân"
        },
        {
          id: "d6sc3",
          sentence: "Building real projects helps applicants stand out from the crowd.",
          chunks: ["Building real projects", "helps applicants", "stand out", "from the", "crowd."],
          meaning: "Làm các dự án thực tế giúp ứng viên nổi bật hẳn giữa đám đông.",
          context: "Mẹo xin việc hiệu quả"
        },
        {
          id: "d6sc4",
          sentence: "That summer internship helped him get his foot in the door.",
          chunks: ["That summer internship", "helped him", "get his foot", "in the", "door."],
          meaning: "Kỳ thực tập mùa hè đó đã giúp anh ấy đặt bước chân đầu tiên vào ngành.",
          context: "Kể về bước ngoặt sự nghiệp"
        },
        {
          id: "d6sc5",
          sentence: "Firms with healthy reserves are better equipped to weather the storm.",
          chunks: ["Firms with", "healthy reserves", "are better equipped", "to weather", "the storm."],
          meaning: "Các doanh nghiệp có quỹ dự phòng tốt sẽ đủ sức vượt qua khủng hoảng hơn.",
          context: "Phân tích doanh nghiệp"
        }
      ],
      spotMistake: [
        {
          id: "d6m1",
          category: "Phân biệt Economic / Economical",
          segments: ["Switching", "to", "a", "hybrid", "car", "is", "much", "more", "economic", "for", "daily", "commutes."],
          errorIndex: 8,
          wrongText: "economic",
          options: ["economical", "economics", "economy", "economize"],
          correctOption: "economical",
          correctedSentence: "Switching to a hybrid car is much more economical for daily commutes.",
          explanation: "'Economical' nghĩa là tiết kiệm chi phí/nhiên liệu; còn 'economic' nghĩa là thuộc về nền kinh tế (economic growth)."
        },
        {
          id: "d6m2",
          category: "Phân biệt Rise / Raise",
          segments: ["The", "company", "plans", "to", "rise", "salaries", "by", "five", "percent", "next", "year."],
          errorIndex: 4,
          wrongText: "rise",
          options: ["raise", "arising", "rose", "risen"],
          correctOption: "raise",
          correctedSentence: "The company plans to raise salaries by five percent next year.",
          explanation: "'Raise' là ngoại động từ cần tân ngữ (raise salaries: tăng lương); 'rise' là nội động từ tự tăng (prices rise)."
        },
        {
          id: "d6m3",
          category: "Cấu trúc Worth",
          segments: ["An", "international", "certification", "is", "definitely", "worth", "to pursue", "this", "year."],
          errorIndex: 6,
          wrongText: "to pursue",
          options: ["pursuing", "for pursuing", "pursue", "pursued"],
          correctOption: "pursuing",
          correctedSentence: "An international certification is definitely worth pursuing this year.",
          explanation: "Tính từ 'worth' luôn đi với V-ing ('be worth doing something'), không dùng 'to V'."
        },
        {
          id: "d6m4",
          category: "Giới từ đi với Invest",
          segments: ["She", "decided", "to", "invest", "her", "bonus", "on", "index", "funds."],
          errorIndex: 6,
          wrongText: "on",
          options: ["in", "at", "for", "to"],
          correctOption: "in",
          correctedSentence: "She decided to invest her bonus in index funds.",
          explanation: "Động từ 'invest' luôn đi với giới từ 'IN' ('invest money/time in something')."
        },
        {
          id: "d6m5",
          category: "Cấu trúc Afford",
          segments: ["Many", "startups", "cannot", "afford", "hiring", "senior", "specialists", "early", "on."],
          errorIndex: 4,
          wrongText: "hiring",
          options: ["to hire", "hire", "for hiring", "hired"],
          correctOption: "to hire",
          correctedSentence: "Many startups cannot afford to hire senior specialists early on.",
          explanation: "'Afford' luôn đi với động từ nguyên mẫu có 'to' ('can/cannot afford to do something')."
        }
      ]
    },

    // =========================================================================
    // DAY 7: SOCIETY, CULTURE & PERSPECTIVES
    // =========================================================================
    {
      day: 7,
      themeVi: "Xã hội, Văn hóa & Góc nhìn đa chiều",
      themeEn: "Society, Culture & Perspectives",
      quote: {
        en: "We don't see things as they are; we see them as we are.",
        author: "Anaïs Nin",
        vi: "Chúng ta không nhìn sự vật đúng như bản chất của nó; ta nhìn chúng qua lăng kính của chính mình."
      },
      vocab: [
        {
          id: "d7v1",
          word: "foster",
          ipa: "/ˈfɒs.tər/",
          pos: "verb",
          level: "C1",
          meaning: "nuôi dưỡng, thúc đẩy phát triển (văn hóa, sự tin cậy, sáng tạo)",
          nuance: "Nâng cấp cực mượt cho 'encourage / build' trong văn viết & nói C1.",
          example: "Community gardens foster a genuine sense of belonging among city neighbors.",
          exampleVi: "Các khu vườn cộng đồng nuôi dưỡng cảm giác gắn kết chân thật giữa những người hàng xóm nơi đô thị."
        },
        {
          id: "d7v2",
          word: "prevalent",
          ipa: "/ˈprev.əl.ənt/",
          pos: "adj",
          level: "C1",
          meaning: "phổ biến rộng rãi, thịnh hành (ở một thời kỳ/khu vực)",
          nuance: "Trang trọng và chuẩn xác hơn 'very common'.",
          example: "Remote work has become far more prevalent than anyone predicted ten years ago.",
          exampleVi: "Làm việc từ xa đã trở nên phổ biến hơn nhiều so với dự đoán của bất kỳ ai mười năm trước."
        },
        {
          id: "d7v3",
          word: "empathy",
          ipa: "/ˈem.pə.θi/",
          pos: "noun",
          level: "B2",
          meaning: "sự thấu cảm (đặt mình vào vị trí người khác)",
          nuance: "Khác với 'sympathy' (thương cảm): 'empathy' là thực sự hiểu và cảm nhận cùng người khác.",
          example: "Reading literature from diverse cultures naturally deepens our empathy.",
          exampleVi: "Đọc văn học từ nhiều nền văn hóa khác nhau tự nhiên giúp bồi đắp sự thấu cảm của chúng ta."
        },
        {
          id: "d7v4",
          word: "polarization",
          ipa: "/ˌpəʊ.lə.raɪˈzeɪ.ʃən/",
          pos: "noun",
          level: "C1",
          meaning: "sự phân cực (chia rẽ thành hai thái cực đối lập)",
          nuance: "Từ khóa thời sự C1 khi bàn về mạng xã hội, truyền thông và xã hội hiện đại.",
          example: "Algorithms that reward outrage often fuel social polarization.",
          exampleVi: "Các thuật toán ưu tiên sự phẫn nộ thường châm ngòi cho sự phân cực xã hội."
        },
        {
          id: "d7v5",
          word: "consensus",
          ipa: "/kənˈsen.səs/",
          pos: "noun",
          level: "C1",
          meaning: "sự đồng thuận chung của số đông",
          nuance: "Chú ý chính tả: có chữ 's' chứ không phải 'c' ('con-sen-sus'). Cụm: 'reach a consensus'.",
          example: "There is a growing consensus among urban planners that walkable streets boost local business.",
          exampleVi: "Ngày càng có sự đồng thuận giữa các nhà quy hoạch đô thị rằng phố đi bộ giúp thúc đẩy kinh doanh địa phương."
        },
        {
          id: "d7v6",
          word: "stereotype",
          ipa: "/ˈster.i.ə.taɪp/",
          pos: "noun / verb",
          level: "B2",
          meaning: "định kiến, khuôn mẫu rập khuôn",
          nuance: "Cụm hay dùng: 'challenge / break a stereotype' (phá bỏ định kiến).",
          example: "Traveling solo challenged many of the cultural stereotypes I had unconsciously held.",
          exampleVi: "Du lịch một mình đã thách thức nhiều định kiến văn hóa mà tôi từng vô thức mang theo."
        },
        {
          id: "d7v7",
          word: "altruistic",
          ipa: "/ˌæl.truˈɪs.tɪk/",
          pos: "adj",
          level: "C1",
          meaning: "vị tha, hành động vì lợi ích người khác không vụ lợi",
          nuance: "Cao cấp hơn 'selfless / kind'.",
          example: "Volunteers dedicate their weekends out of purely altruistic motives.",
          exampleVi: "Các tình nguyện viên cống hiến ngày cuối tuần vì những động cơ hoàn toàn vị tha."
        },
        {
          id: "d7v8",
          word: "disparity",
          ipa: "/dɪˈspær.ə.ti/",
          pos: "noun",
          level: "C1",
          meaning: "sự chênh lệch, bất bình đẳng rõ rệt",
          nuance: "Hay đi với 'income disparity', 'regional disparity', 'widening disparity'.",
          example: "Public libraries play a vital role in reducing educational disparity.",
          exampleVi: "Thư viện công cộng đóng vai trò thiết yếu trong việc giảm chênh lệch giáo dục."
        },
        {
          id: "d7v9",
          word: "assimilate",
          ipa: "/əˈsɪm.ɪ.leɪt/",
          pos: "verb",
          level: "C1",
          meaning: "hòa nhập (văn hóa); tiếp thu trọn vẹn kiến thức",
          nuance: "Có 2 nghĩa C1 cực hữu ích: hòa nhập cộng đồng mới & hấp thụ thông tin mới.",
          example: "It takes time for newcomers to assimilate into a new culture without losing their roots.",
          exampleVi: "Người mới đến cần thời gian để hòa nhập vào nền văn hóa mới mà không đánh mất cội nguồn."
        },
        {
          id: "d7v10",
          word: "pivotal",
          ipa: "/ˈpɪv.ə.təl/",
          pos: "adj",
          level: "C1",
          meaning: "then chốt, mang tính bước ngoặt quyết định",
          nuance: "Nâng cấp đắt giá của 'very important': 'play a pivotal role in...'.",
          example: "Grassroots organizations played a pivotal role in cleaning up the city's rivers.",
          exampleVi: "Các tổ chức cộng đồng cơ sở đã đóng vai trò then chốt trong việc làm sạch các dòng sông của thành phố."
        }
      ],
      expressions: [
        {
          id: "d7e1",
          phrase: "put yourself in someone's shoes",
          type: "Idiom",
          meaning: "đặt mình vào hoàn cảnh của người khác",
          context: "Cách diễn đạt ấm áp, tự nhiên để khuyến khích sự thấu cảm.",
          example: "Before criticizing her choice, try putting yourself in her shoes for a moment.",
          exampleVi: "Trước khi chỉ trích lựa chọn của cô ấy, hãy thử đặt mình vào hoàn cảnh của cô ấy một chút."
        },
        {
          id: "d7e2",
          phrase: "broaden your horizons",
          type: "Expression",
          meaning: "mở mang tầm mắt, mở rộng vốn sống và hiểu biết",
          context: "Rất phổ biến khi nói về du lịch, đọc sách, học ngôn ngữ.",
          example: "Living abroad for a year really broadened my horizons and reshaped my priorities.",
          exampleVi: "Sống ở nước ngoài một năm thực sự đã mở mang tầm mắt và định hình lại các ưu tiên của tôi."
        },
        {
          id: "d7e3",
          phrase: "find common ground",
          type: "Expression",
          meaning: "tìm được tiếng nói chung, điểm tương đồng",
          context: "Dùng trong đàm phán, tranh luận hoặc hàn gắn bất đồng.",
          example: "Despite differing viewpoints, both generations managed to find common ground on sustainability.",
          exampleVi: "Dù quan điểm khác nhau, cả hai thế hệ vẫn tìm được tiếng nói chung về phát triển bền vững."
        },
        {
          id: "d7e4",
          phrase: "a shift in mindset",
          type: "Expression",
          meaning: "một sự chuyển dịch trong tư duy",
          context: "Cụm từ C1 cực đẹp cho chủ đề thay đổi xã hội và phát triển cá nhân.",
          example: "Tackling plastic waste requires a fundamental shift in mindset, not just new laws.",
          exampleVi: "Giải quyết rác thải nhựa đòi hỏi một sự thay đổi căn bản về tư duy, không chỉ là luật mới."
        },
        {
          id: "d7e5",
          phrase: "take something for granted",
          type: "Expression",
          meaning: "coi điều gì là hiển nhiên (mà không biết trân trọng)",
          context: "Rất giàu cảm xúc khi nói về sức khỏe, gia đình, sự bình yên hay hạ tầng công cộng.",
          example: "We often take clean running water for granted until we experience a shortage.",
          exampleVi: "Chúng ta thường coi nước sạch là điều hiển nhiên cho đến khi trải qua cảnh thiếu nước."
        },
        {
          id: "d7e6",
          phrase: "break the mold",
          type: "Idiom",
          meaning: "phá vỡ khuôn mẫu cũ, tạo nét đột phá mới",
          context: "Khen ngợi cá nhân hoặc tác phẩm dám vượt qua lối mòn truyền thống.",
          example: "The filmmaker broke the mold by telling everyday stories without relying on clichés.",
          exampleVi: "Nhà làm phim đã phá vỡ khuôn mẫu cũ bằng cách kể chuyện đời thường mà không sa vào lối mòn."
        },
        {
          id: "d7e7",
          phrase: "speak volumes about",
          type: "Idiom",
          meaning: "nói lên rất nhiều điều về (mà không cần lời giải thích)",
          context: "Cực kỳ tinh tế ở trình độ C1 để nhận xét về hành động/tính cách.",
          example: "How someone treats service staff speaks volumes about their character.",
          exampleVi: "Cách một người đối xử với nhân viên phục vụ nói lên rất nhiều điều về nhân cách của họ."
        },
        {
          id: "d7e8",
          phrase: "the tip of the iceberg",
          type: "Idiom",
          meaning: "chỉ là phần nổi của tảng băng chìm",
          context: "Dùng khi vấn đề thấy trước mắt chỉ là phần nhỏ của thực trạng lớn hơn nhiều.",
          example: "The reported cases of online scams are likely just the tip of the iceberg.",
          exampleVi: "Những vụ lừa đảo trực tuyến được báo cáo có lẽ chỉ là phần nổi của tảng băng chìm."
        },
        {
          id: "d7e9",
          phrase: "go hand in hand",
          type: "Idiom",
          meaning: "song hành cùng nhau, gắn bó chặt chẽ không tách rời",
          context: "Dùng khi hai hiện tượng luôn đi đôi với nhau.",
          example: "Economic progress and environmental responsibility must go hand in hand.",
          exampleVi: "Tiến bộ kinh tế và trách nhiệm môi trường phải luôn song hành cùng nhau."
        },
        {
          id: "d7e10",
          phrase: "step out of your comfort zone",
          type: "Expression",
          meaning: "bước ra khỏi vùng an toàn",
          context: "Cụm truyền cảm hứng cực kỳ thông dụng khi nói về trưởng thành và học hỏi.",
          example: "Speaking English with strangers forced me to step out of my comfort zone.",
          exampleVi: "Nói tiếng Anh với người lạ buộc tôi phải bước ra khỏi vùng an toàn của mình."
        }
      ],
      speakingReflex: [
        {
          id: "d7s1",
          level: 1,
          levelLabel: "Ngắn",
          vi: "Hãy thử đặt mình vào hoàn cảnh của cô ấy trước khi phán xét.",
          en: "Try putting yourself in her shoes before judging.",
          altEn: "Put yourself in her shoes before you judge her.",
          keywords: ["putting yourself in her shoes", "before judging"],
          note: "Dùng 'try + V-ing' để gợi ý thử làm một điều gì đó."
        },
        {
          id: "d7s2",
          level: 1,
          levelLabel: "Ngắn",
          vi: "Học ngoại ngữ thực sự giúp tôi mở mang tầm mắt.",
          en: "Learning a foreign language has truly broadened my horizons.",
          altEn: "Studying another language really broadened my horizons.",
          keywords: ["broadened my horizons", "foreign language"],
          note: "'Broaden one's horizons' là collocation cực chuẩn, tránh dịch từng chữ kiểu 'open my eyes' trong văn trang trọng."
        },
        {
          id: "d7s3",
          level: 2,
          levelLabel: "Trung bình",
          vi: "Cách chúng ta lắng nghe những ý kiến trái chiều nói lên rất nhiều điều về sự trưởng thành của mình.",
          en: "How we listen to opposing views speaks volumes about our maturity.",
          altEn: "The way we listen to different opinions speaks volumes about our character.",
          keywords: ["opposing views", "speaks volumes about"],
          note: "Mệnh đề danh ngữ 'How we listen...' làm chủ ngữ số ít đi với động từ 'speaks'."
        },
        {
          id: "d7s4",
          level: 2,
          levelLabel: "Trung bình",
          vi: "Giáo dục đóng vai trò then chốt trong việc thu hẹp khoảng cách chênh lệch trong xã hội.",
          en: "Education plays a pivotal role in reducing disparity across society.",
          altEn: "Education plays a pivotal role in narrowing social disparity.",
          keywords: ["plays a pivotal role", "disparity"],
          note: "Nâng cấp 'very important role' thành 'pivotal role' giúp câu nói đẳng cấp hơn hẳn."
        },
        {
          id: "d7s5",
          level: 3,
          levelLabel: "Dài",
          vi: "Trong thời đại phân cực trên mạng xã hội, chúng ta cần nuôi dưỡng sự thấu cảm và chủ động tìm tiếng nói chung thay vì giữ định kiến.",
          en: "In an era of online polarization, we need to foster empathy and actively find common ground rather than holding onto stereotypes.",
          altEn: "Amid growing social polarization, we must foster empathy and seek common ground instead of relying on stereotypes.",
          keywords: ["polarization", "foster empathy", "find common ground", "stereotypes"],
          note: "Câu phức chuẩn C1 kết nối mạch lạc giữa thực trạng và giải pháp."
        },
        {
          id: "d7s6",
          level: 3,
          levelLabel: "Dài",
          vi: "Ngày càng có sự đồng thuận rằng tiến bộ kinh tế và bảo vệ môi trường phải song hành cùng nhau, và điều đó đòi hỏi sự thay đổi căn bản về tư duy.",
          en: "There is a growing consensus that economic progress and environmental protection must go hand in hand, which requires a fundamental shift in mindset.",
          altEn: "There's a growing consensus that growth and sustainability go hand in hand and demand a deep shift in mindset.",
          keywords: ["growing consensus", "go hand in hand", "shift in mindset"],
          note: "Mệnh đề quan hệ nối tiếp ', which requires...' nâng tầm cấu trúc câu lên mức C1+."
        }
      ],
      upgrader: [
        {
          id: "d7u1",
          sentenceBefore: "Teachers play a ",
          weakPhrase: "very important",
          sentenceAfter: " role in shaping young people's curiosity.",
          options: ["pivotal", "trivial", "casual", "optional"],
          correctIndex: 0,
          c1Phrase: "pivotal",
          upgradedSentence: "Teachers play a pivotal role in shaping young people's curiosity.",
          explanation: "'Play a pivotal role' là cụm C1 kinh điển thay thế cho 'play a very important role'."
        },
        {
          id: "d7u2",
          sentenceBefore: "Open dialogue helps ",
          weakPhrase: "encourage and grow",
          sentenceAfter: " trust within multicultural teams.",
          options: ["foster", "faster", "master", "cluster"],
          correctIndex: 0,
          c1Phrase: "foster",
          upgradedSentence: "Open dialogue helps foster trust within multicultural teams.",
          explanation: "'Foster trust / creativity / innovation' mang nghĩa vun đắp, nuôi dưỡng."
        },
        {
          id: "d7u3",
          sentenceBefore: "Digital burnout has become increasingly ",
          weakPhrase: "very common",
          sentenceAfter: " among young professionals.",
          options: ["relevant", "prevalent", "reluctant", "tolerant"],
          correctIndex: 1,
          c1Phrase: "prevalent",
          upgradedSentence: "Digital burnout has become increasingly prevalent among young professionals.",
          explanation: "'Prevalent' nghĩa là phổ biến rộng rãi; đừng nhầm với 'relevant' (liên quan)."
        },
        {
          id: "d7u4",
          sentenceBefore: "The report highlights a widening income ",
          weakPhrase: "unfair difference",
          sentenceAfter: " between major hubs and small towns.",
          options: ["clarity", "charity", "disparity", "popularity"],
          correctIndex: 2,
          c1Phrase: "disparity",
          upgradedSentence: "The report highlights a widening income disparity between major hubs and small towns.",
          explanation: "'Widening disparity' là sự chênh lệch ngày càng lớn."
        },
        {
          id: "d7u5",
          sentenceBefore: "Scientists have reached a broad ",
          weakPhrase: "general agreement",
          sentenceAfter: " on the urgency of reducing emissions.",
          options: ["census", "consensus", "incentive", "suspense"],
          correctIndex: 1,
          c1Phrase: "consensus",
          upgradedSentence: "Scientists have reached a broad consensus on the urgency of reducing emissions.",
          explanation: "'Reach a consensus' nghĩa là đạt sự đồng thuận chung; đừng nhầm với 'census' (điều tra dân số)."
        }
      ],
      collocations: [
        { id: "d7c1", left: "play", right: "a pivotal role", full: "play a pivotal role", meaning: "đóng vai trò then chốt", example: "Mentors play a pivotal role in personal growth." },
        { id: "d7c2", left: "foster", right: "a sense of belonging", full: "foster a sense of belonging", meaning: "nuôi dưỡng cảm giác thuộc về", example: "Shared traditions foster a sense of belonging." },
        { id: "d7c3", left: "reach", right: "a broad consensus", full: "reach a broad consensus", meaning: "đạt sự đồng thuận rộng rãi", example: "Delegates finally reached a broad consensus." },
        { id: "d7c4", left: "broaden", right: "your horizons", full: "broaden your horizons", meaning: "mở mang tầm mắt", example: "Reading widely is an effortless way to broaden your horizons." },
        { id: "d7c5", left: "find", right: "common ground", full: "find common ground", meaning: "tìm được tiếng nói chung", example: "Good negotiators focus on finding common ground." },
        { id: "d7c6", left: "speak", right: "volumes about", full: "speak volumes about", meaning: "nói lên rất nhiều điều về", example: "Consistency speaks volumes about your commitment." }
      ],
      cloze: [
        {
          id: "d7cl1",
          answer: "foster",
          context: "Xây dựng văn hóa",
          before: "Great leaders ",
          after: " an environment where curiosity is rewarded rather than punished.",
          explanation: "'Foster an environment' nghĩa là kiến tạo, nuôi dưỡng một môi trường tích cực."
        },
        {
          id: "d7cl2",
          answer: "prevalent",
          context: "Nghiên cứu xã hội",
          before: "Flexible hybrid schedules are now far more ",
          after: " across creative industries.",
          explanation: "'Prevalent' là phổ biến rộng rãi."
        },
        {
          id: "d7cl3",
          answer: "empathy",
          context: "Kỹ năng sống",
          before: "True ",
          after: " begins when we listen to understand instead of listening to reply.",
          explanation: "'Empathy' là sự thấu cảm sâu sắc."
        },
        {
          id: "d7cl4",
          answer: "polarization",
          context: "Truyền thông hiện đại",
          before: "Echo chambers online have accelerated political ",
          after: " in many countries.",
          explanation: "'Polarization' là sự phân cực, chia rẽ quan điểm."
        },
        {
          id: "d7cl5",
          answer: "consensus",
          context: "Hội nghị quốc tế",
          before: "After three days of talks, leaders struggled to reach a ",
          after: " on the final wording.",
          explanation: "'Reach a consensus' là đạt được sự đồng thuận."
        },
        {
          id: "d7cl6",
          answer: "stereotype",
          context: "Văn hóa đa dạng",
          before: "Her documentary challenges the outdated ",
          after: " that older adults cannot master modern technology.",
          explanation: "'Challenge a stereotype' nghĩa là phá bỏ định kiến."
        },
        {
          id: "d7cl7",
          answer: "altruistic",
          context: "Hoạt động thiện nguyện",
          before: "Even small ",
          after: " acts—like mentoring a student for free—ripple outward in unexpected ways.",
          explanation: "'Altruistic acts' là những hành động vị tha, vì người khác."
        },
        {
          id: "d7cl8",
          answer: "disparity",
          context: "Chính sách công",
          before: "High-speed internet access can help close the ",
          after: " between urban and remote classrooms.",
          explanation: "'Close the disparity' nghĩa là thu hẹp khoảng cách chênh lệch."
        },
        {
          id: "d7cl9",
          answer: "assimilate",
          context: "Hội nhập văn hóa",
          before: "Language classes make it much easier for immigrants to ",
          after: " into local community life.",
          explanation: "'Assimilate into' nghĩa là hòa nhập vào một cộng đồng/văn hóa."
        },
        {
          id: "d7cl10",
          answer: "pivotal",
          context: "Bước ngoặt lịch sử",
          before: "Public transport played a ",
          after: " role in transforming how the city grows.",
          explanation: "'Play a pivotal role' là đóng vai trò then chốt, quyết định."
        }
      ],
      scramble: [
        {
          id: "d7sc1",
          sentence: "How someone treats strangers speaks volumes about their character.",
          chunks: ["How someone", "treats strangers", "speaks volumes", "about their", "character."],
          meaning: "Cách một người đối xử với người lạ nói lên rất nhiều điều về nhân cách của họ.",
          context: "Nhận xét sâu sắc về con người"
        },
        {
          id: "d7sc2",
          sentence: "We often take quiet mornings for granted until life gets hectic.",
          chunks: ["We often take", "quiet mornings", "for granted", "until life", "gets hectic."],
          meaning: "Ta thường coi những buổi sáng yên bình là hiển nhiên cho đến khi cuộc sống trở nên quay cuồng.",
          context: "Suy ngẫm về cuộc sống"
        },
        {
          id: "d7sc3",
          sentence: "Economic growth and environmental care must go hand in hand.",
          chunks: ["Economic growth", "and environmental care", "must go", "hand in", "hand."],
          meaning: "Tăng trưởng kinh tế và bảo vệ môi trường phải luôn song hành cùng nhau.",
          context: "Lập luận xã hội chuẩn C1"
        },
        {
          id: "d7sc4",
          sentence: "Solving this issue requires a fundamental shift in mindset.",
          chunks: ["Solving this issue", "requires a", "fundamental shift", "in", "mindset."],
          meaning: "Giải quyết vấn đề này đòi hỏi một sự thay đổi căn bản về tư duy.",
          context: "Thảo luận giải pháp xã hội"
        },
        {
          id: "d7sc5",
          sentence: "Despite differing views, both sides managed to find common ground.",
          chunks: ["Despite differing views,", "both sides", "managed to", "find common", "ground."],
          meaning: "Bất chấp quan điểm khác biệt, cả hai bên vẫn tìm được tiếng nói chung.",
          context: "Đối thoại xây dựng"
        }
      ],
      spotMistake: [
        {
          id: "d7m1",
          category: "Mạo từ với từ trừu tượng",
          segments: ["The empathy", "is", "an", "essential", "quality", "for", "modern", "leaders."],
          errorIndex: 0,
          wrongText: "The empathy",
          options: ["Empathy", "An empathy", "A empathy", "Some empathies"],
          correctOption: "Empathy",
          correctedSentence: "Empathy is an essential quality for modern leaders.",
          explanation: "Danh từ trừu tượng nói chung (empathy, society, education, freedom) KHÔNG dùng mạo từ 'The' đứng trước."
        },
        {
          id: "d7m2",
          category: "Cấu trúc One of the + N số nhiều",
          segments: ["Cultural", "exchange", "is", "one", "of", "the", "most", "effective", "way", "to", "break", "stereotypes."],
          errorIndex: 8,
          wrongText: "way",
          options: ["ways", "a way", "waying", "the ways"],
          correctOption: "ways",
          correctedSentence: "Cultural exchange is one of the most effective ways to break stereotypes.",
          explanation: "Sau 'one of the + so sánh nhất' danh từ BẮT BUỘC ở dạng số nhiều ('ways')."
        },
        {
          id: "d7m3",
          category: "Phân biệt Less / Fewer",
          segments: ["There", "are", "less", "public", "libraries", "in", "this", "district", "than", "ten", "years", "ago."],
          errorIndex: 2,
          wrongText: "less",
          options: ["fewer", "little", "lesser", "few"],
          correctOption: "fewer",
          correctedSentence: "There are fewer public libraries in this district than ten years ago.",
          explanation: "Dùng 'fewer' cho danh từ đếm được số nhiều ('libraries'), còn 'less' chỉ dùng cho danh từ không đếm được ('less time/water')."
        },
        {
          id: "d7m4",
          category: "Cấu trúc Neither ... nor",
          segments: ["Neither", "the", "mayor", "nor", "the", "council", "members", "was", "aware", "of", "the", "disparity."],
          errorIndex: 7,
          wrongText: "was",
          options: ["were", "is", "has been", "be"],
          correctOption: "were",
          correctedSentence: "Neither the mayor nor the council members were aware of the disparity.",
          explanation: "Với 'Neither A nor B', động từ chia theo chủ ngữ gần nó nhất (B = 'the council members' là số nhiều → dùng 'were')."
        },
        {
          id: "d7m5",
          category: "Cấu trúc Make + O + V",
          segments: ["Living", "abroad", "made", "me", "to appreciate", "my", "own", "culture", "much", "more."],
          errorIndex: 4,
          wrongText: "to appreciate",
          options: ["appreciate", "appreciating", "appreciated", "for appreciating"],
          correctOption: "appreciate",
          correctedSentence: "Living abroad made me appreciate my own culture much more.",
          explanation: "Ở thể chủ động, cấu trúc là 'make somebody DO something' (động từ nguyên mẫu KHÔNG 'to')."
        }
      ]
    }
  ]
};

/**
 * Hydrate compact day packs (Days 8–30) into the exact same rich schema as Days 1–7.
 */
(function () {
  function registerCompactDays(compactDays) {
    for (const d of compactDays) {
      const p = `d${d.day}`;
      const vocab = d.vocab.map((v, i) => ({
        id: `${p}v${i + 1}`,
        word: v[0],
        ipa: v[1],
        pos: v[2],
        level: v[3],
        meaning: v[4],
        nuance: v[5],
        example: v[6],
        exampleVi: v[7]
      }));

      const expressions = d.expressions.map((e, i) => ({
        id: `${p}e${i + 1}`,
        phrase: e[0],
        type: e[1],
        meaning: e[2],
        context: e[3],
        example: e[4],
        exampleVi: e[5]
      }));

      const speakingReflex = d.speaking.map((s, i) => ({
        id: `${p}s${i + 1}`,
        level: s[0],
        levelLabel: s[0] === 1 ? "Ngắn" : s[0] === 2 ? "Trung bình" : "Dài",
        vi: s[1],
        en: s[2],
        altEn: s[3],
        keywords: s[4],
        note: s[5]
      }));

      const upgrader = d.upgrader.map((u, i) => ({
        id: `${p}u${i + 1}`,
        sentenceBefore: u[0],
        weakPhrase: u[1],
        sentenceAfter: u[2],
        options: u[3],
        correctIndex: u[4],
        c1Phrase: u[3][u[4]],
        upgradedSentence: `${u[0]}${u[3][u[4]]}${u[2]}`,
        explanation: u[5]
      }));

      const collocations = d.collocations.map((c, i) => ({
        id: `${p}c${i + 1}`,
        left: c[0],
        right: c[1],
        full: `${c[0]} ${c[1]}`,
        meaning: c[2],
        example: c[3]
      }));

      const cloze = d.cloze.map((cl, i) => ({
        id: `${p}cl${i + 1}`,
        answer: cl[0],
        context: cl[1],
        before: cl[2],
        after: cl[3],
        explanation: cl[4]
      }));

      const scramble = d.scramble.map((sc, i) => ({
        id: `${p}sc${i + 1}`,
        sentence: sc[0].join(" "),
        chunks: sc[0],
        meaning: sc[1],
        context: sc[2]
      }));

      const spotMistake = d.spot.map((m, i) => ({
        id: `${p}m${i + 1}`,
        category: m[0],
        segments: m[1],
        errorIndex: m[2],
        wrongText: m[1][m[2]],
        options: m[3],
        correctOption: m[3][0],
        correctedSentence: m[4],
        explanation: m[5]
      }));

      window.ENGLISH_DATA.DAYS.push({
        day: d.day,
        themeVi: d.themeVi,
        themeEn: d.themeEn,
        quote: { en: d.quote[0], author: d.quote[1], vi: d.quote[2] },
        vocab,
        expressions,
        speakingReflex,
        upgrader,
        collocations,
        cloze,
        scramble,
        spotMistake
      });
    }
  }

  window.__REGISTER_COMPACT_DAYS__ = registerCompactDays;

  // =========================================================================
  // BATCH 1: DAYS 8 – 13
  // =========================================================================
  registerCompactDays([
    {
      day: 8,
      themeVi: "Lãnh đạo & Xây dựng đội nhóm",
      themeEn: "Leadership & Teamwork",
      quote: ["A leader is best when people barely know he exists.", "Lao Tzu", "Người lãnh đạo xuất sắc nhất là người trao quyền để tập thể tự tỏa sáng."],
      vocab: [
        ["empower", "/ɪmˈpaʊ.ər/", "verb", "C1", "trao quyền, tiếp thêm tự tin và quyền chủ động", "Trang trọng hơn 'give power to', cực phổ biến trong quản trị hiện đại.", "Good managers empower their teams to make day-to-day decisions independently.", "Quản lý giỏi trao quyền cho nhóm tự quyết các việc hằng ngày."],
        ["accountability", "/əˌkaʊn.təˈbɪl.ə.ti/", "noun", "C1", "trách nhiệm giải trình, tinh thần chịu trách nhiệm", "Cụm chuẩn C1: 'take accountability for', 'foster a culture of accountability'.", "Clear goals foster genuine accountability rather than finger-pointing.", "Mục tiêu rõ ràng nuôi dưỡng tinh thần trách nhiệm thay vì đổ lỗi."],
        ["cohesive", "/kəʊˈhiː.sɪv/", "adj", "C1", "gắn kết chặt chẽ, đồng bộ làm một khối", "Dùng cho tập thể ăn ý ('a cohesive team') hoặc bài viết mạch lạc.", "Shared challenges turned strangers into a remarkably cohesive team.", "Những thử thách chung đã biến những người xa lạ thành tập thể gắn kết."],
        ["autonomy", "/ɔːˈtɒn.ə.mi/", "noun", "C1", "quyền tự chủ, sự độc lập trong công việc", "Yếu tố hàng đầu giúp nhân sự giỏi gắn bó lâu dài.", "Experienced engineers thrive when given high autonomy over how they solve problems.", "Kỹ sư giàu kinh nghiệm phát huy tốt nhất khi có quyền tự chủ cao."],
        ["transparent", "/trænˈspær.ənt/", "adj", "B2", "minh bạch, rõ ràng, không giấu giếm", "Dùng cho chính sách, giao tiếp lãnh đạo ('transparent communication').", "Being transparent about setbacks earns far more trust than hiding bad news.", "Minh bạch về khó khăn tạo được niềm tin lớn hơn nhiều so với giấu tin xấu."],
        ["constructive", "/kənˈstrʌk.tɪv/", "adj", "B2", "mang tính xây dựng, giúp cải thiện tích cực", "Collocation kinh điển: 'constructive criticism / constructive feedback'.", "We encourage constructive criticism focused on ideas rather than personalities.", "Chúng tôi khuyến khích góp ý mang tính xây dựng tập trung vào ý tưởng."],
        ["initiative", "/ɪˈnɪʃ.ə.tɪv/", "noun", "B2", "tinh thần chủ động; sáng kiến mới", "Cụm vàng: 'take the initiative' (chủ động đứng ra làm trước).", "She took the initiative to document our onboarding steps without being asked.", "Cô ấy chủ động viết tài liệu hội nhập mà không cần ai nhắc."],
        ["morale", "/məˈrɑːl/", "noun", "C1", "tinh thần, sĩ khí của tập thể", "Chú ý nhấn âm 2 (/məˈrɑːl/), khác với 'moral' (đạo đức).", "Recognizing small wins consistently boosts team morale during crunch periods.", "Ghi nhận những thắng lợi nhỏ giúp nâng cao tinh thần nhóm lúc cao điểm."],
        ["camaraderie", "/ˌkæm.əˈrɑː.dər.i/", "noun", "C1", "tình đồng đội gắn bó, sự thân thiết tin cậy", "Từ C1 rất tinh tế cho văn hóa nhóm lành mạnh.", "Remote teams have to be intentional about building camaraderie across time zones.", "Nhóm làm từ xa cần chủ động xây dựng sự gắn bó vượt qua múi giờ."],
        ["decisive", "/dɪˈsaɪ.sɪv/", "adj", "C1", "quyết đoán, dứt khoát đúng lúc", "Trái nghĩa với 'indecisive' (do dự, thiếu dứt khoát).", "In a crisis, teams look for a calm and decisive leader.", "Trong khủng hoảng, tập thể luôn cần một người lãnh đạo điềm tĩnh và quyết đoán."]
      ],
      expressions: [
        ["lead by example", "Expression", "làm gương dẫn dắt bằng chính hành động của mình", "Cụm chuẩn nhất khi bàn về phong cách lãnh đạo đáng kính trọng.", "Managers who lead by example inspire loyalty far more than strict rules do.", "Người quản lý làm gương truyền cảm hứng trung thành hơn nhiều so với nội quy cứng nhắc."],
        ["step up to the plate", "Idiom", "chủ động đứng ra gánh vác trọng trách lúc cần", "Dùng khen người nhận nhiệm vụ khó khi nhóm gặp thử thách.", "When our lead fell ill, Mia stepped up to the plate and ran the demo flawlessly.", "Khi trưởng nhóm bị ốm, Mia đã đứng ra điều hành buổi demo trơn tru."],
        ["have someone's back", "Idiom", "luôn ủng hộ, bảo vệ và hậu thuẫn cho ai", "Cách nói thân mật nhưng rất mạnh mẽ về lòng tin trong nhóm.", "People take smarter risks when they know their manager has their back.", "Mọi người dám thử thách thông minh hơn khi biết sếp luôn hậu thuẫn mình."],
        ["rally the troops", "Idiom", "khích lệ, vực dậy tinh thần cả tập thể", "Dùng trước đợt ra mắt lớn hoặc sau một giai đoạn mệt mỏi.", "The founder gathered everyone on Monday morning to rally the troops for Q4.", "Người sáng lập họp toàn công ty sáng thứ Hai để vực dậy khí thế quý 4."],
        ["pass the buck", "Idiom", "đùn đẩy trách nhiệm sang người khác", "Mang nghĩa chê trách sự thiếu trách nhiệm trong tổ chức.", "Strong leaders own mistakes instead of trying to pass the buck.", "Lãnh đạo giỏi nhận lỗi thay vì cố đùn đẩy trách nhiệm."],
        ["give credit where credit is due", "Expression", "ghi nhận công lao xứng đáng cho đúng người", "Rất ghi điểm khi nói về sự công bằng trong quản lý.", "Make sure to give credit where credit is due during the stakeholder presentation.", "Hãy nhớ ghi nhận đúng công lao của đồng đội trong buổi thuyết trình."],
        ["pull in the same direction", "Idiom", "đồng lòng chung sức hướng về cùng một mục tiêu", "Mô tả sự phối hợp nhịp nhàng giữa các phòng ban.", "Once sales and product pulled in the same direction, churn dropped sharply.", "Khi kinh doanh và sản phẩm đồng lòng, tỷ lệ rời bỏ giảm rõ rệt."],
        ["micromanage", "Expression", "quản lý quá chi li, kiểm soát từng việc nhỏ", "Từ khóa công sở B2–C1 ai cũng cần biết.", "Nothing kills creativity faster than a boss who constantly micromanages.", "Không gì giết chết sáng tạo nhanh hơn một người sếp soi mói từng việc nhỏ."],
        ["take ownership of", "Expression", "chủ động nhận trách nhiệm trọn vẹn đối với việc gì", "Rất được ưa chuộng trong phỏng vấn các công ty quốc tế.", "We value teammates who take ownership of outcomes from start to finish.", "Chúng tôi trân trọng đồng đội nhận trách nhiệm trọn vẹn từ đầu đến cuối."],
        ["open-door policy", "Expression", "chính sách cởi mở, luôn sẵn sàng lắng nghe nhân viên", "Dùng khi mô tả văn hóa lãnh đạo gần gũi, dễ tiếp cận.", "Our director maintains a genuine open-door policy for questions and ideas.", "Giám đốc của chúng tôi duy trì sự cởi mở thực sự cho mọi câu hỏi và ý tưởng."]
      ],
      speaking: [
        [1, "Người lãnh đạo giỏi luôn làm gương bằng chính hành động của mình.", "A great leader always leads by example.", "Good leaders lead by example rather than just giving orders.", ["leads by example"], "Cụm 'lead by example' ngắn gọn mà cực kỳ chuẩn mực."],
        [1, "Hãy ghi nhận công lao xứng đáng cho những người đã đóng góp.", "Let's give credit where credit is due.", "Always give credit where credit is due.", ["give credit", "where credit is due"], "Thành ngữ công sở tinh tế giúp ghi điểm thái độ chuyên nghiệp."],
        [2, "Trao quyền tự chủ cho nhân viên giúp nâng cao tinh thần và sự chủ động của cả nhóm.", "Empowering employees with autonomy boosts both team morale and initiative.", "Giving staff autonomy empowers them and lifts team morale.", ["Empowering", "autonomy", "morale"], "Kết hợp 3 từ khóa C1 tự nhiên: empower, autonomy, morale."],
        [2, "Sự minh bạch và góp ý mang tính xây dựng giúp đội nhóm gắn kết hơn nhiều.", "Transparency and constructive feedback make a team far more cohesive.", "Being transparent and giving constructive feedback builds a cohesive team.", ["Transparency", "constructive feedback", "cohesive"], "Chuyển đổi tính từ 'transparent' sang danh từ 'transparency' chuẩn C1."],
        [3, "Thay vì đùn đẩy trách nhiệm khi có sự cố, một đội ngũ trưởng thành sẽ chủ động nhận trách nhiệm và cùng tìm giải pháp.", "Instead of passing the buck when problems arise, a mature team takes ownership and focuses on solutions.", "Rather than passing the buck during setbacks, mature teams take ownership and solve the issue.", ["passing the buck", "takes ownership"], "Dùng 'when problems arise' sang trọng hơn 'when there are problems'."],
        [3, "Khi mọi thành viên đều biết sếp luôn hậu thuẫn và cả nhóm cùng hướng về một mục tiêu, họ sẽ sẵn sàng đứng ra gánh vác những nhiệm vụ khó.", "When teammates know their manager has their back and everyone pulls in the same direction, they willingly step up to the plate.", "If people feel their leader has their back and everyone pulls together, they step up to the plate for tough tasks.", ["has their back", "pulls in the same direction", "step up to the plate"], "Ghép 3 thành ngữ mượt mà mô tả văn hóa đội nhóm xuất sắc."]
      ],
      upgrader: [
        ["Great coaches ", "give confidence and power to", " players to trust their instincts.", ["empower", "enforce", "enclose", "endure"], 0, "'Empower' chuẩn xác và giàu sắc thái tích cực hơn hẳn."],
        ["A ", "closely united", " engineering team ships better products faster.", ["cohesive", "adhesive", "abrasive", "evasive"], 0, "'Cohesive team' là collocation C1 chuẩn cho tập thể gắn kết."],
        ["Honest praise lifts ", "team spirit and confidence", " after a tough sprint.", ["moral", "morale", "mortal", "mural"], 1, "Lưu ý 'morale' (sĩ khí, có 'e' cuối) khác 'moral' (đạo đức)."],
        ["She was ", "quick and confident in deciding", " when the server went down.", ["decisive", "divisive", "defensive", "deceptive"], 0, "'Decisive' (quyết đoán); tránh nhầm với 'divisive' (gây chia rẽ)."],
        ["Leaders should encourage ", "helpful and positive", " feedback during code reviews.", ["destructive", "constructive", "instructive", "obstructive"], 1, "'Constructive feedback' là cụm không thể thiếu ở môi trường chuyên nghiệp."]
      ],
      collocations: [
        ["lead", "by example", "làm gương bằng hành động", "Senior staff should lead by example on punctuality."],
        ["take", "the initiative", "chủ động đứng ra hành động", "She took the initiative to fix the broken workflow."],
        ["boost", "team morale", "nâng cao tinh thần tập thể", "Celebrating milestones helps boost team morale."],
        ["offer", "constructive criticism", "góp ý mang tính xây dựng", "Peers should offer constructive criticism respectfully."],
        ["foster", "accountability", "nuôi dưỡng tinh thần trách nhiệm", "Clear ownership helps foster accountability."],
        ["pass", "the buck", "đùn đẩy trách nhiệm", "Nobody respects a manager who tries to pass the buck."]
      ],
      cloze: [
        ["empower", "Phong cách quản lý", "Mentorship programs ", " junior analysts to speak up in client meetings.", "'Empower someone to do something' = trao quyền/tự tin cho ai."],
        ["accountability", "Văn hóa tổ chức", "Without clear deadlines, ", " fades and tasks slip through the cracks.", "'Accountability' = tinh thần chịu trách nhiệm rõ ràng."],
        ["cohesive", "Làm việc nhóm", "Despite coming from five countries, they quickly formed a ", " unit.", "'Cohesive unit' = một tập thể gắn kết đồng bộ."],
        ["autonomy", "Động lực làm việc", "Survey results showed employees valued creative ", " even above perks.", "'Creative autonomy' = quyền tự chủ sáng tạo."],
        ["transparent", "Giao tiếp lãnh đạo", "The CEO stayed completely ", " with staff about the restructuring timeline.", "'Be transparent with someone' = minh bạch, thẳng thắn."],
        ["constructive", "Họp đánh giá", "Keep your comments ", " so the presenter leaves with actionable ideas.", "'Constructive comments' = nhận xét có tính xây dựng."],
        ["initiative", "Thăng tiến sự nghiệp", "Employees who show genuine ", " rarely wait to be told what comes next.", "'Show initiative' = thể hiện sự chủ động."],
        ["morale", "Vượt qua áp lực", "Canceling unnecessary Friday meetings gave company ", " an immediate lift.", "'Company morale' = tinh thần chung của cả công ty."],
        ["camaraderie", "Gắn kết đội ngũ", "Weekly team lunches built a warm sense of ", " across departments.", "'A sense of camaraderie' = tình đồng đội thân thiết."],
        ["decisive", "Xử lý khủng hoảng", "Her ", " leadership prevented minor supply delays from halting production.", "'Decisive leadership' = phong cách lãnh đạo quyết đoán."]
      ],
      scramble: [
        [["Strong leaders", "take ownership", "of mistakes", "instead of", "passing the buck."], "Lãnh đạo giỏi nhận trách nhiệm khi sai sót thay vì đùn đẩy.", "Tinh thần lãnh đạo"],
        [["Managers who", "lead by example", "earn far more", "lasting respect."], "Người quản lý làm gương sẽ nhận được sự tôn trọng bền lâu hơn nhiều.", "Văn hóa doanh nghiệp"],
        [["Make sure to", "give credit", "where credit", "is due."], "Hãy luôn ghi nhận công lao xứng đáng cho đúng người.", "Sự công bằng trong nhóm"],
        [["Once every team", "pulled in", "the same direction,", "results improved rapidly."], "Khi mọi nhóm cùng đồng lòng hướng về một phía, kết quả cải thiện nhanh chóng.", "Phối hợp liên phòng ban"],
        [["People take", "smarter risks", "when they know", "their manager", "has their back."], "Mọi người dám thử thách thông minh hơn khi biết sếp luôn hậu thuẫn.", "An toàn tâm lý trong nhóm"]
      ],
      spot: [
        ["Phân biệt Moral / Morale", ["The", "bonus", "announcement", "significantly", "boosted", "employee", "moral."], 6, ["morale.", "morals.", "morality.", "mortal."], "The bonus announcement significantly boosted employee morale.", "'Morale' là tinh thần/sĩ khí tập thể; 'moral' là bài học đạo đức."],
        ["Cấu trúc Encourage", ["Our", "team", "lead", "encourages", "us", "sharing", "bold", "ideas."], 5, ["to share", "share", "for sharing", "shared"], "Our team lead encourages us to share bold ideas.", "Dùng 'encourage somebody TO DO something' (có 'to')."],
        ["Giới từ với Responsible", ["Who", "is", "responsible", "of", "updating", "the", "weekly", "roadmap?"], 3, ["for", "to", "with", "at"], "Who is responsible for updating the weekly roadmap?", "Cụm chuẩn là 'be responsible FOR something/doing something'."],
        ["Thì trong mệnh đề điều kiện", ["If", "everyone", "will", "pull", "together,", "we", "will", "hit", "our", "target."], 2, ["(bỏ 'will') pulls", "would pull", "pulling", "pulled"], "If everyone pulls together, we will hit our target.", "Trong mệnh đề 'If' của câu điều kiện loại 1, dùng Hiện tại đơn ('pulls'), KHÔNG dùng 'will'."],
        ["Cấu trúc Despite", ["Despite", "he", "was", "new,", "he", "took", "the", "initiative", "right", "away."], 0, ["Although", "In spite of", "Even", "However"], "Although he was new, he took the initiative right away.", "Trước một mệnh đề đầy đủ (S + V) phải dùng 'Although / Even though', không dùng 'Despite'."]
      ]
    },
    {
      day: 9,
      themeVi: "Đàm phán & Giải quyết xung đột",
      themeEn: "Negotiation & Conflict Resolution",
      quote: ["In business as in life, you don't get what you deserve; you get what you negotiate.", "Chester L. Karrass", "Trong kinh doanh cũng như cuộc sống, bạn nhận được những gì bạn biết đàm phán."],
      vocab: [
        ["compromise", "/ˈkɒm.prə.maɪz/", "noun / verb", "B2", "thỏa hiệp, nhượng bộ lẫn nhau để đạt điểm chung", "Cụm chuẩn: 'reach a compromise' (đạt được thỏa hiệp).", "Both parties had to compromise on delivery dates to close the agreement.", "Cả hai bên đều phải thỏa hiệp về ngày giao hàng để chốt hợp đồng."],
        ["deadlock", "/ˈded.lɒk/", "noun", "C1", "sự bế tắc hoàn toàn (không bên nào chịu nhượng bộ)", "Collocation C1: 'break the deadlock' (phá vỡ thế bế tắc).", "A creative pricing option finally helped break the three-week deadlock.", "Một phương án giá linh hoạt cuối cùng đã phá vỡ thế bế tắc ba tuần."],
        ["concession", "/kənˈseʃ.ən/", "noun", "C1", "sự nhượng bộ (điều bạn chấp nhận lùi bước khi đàm phán)", "Thường đi với động từ 'make a concession'.", "Never make a major concession without asking for something valuable in return.", "Đừng bao giờ nhượng bộ lớn mà không yêu cầu đổi lại giá trị tương xứng."],
        ["mediator", "/ˈmiː.di.eɪ.tər/", "noun", "C1", "người hòa giải trung gian", "Người đứng giữa giúp hai bên bất đồng tìm tiếng nói chung.", "When negotiations stalled, both unions agreed to bring in a neutral mediator.", "Khi đàm phán chững lại, cả hai công đoàn đồng ý mời người hòa giải trung lập."],
        ["assertive", "/əˈsɜː.tɪv/", "adj", "C1", "quyết đoán lịch sự, tự tin bảo vệ quan điểm", "Mang nghĩa tích cực — khác với 'aggressive' (hung hăng).", "You can be polite and warm while still staying firm and assertive about your rates.", "Bạn hoàn toàn có thể lịch sự thân thiện mà vẫn cứng rắn bảo vệ mức giá của mình."],
        ["reconcile", "/ˈrek.ən.saɪl/", "verb", "C1", "hòa giải; dung hòa hai quan điểm/nhu cầu trái ngược", "Dùng được cả cho mối quan hệ lẫn sự khác biệt mục tiêu.", "The architect managed to reconcile sleek modern design with historic preservation.", "Kiến trúc sư đã dung hòa được thiết kế hiện đại với việc bảo tồn di sản."],
        ["stipulate", "/ˈstɪp.jə.leɪt/", "verb", "C1", "quy định rõ ràng (trong hợp đồng, thỏa thuận)", "Trang trọng hơn 'say / require' khi nói về điều khoản.", "The lease clearly stipulates that tenants must give thirty days' notice.", "Hợp đồng thuê quy định rõ người thuê phải báo trước ba mươi ngày."],
        ["mutually", "/ˈmjuː.tʃu.ə.li/", "adv", "C1", "lẫn nhau, đôi bên cùng có lợi", "Cụm vàng trong đàm phán: 'mutually beneficial' (đôi bên cùng có lợi).", "Our goal is a mutually beneficial partnership that lasts for years.", "Mục tiêu của chúng tôi là mối hợp tác đôi bên cùng có lợi kéo dài nhiều năm."],
        ["escalate", "/ˈes.kə.leɪt/", "verb", "C1", "leo thang, trở nên căng thẳng hơn; chuyển lên cấp cao hơn", "Cực hữu ích cho xử lý khủng hoảng & chăm sóc khách hàng.", "Addressing minor misunderstandings early keeps them from escalating into disputes.", "Xử lý hiểu lầm nhỏ sớm giúp chúng không leo thang thành tranh chấp."],
        ["defuse", "/ˌdiːˈfjuːz/", "verb", "C1", "xoa dịu, hạ nhiệt (tình huống căng thẳng)", "Gốc nghĩa là gỡ ngòi nổ -> bóng: 'defuse tension'.", "A calm tone and genuine curiosity can quickly defuse a heated argument.", "Giọng điệu điềm tĩnh và sự lắng nghe chân thành có thể nhanh chóng hạ nhiệt cuộc tranh cãi."]
      ],
      expressions: [
        ["meet someone halfway", "Idiom", "nhượng bộ nhau một nửa, mỗi bên lùi một bước", "Cách đề xuất thỏa hiệp cực kỳ tự nhiên, thiện chí.", "If you can adjust the timeline, I'll happily meet you halfway on the fee.", "Nếu bạn điều chỉnh tiến độ, tôi sẵn sàng nhượng bộ một nửa về chi phí."],
        ["a win-win situation", "Expression", "tình huống đôi bên cùng thắng", "Cụm cốt lõi trong đàm phán hiện đại.", "Flexible scheduling turned out to be a win-win situation for staff and clients.", "Lịch làm linh hoạt hóa ra là giải pháp đôi bên cùng lợi cho nhân viên và khách hàng."],
        ["the ball is in your court", "Idiom", "quyền quyết định/hành động tiếp theo nằm ở phía bạn", "Dùng sau khi bạn đã đưa đề nghị và đang chờ phía kia phản hồi.", "We've sent our revised proposal, so the ball is in their court now.", "Chúng tôi đã gửi đề xuất điều chỉnh, giờ quyết định nằm ở phía họ."],
        ["stand your ground", "Idiom", "giữ vững lập trường, không dễ dàng lùi bước", "Dùng khi bảo vệ nguyên tắc hoặc giá trị xứng đáng của bạn.", "When asked to work unpaid overtime, she calmly stood her ground.", "Khi bị yêu cầu tăng ca không lương, cô ấy điềm tĩnh giữ vững lập trường."],
        ["iron things out", "Phrasal Verb", "dàn xếp ổn thỏa những bất đồng/chi tiết còn vướng", "Gần gũi và thực tế trong thương lượng.", "Let's schedule a quick call tomorrow to iron things out before signing.", "Hãy hẹn một cuộc gọi nhanh ngày mai để chốt ổn thỏa trước khi ký."],
        ["drive a hard bargain", "Idiom", "mặc cả rất rắn, đàm phán cực kỳ sắc sảo", "Khen (hoặc than nhẹ) đối tác thương lượng rất khéo và cứng.", "Our procurement lead drives a hard bargain, saving the company thousands.", "Trưởng bộ phận mua hàng đàm phán rất rắn, tiết kiệm hàng nghìn đô cho công ty."],
        ["walk away from the table", "Expression", "rút lui khỏi bàn đàm phán khi điều kiện không hợp lý", "Sức mạnh thật sự trong đàm phán là biết lúc nào nên từ chối.", "Knowing you can walk away from the table gives you huge confidence.", "Biết rằng mình có thể rút lui khỏi bàn đàm phán mang lại sự tự tin rất lớn."],
        ["put all your cards on the table", "Idiom", "ngửa bài thẳng thắn, công khai rõ ràng điều kiện của mình", "Dùng khi muốn chuyển sang trao đổi minh bạch để chốt nhanh.", "Let's put all our cards on the table—here is our maximum budget.", "Hãy nói thẳng hết điều kiện với nhau nhé—đây là ngân sách tối đa của chúng tôi."],
        ["bury the hatchet", "Idiom", "xí xóa hiềm khích cũ, làm hòa", "Thành ngữ sống động về sự hòa giải thực sự.", "After months of rivalry, the two founders decided to bury the hatchet.", "Sau nhiều tháng đối đầu, hai nhà sáng lập quyết định gác lại hiềm khích."],
        ["back down", "Phrasal Verb", "chùn bước, nhượng bộ rút lui khỏi lập trường ban đầu", "Dùng trong tranh luận hoặc đàm phán căng thẳng.", "Neither side seemed willing to back down until the mediator intervened.", "Không bên nào chịu lùi bước cho đến khi người hòa giải can thiệp."]
      ],
      speaking: [
        [1, "Hãy cùng nhau nhượng bộ một nửa để tìm giải pháp đôi bên cùng lợi nhé.", "Let's meet halfway and find a win-win solution.", "Why don't we meet halfway for a win-win outcome?", ["meet halfway", "win-win"], "Kết hợp hai cụm đàm phán cực tự nhiên trong một câu ngắn."],
        [1, "Chúng tôi đã gửi đề nghị cuối cùng, giờ quyết định nằm ở phía họ.", "We've sent our final offer, so the ball is in their court now.", "We sent the final offer; now the ball is in their court.", ["final offer", "ball is in their court"], "Idiom cực chuẩn thay cho 'now it's their turn to decide'."],
        [2, "Bạn cần giữ thái độ quyết đoán lịch sự và giữ vững lập trường khi thương lượng lương.", "You need to stay assertive and stand your ground when negotiating your salary.", "Stay polite yet assertive and stand your ground during salary negotiations.", ["assertive", "stand your ground", "negotiating"], "Phân biệt rõ 'assertive' (tự tin lịch sự) với 'aggressive'."],
        [2, "Xử lý sớm những bất đồng nhỏ giúp ngăn chúng leo thang thành xung đột lớn.", "Addressing minor disagreements early prevents them from escalating into major conflicts.", "Tackling small issues early keeps them from escalating into big disputes.", ["Addressing", "escalating into"], "Dùng 'prevent A from V-ing' kết hợp động từ C1 'escalate'."],
        [3, "Nhờ sự hỗ trợ của một người hòa giải trung lập, hai bên đã phá vỡ thế bế tắc và đạt được thỏa thuận đôi bên cùng có lợi.", "With the help of a neutral mediator, both sides broke the deadlock and reached a mutually beneficial agreement.", "Thanks to an impartial mediator, the two parties broke the deadlock and struck a mutually beneficial deal.", ["neutral mediator", "broke the deadlock", "mutually beneficial"], "Chuỗi collocation C1 cực kỳ đẳng cấp trong thương lượng."],
        [3, "Giọng điệu điềm tĩnh có thể nhanh chóng hạ nhiệt căng thẳng, nhưng bạn không bao giờ nên nhượng bộ lớn nếu hợp đồng chưa quy định rõ quyền lợi của bạn.", "A calm tone can quickly defuse tension, yet you should never make a major concession unless the contract clearly stipulates your rights.", "Staying calm helps defuse tension, though you shouldn't make big concessions unless the agreement stipulates your benefits.", ["defuse tension", "make a major concession", "stipulates"], "Sử dụng 'yet' và 'unless' tạo câu ghép phân tích sắc bén."]
      ],
      upgrader: [
        ["The mediator helped ", "end the complete stop in talks", " after ten hours of debate.", ["break the deadlock", "cut the line", "close the door", "drop the wall"], 0, "'Break the deadlock' là collocation chuẩn C1 cho phá vỡ bế tắc."],
        ["She stayed calm to ", "make less tense", " the heated exchange with the angry client.", ["refuse", "defuse", "confuse", "infuse"], 1, "'Defuse tension / an argument' nghĩa là hạ nhiệt căng thẳng."],
        ["The agreement clearly ", "states as a strict rule", " that payments are due within 14 days.", ["stimulates", "stipulates", "speculates", "simulates"], 1, "'Stipulate' chuyên dùng cho điều khoản hợp đồng; đừng nhầm 'stimulate' (kích thích)."],
        ["We aim to build a ", "good for both sides", " collaboration.", ["mutually beneficial", "equally lucky", "doubly nice", "commonly rich"], 0, "'Mutually beneficial' là cụm chuẩn mực trong kinh doanh quốc tế."],
        ["Speaking in an ", "confident and clear", " way earns respect without sounding rude.", ["aggressive", "assertive", "obsessive", "excessive"], 1, "'Assertive' mang nghĩa tự tin bảo vệ chính kiến một cách văn minh."]
      ],
      collocations: [
        ["break", "the deadlock", "phá vỡ thế bế tắc", "A fresh proposal finally helped break the deadlock."],
        ["make", "a concession", "đưa ra sự nhượng bộ", "Each side agreed to make a concession to close the deal."],
        ["defuse", "a tense situation", "hạ nhiệt tình huống căng thẳng", "Humor used wisely can defuse a tense situation."],
        ["reach", "a compromise", "đạt được thỏa hiệp", "After hours of dialogue, they managed to reach a compromise."],
        ["stand", "your ground", "giữ vững lập trường", "Stay polite, but stand your ground on core principles."],
        ["drive", "a hard bargain", "đàm phán rất rắn tay", "Their suppliers drive a hard bargain on bulk discounts."]
      ],
      cloze: [
        ["compromise", "Đàm phán hợp đồng", "Neither side got everything they wanted, but both accepted a fair ", ".", "'A fair compromise' = một sự thỏa hiệp công bằng."],
        ["deadlock", "Thương lượng dự án", "Talks ended in a complete ", " when both teams refused to adjust the scope.", "'End in a deadlock' = rơi vào bế tắc hoàn toàn."],
        ["concession", "Chiến thuật đàm phán", "Offering free onboarding was a small ", " that won us the annual contract.", "'A small concession' = một nhượng bộ nhỏ mang lại hiệu quả lớn."],
        ["mediator", "Hòa giải nội bộ", "HR brought in an external ", " so both managers felt heard fairly.", "'External mediator' = người hòa giải độc lập bên ngoài."],
        ["assertive", "Kỹ năng giao tiếp", "Practicing how to say no calmly will help you become more ", " at work.", "'Become more assertive' = trở nên quyết đoán và tự tin hơn."],
        ["reconcile", "Dung hòa mục tiêu", "It isn't easy to ", " rapid expansion with strict cost controls.", "'Reconcile A with B' = dung hòa hai yếu tố tưởng chừng đối lập."],
        ["stipulate", "Pháp lý thương mại", "Does the warranty ", " how quickly defective parts must be replaced?", "'Stipulate' = quy định rõ ràng trong văn bản."],
        ["mutually", "Hợp tác chiến lược", "We only pursue deals that are ", " rewarding for both partners.", "'Mutually rewarding' = mang lại lợi ích cho cả đôi bên."],
        ["escalate", "Chăm sóc khách hàng", "If a billing issue remains unresolved for 48 hours, ", " it to a senior specialist.", "'Escalate to' = chuyển vấn đề lên cấp xử lý cao hơn."],
        ["defuse", "Giải quyết xung đột", "Acknowledging the other person's frustration is the fastest way to ", " anger.", "'Defuse anger' = xoa dịu cơn giận dữ."]
      ],
      scramble: [
        [["We have sent", "our revised offer,", "so the ball", "is in", "their court now."], "Chúng tôi đã gửi đề nghị điều chỉnh, giờ quyền quyết định ở phía họ.", "Theo dõi đàm phán"],
        [["If you adjust", "the schedule,", "I will gladly", "meet you halfway", "on the price."], "Nếu bạn điều chỉnh lịch, tôi sẵn sàng nhượng bộ một nửa về giá.", "Thỏa hiệp thiện chí"],
        [["Knowing when to", "walk away", "from the table", "gives you", "real leverage."], "Biết khi nào nên rút khỏi bàn đàm phán cho bạn lợi thế thật sự.", "Tâm lý đàm phán"],
        [["Let's put", "all our cards", "on the table", "and speak", "openly today."], "Hãy ngửa bài thẳng thắn và trao đổi cởi mở hôm nay nhé.", "Mở đầu thương lượng"],
        [["After months", "of tension,", "the two teams", "finally decided to", "bury the hatchet."], "Sau nhiều tháng căng thẳng, hai nhóm cuối cùng đã quyết định làm hòa.", "Hàn gắn quan hệ"]
      ],
      spot: [
        ["Giới từ với Agree", ["Both", "sides", "finally", "agreed", "in", "a", "mutually", "beneficial", "timeline."], 4, ["on", "at", "for", "of"], "Both sides finally agreed on a mutually beneficial timeline.", "Dùng 'agree ON a plan/date/timeline' (thống nhất về điều gì); 'agree with someone' (đồng ý với ai)."],
        ["Cấu trúc Insist", ["The", "client", "insisted", "to include", "an", "extra", "revision", "round."], 3, ["on including", "in including", "for include", "to including"], "The client insisted on including an extra revision round.", "Động từ 'insist' luôn đi với 'ON + V-ing' hoặc 'that + S + V'."],
        ["Phân biệt Reach", ["After", "long", "talks,", "we", "reached", "to", "a", "sensible", "compromise."], 5, ["(bỏ 'to') a", "at a", "into a", "for a"], "After long talks, we reached a sensible compromise.", "'Reach' là ngoại động từ, đi thẳng với danh từ ('reach a compromise/agreement'), KHÔNG thêm 'to'."],
        ["Đảo ngữ với Never", ["Never", "I have", "seen", "such", "a", "skilled", "negotiator."], 1, ["have I", "I did", "did I have", "am I"], "Never have I seen such a skilled negotiator.", "Khi trạng từ phủ định 'Never' đứng đầu câu, phải đảo trợ động từ lên trước chủ ngữ ('Never have I...')."],
        ["Giới từ với Objection", ["Does", "anyone", "have", "any", "objection", "against", "moving", "the", "deadline?"], 5, ["to", "for", "with", "on"], "Does anyone have any objection to moving the deadline?", "Cụm chuẩn là 'have an objection TO something / V-ing'."]
      ]
    },
    {
      day: 10,
      themeVi: "Giáo dục & Tự học suốt đời",
      themeEn: "Education & Lifelong Learning",
      quote: ["Live as if you were to die tomorrow. Learn as if you were to live forever.", "Mahatma Gandhi", "Hãy sống như thể ngày mai là ngày cuối, và học như thể bạn sẽ sống mãi mãi."],
      vocab: [
        ["retention", "/rɪˈten.ʃən/", "noun", "C1", "khả năng ghi nhớ, lưu giữ kiến thức lâu dài", "Rất chuẩn khi bàn về phương pháp học ('memory retention').", "Spaced repetition dramatically improves long-term vocabulary retention.", "Lặp lại ngắt quãng cải thiện đáng kể khả năng ghi nhớ từ vựng lâu dài."],
        ["proficiency", "/prəˈfɪʃ.ən.si/", "noun", "C1", "sự thành thạo, trình độ thông thạo cao", "Cụm chuẩn: 'achieve proficiency in English'.", "Consistent daily speaking is the fastest route to C1 proficiency.", "Luyện nói đều đặn hàng ngày là con đường nhanh nhất đạt trình độ C1."],
        ["pedagogy", "/ˈped.ə.ɡɒdʒ.i/", "noun", "C1", "phương pháp sư phạm, khoa học giảng dạy", "Từ học thuật cực đắt giá trong chủ đề giáo dục.", "Modern pedagogy emphasizes active inquiry over passive memorization.", "Sư phạm hiện đại đề cao sự tìm tòi chủ động hơn là học vẹt thụ động."],
        ["curriculum", "/kəˈrɪk.jə.ləm/", "noun", "B2", "chương trình giảng dạy", "Số nhiều học thuật là 'curricula' hoặc 'curriculums'.", "Schools should update their curriculum to include financial literacy.", "Trường học nên cập nhật chương trình giảng dạy để bổ sung kiến thức tài chính."],
        ["immerse", "/ɪˈmɜːs/", "verb", "C1", "đắm mình hoàn toàn vào (ngôn ngữ, môi trường học)", "Cụm chuẩn: 'immerse yourself in something'.", "I try to immerse myself in English podcasts during my morning commute.", "Tôi cố gắng đắm mình trong các podcast tiếng Anh mỗi sáng đi làm."],
        ["cognitive", "/ˈkɒɡ.nə.tɪv/", "adj", "C1", "thuộc về nhận thức, tư duy trí não", "Collocation: 'cognitive skills / cognitive load'.", "Learning a second language strengthens cognitive flexibility at any age.", "Học ngôn ngữ thứ hai tăng cường sự linh hoạt nhận thức ở mọi lứa tuổi."],
        ["comprehension", "/ˌkɒm.prɪˈhen.ʃən/", "noun", "B2", "khả năng đọc hiểu / nghe hiểu thấu đáo", "Dùng nhiều trong học thuật ('listening comprehension').", "Shadowing native speakers boosted both my pronunciation and comprehension.", "Luyện nhại theo người bản xứ nâng cao cả phát âm lẫn khả năng nghe hiểu."],
        ["discern", "/dɪˈsɜːn/", "verb", "C1", "nhận diện tinh tường, phân biệt rõ ràng sắc thái", "Nâng cấp mạnh từ 'tell the difference / notice'.", "With practice, you begin to discern subtle differences between near-synonyms.", "Khi luyện tập, bạn bắt đầu phân biệt tinh tế giữa các từ gần nghĩa."],
        ["aptitude", "/ˈæp.tɪ.tjuːd/", "noun", "C1", "năng khiếu tự nhiên, tư chất phù hợp", "Thường đi với giới từ 'for' ('an aptitude for languages').", "Consistent effort often outweighs natural aptitude in mastering a craft.", "Nỗ lực bền bỉ thường vượt trội hơn năng khiếu bẩm sinh khi làm chủ một kỹ năng."],
        ["inquisitive", "/ɪnˈkwɪz.ə.tɪv/", "adj", "C1", "ham học hỏi, tò mò khám phá tri thức", "Sắc thái tích cực hơn hẳn 'nosy' (tọc mạch).", "An inquisitive mind turns everyday experiences into learning opportunities.", "Một tâm trí ham học hỏi biến mọi trải nghiệm thường ngày thành cơ hội trau dồi."]
      ],
      expressions: [
        ["brush up on something", "Phrasal Verb", "ôn lại, đánh bóng lại kỹ năng/kiến thức bị mai một", "Cực kỳ tự nhiên khi nói về ôn lại ngoại ngữ hay kỹ năng cũ.", "I'm brushing up on my Business English ahead of next month's conference.", "Tôi đang ôn lại tiếng Anh thương mại trước hội nghị tháng sau."],
        ["pick something up", "Phrasal Verb", "học lỏm, tiếp thu tự nhiên qua trải nghiệm thực tế", "Khác với 'study' (học bài bản), 'pick up' là thấm tự nhiên.", "She picked up natural idioms simply by watching interviews without subtitles.", "Cô ấy thấm tự nhiên các thành ngữ chỉ bằng việc xem phỏng vấn không phụ đề."],
        ["learn the ropes", "Idiom", "nắm vững các quy trình và nguyên tắc cơ bản của việc mới", "Dùng khi mới bắt đầu nghề mới hoặc kỹ năng mới.", "It took me about three weeks to learn the ropes of data analysis.", "Tôi mất khoảng ba tuần để nắm vững các bước cơ bản của phân tích dữ liệu."],
        ["steep learning curve", "Expression", "độ dốc học tập cao (khó lúc đầu, phải tiếp thu nhiều nhanh)", "Cụm B2–C1 siêu phổ biến trong học tập và công việc.", "Mastering public speaking has a steep learning curve, yet it's deeply rewarding.", "Làm chủ thuyết trình khá khó lúc đầu, nhưng vô cùng xứng đáng."],
        ["sink in", "Phrasal Verb", "thấm dần vào đầu, hiểu thấu hoàn toàn", "Rất hay dùng khi nói về tiếp thu kiến thức mới.", "Take short breaks while studying so new concepts have time to sink in.", "Hãy nghỉ ngắn khi học để các khái niệm mới có thời gian thấm vào trí nhớ."],
        ["by heart", "Expression", "thuộc lòng (từng câu chữ)", "Dùng với 'learn / know something by heart'.", "Rather than memorizing essays by heart, focus on mastering flexible structures.", "Thay vì học thuộc lòng bài văn, hãy tập trung làm chủ các cấu trúc linh hoạt."],
        ["food for the brain", "Expression", "món ăn bổ dưỡng cho trí tuệ", "Cách nói sinh động cho sách hay, thảo luận sâu sắc.", "Reading essays from diverse thinkers is genuine food for the brain.", "Đọc tiểu luận từ nhiều nhà tư tưởng khác nhau là món ăn bổ ích cho trí não."],
        ["hit the books", "Idiom", "bắt đầu ngồi vào bàn học nghiêm túc", "Cách nói tự nhiên, thân thiện khi chuẩn bị thi cử.", "With the C1 exam two months away, it's time to hit the books consistently.", "Kỳ thi C1 còn hai tháng nữa, đã đến lúc học nghiêm túc đều đặn rồi."],
        ["connect the dots", "Idiom", "kết nối các mảnh ghép kiến thức để thấy bức tranh tổng thể", "Dùng khi bỗng hiểu ra mối liên hệ sâu sắc giữa các ý tưởng.", "Writing notes in your own words helps your brain connect the dots faster.", "Tự ghi chú bằng lời của mình giúp não kết nối kiến thức nhanh hơn."],
        ["trial and error", "Expression", "thử và sai (học hỏi qua việc thực hành và rút kinh nghiệm)", "Cụm cực chuẩn khi nói về tự học kỹ năng thực tiễn.", "Most fluent speakers built their confidence through steady trial and error.", "Hầu hết người nói lưu loát xây dựng sự tự tin qua quá trình thử và sai bền bỉ."]
      ],
      speaking: [
        [1, "Tôi đang ôn lại tiếng Anh giao tiếp cho công việc mới.", "I'm brushing up on my spoken English for my new role.", "I'm brushing up on my conversational English for a new job.", ["brushing up on", "spoken English"], "Phrasal verb 'brush up on' chuẩn bản xứ khi ôn lại kiến thức cũ."],
        [1, "Hãy nghỉ một chút để những kiến thức mới kịp thấm vào đầu.", "Take a short break so the new concepts can sink in.", "Pause for a moment to let the new ideas sink in.", ["short break", "sink in"], "'Sink in' diễn tả việc kiến thức ngấm dần cực kỳ tự nhiên."],
        [2, "Lặp lại ngắt quãng giúp cải thiện rõ rệt khả năng ghi nhớ từ vựng lâu dài.", "Spaced repetition significantly improves long-term vocabulary retention.", "Using spaced repetition dramatically boosts vocabulary retention.", ["Spaced repetition", "vocabulary retention"], "Collocation học thuật chuẩn C1: 'long-term retention'."],
        [2, "Đắm mình trong podcast tiếng Anh mỗi ngày giúp tôi tiếp thu tự nhiên rất nhiều thành ngữ.", "Immersing myself in English podcasts daily helped me pick up tons of natural idioms.", "By immersing myself in daily podcasts, I picked up many natural idioms.", ["Immersing myself in", "pick up", "idioms"], "Cấu trúc V-ing làm chủ ngữ kết hợp 'immerse oneself in'."],
        [3, "Dù kỹ năng mới này lúc đầu khá khó tiếp cận, nỗ lực đều đặn qua thử và sai thường quan trọng hơn năng khiếu bẩm sinh.", "Although this new skill has a steep learning curve, steady effort through trial and error often matters more than natural aptitude.", "Even though it involves a steep learning curve, consistent trial and error outweighs innate aptitude.", ["steep learning curve", "trial and error", "aptitude"], "Câu phức cân đối nối 3 cụm từ đắt giá ở trình độ C1."],
        [3, "Thay vì học vẹt thuộc lòng, phương pháp hiện đại khuyến khích tư duy ham học hỏi để người học tự kết nối kiến thức và phân biệt sắc thái tinh tế.", "Rather than rote learning by heart, modern pedagogy encourages an inquisitive mindset so learners connect the dots and discern subtle nuances.", "Instead of memorizing by heart, modern pedagogy fosters inquisitive thinking to connect the dots and discern nuances.", ["pedagogy", "inquisitive", "connect the dots", "discern"], "Thể hiện vốn từ học thuật sâu sắc cho chủ đề giáo dục."]
      ],
      upgrader: [
        ["Active recall leads to much better ", "ability to remember", " than passive rereading.", ["attention", "retention", "intention", "detention"], 1, "'Retention' là danh từ C1 chuyên chỉ khả năng lưu giữ trí nhớ."],
        ["To reach C1 ", "high skill level", ", practice speaking aloud every day.", ["efficiency", "proficiency", "deficiency", "sufficiency"], 1, "'Proficiency' chỉ mức độ thông thạo ngôn ngữ hoặc kỹ năng."],
        ["She has a natural ", "talent and quick ability", " for picking up accents.", ["attitude", "aptitude", "altitude", "gratitude"], 1, "Cẩn thận 3 từ dễ nhầm: 'aptitude' (năng khiếu), 'attitude' (thái độ), 'altitude' (độ cao)."],
        ["Advanced readers can ", "notice and distinguish", " irony in formal essays.", ["concern", "discern", "govern", "adjourn"], 1, "'Discern' nghĩa là nhận ra và phân biệt tinh tường."],
        ["Children stay naturally ", "curious and eager to learn", " when adults welcome their questions.", ["inquisitive", "exclusive", "impulsive", "intrusive"], 0, "'Inquisitive' diễn tả sự tò mò trí tuệ rất tích cực."]
      ],
      collocations: [
        ["brush up", "on your English", "ôn lại vốn tiếng Anh", "Spend ten minutes a day to brush up on your English."],
        ["immerse", "yourself in", "đắm mình hoàn toàn vào", "Immerse yourself in authentic articles rather than dry drills."],
        ["steep", "learning curve", "giai đoạn đầu khó tiếp thu nhanh", "Every complex tool comes with a steep learning curve."],
        ["cognitive", "flexibility", "sự linh hoạt trong tư duy", "Bilingualism is linked to greater cognitive flexibility."],
        ["connect", "the dots", "kết nối các mảnh ghép kiến thức", "Reviewing notes weekly helps you connect the dots."],
        ["trial", "and error", "học hỏi qua thử và sai", "Fluency grows through fearless trial and error."]
      ],
      cloze: [
        ["retention", "Khoa học trí nhớ", "Teaching a concept to a friend is one of the strongest ways to boost ", ".", "'Boost retention' = tăng cường khả năng ghi nhớ."],
        ["proficiency", "Mục tiêu ngoại ngữ", "Most international graduate programs require proof of English ", ".", "'Proof of English proficiency' = chứng chỉ năng lực tiếng Anh."],
        ["pedagogy", "Đổi mới giáo dục", "Interactive games have reshaped modern ", " for adult learners.", "'Modern pedagogy' = phương pháp sư phạm hiện đại."],
        ["curriculum", "Cải cách trường học", "Coding and media literacy are now part of the national ", ".", "'National curriculum' = chương trình giáo dục quốc gia."],
        ["immerse", "Bí quyết tự học", "You don't have to move abroad to ", " yourself in real English every day.", "'Immerse yourself in' = tự tạo môi trường đắm chìm."],
        ["cognitive", "Sức khỏe trí não", "Quality sleep is vital for ", " performance and memory consolidation.", "'Cognitive performance' = hiệu suất nhận thức trí não."],
        ["comprehension", "Luyện nghe nói", "Listening at 1.2x speed can challenge and expand your ", " over time.", "'Comprehension' = khả năng nghe hiểu/đọc hiểu."],
        ["discern", "Từ vựng C1", "Good dictionaries help learners ", " between formal and casual usage.", "'Discern between A and B' = phân biệt rõ ràng giữa A và B."],
        ["aptitude", "Định hướng nghề", "Her remarkable ", " for visual storytelling showed up even in high school.", "'Aptitude for something' = năng khiếu thiên bẩm về lĩnh vực gì."],
        ["inquisitive", "Tư duy trọn đời", "Lifelong learners stay ", " well beyond their university years.", "'Stay inquisitive' = luôn giữ tinh thần tò mò học hỏi."]
      ],
      scramble: [
        [["Spaced repetition", "dramatically improves", "long-term", "vocabulary", "retention."], "Lặp lại ngắt quãng cải thiện vượt bậc khả năng ghi nhớ từ vựng lâu dài.", "Phương pháp học thông minh"],
        [["Take short breaks", "while studying", "so new ideas", "have time", "to sink in."], "Hãy nghỉ ngắn khi học để các ý tưởng mới kịp thấm vào trí nhớ.", "Kỹ thuật học tập"],
        [["Writing notes", "in your own words", "helps you", "connect the dots", "much faster."], "Tự ghi chú bằng lời của mình giúp bạn kết nối kiến thức nhanh hơn nhiều.", "Ghi chép chủ động"],
        [["Most fluent speakers", "built their confidence", "through steady", "trial and", "error."], "Hầu hết người nói lưu loát đều xây dựng tự tin qua quá trình thử và sai bền bỉ.", "Động lực luyện nói"],
        [["I'm brushing up", "on my", "spoken English", "ahead of", "the conference."], "Tôi đang ôn lại tiếng Anh nói trước thềm hội nghị.", "Chuẩn bị sự kiện"]
      ],
      spot: [
        ["Giới từ với Familiar", ["Are", "you", "familiar", "about", "the", "spaced", "repetition", "method?"], 3, ["with", "to", "on", "of"], "Are you familiar with the spaced repetition method?", "Cụm chuẩn là 'be familiar WITH something' (quen thuộc với điều gì)."],
        ["Cấu trúc Succeed", ["She", "succeeded", "to reach", "C1", "level", "within", "one", "year."], 2, ["in reaching", "at reaching", "for reach", "reaching"], "She succeeded in reaching C1 level within one year.", "Động từ 'succeed' đi với 'IN + V-ing' (còn 'manage' mới đi với 'to V')."],
        ["Danh từ không đếm được", ["Online", "courses", "have", "made", "a great progress", "in", "accessibility."], 4, ["great progress", "many progresses", "a progress", "several progress"], "Online courses have made great progress in accessibility.", "'Progress' là danh từ không đếm được nên KHÔNG dùng mạo từ 'a' phía trước."],
        ["Cấu trúc Spend time", ["He", "spends", "fifteen", "minutes", "every", "evening", "to practice", "speaking."], 6, ["practicing", "practice", "for practice", "practiced"], "He spends fifteen minutes every evening practicing speaking.", "Cấu trúc chuẩn là 'spend time/money (on) + V-ing'."],
        ["Phân biệt Learn / Study", ["Living", "in", "London", "taught", "me", "how", "speaking", "more", "naturally."], 6, ["to speak", "speak", "spoken", "for speaking"], "Living in London taught me how to speak more naturally.", "Sau từ để hỏi 'how/what/where' rút gọn phải dùng 'to V' ('how to speak')."]
      ]
    },
    {
      day: 11,
      themeVi: "Môi trường & Phát triển bền vững",
      themeEn: "Environment & Sustainability",
      quote: ["We do not inherit the earth from our ancestors; we borrow it from our children.", "Native American Proverb", "Chúng ta không thừa kế Trái Đất từ tổ tiên; ta đang mượn nó từ thế hệ con cháu."],
      vocab: [
        ["mitigate", "/ˈmɪt.ɪ.ɡeɪt/", "verb", "C1", "giảm thiểu mức độ nghiêm trọng (rủi ro, tác động khí hậu)", "Động từ C1 cực mạnh thay cho 'reduce bad effects'.", "Urban tree canopies help mitigate extreme summer heat waves.", "Tán cây xanh đô thị giúp giảm thiểu những đợt nắng nóng cực đoan mùa hè."],
        ["renewable", "/rɪˈnjuː.ə.bəl/", "adj", "B2", "có thể tái tạo (năng lượng gió, mặt trời)", "Collocation: 'renewable energy sources'.", "Solar and wind are now the cheapest sources of renewable electricity in many regions.", "Điện mặt trời và điện gió nay là nguồn điện tái tạo rẻ nhất ở nhiều khu vực."],
        ["depletion", "/dɪˈpliː.ʃən/", "noun", "C1", "sự cạn kiệt tài nguyên", "Danh từ của 'deplete'; cụm: 'resource depletion'.", "Overfishing has caused severe depletion of coastal marine life.", "Đánh bắt quá mức đã gây cạn kiệt nghiêm trọng sinh vật biển ven bờ."],
        ["biodiversity", "/ˌbaɪ.əʊ.daɪˈvɜː.sə.ti/", "noun", "C1", "đa dạng sinh học", "Từ khóa vàng trong mọi chủ đề sinh thái và IELTS.", "Protecting wetlands is essential for preserving local biodiversity.", "Bảo vệ vùng đất ngập nước là thiết yếu để gìn giữ đa dạng sinh học địa phương."],
        ["carbon-neutral", "/ˌkɑː.bənˈnjuː.trəl/", "adj", "C1", "trung hòa carbon (lượng thải bằng lượng bù đắp)", "Rất thời sự trong cam kết xanh của doanh nghiệp.", "Several major airlines have pledged to become carbon-neutral by 2050.", "Nhiều hãng hàng không lớn cam kết đạt trung hòa carbon vào năm 2050."],
        ["biodegradable", "/ˌbaɪ.əʊ.dɪˈɡreɪ.də.bəl/", "adj", "C1", "có khả năng phân hủy sinh học tự nhiên", "Thường đi với 'packaging / materials'.", "Cafés are switching to biodegradable cups made from plant fibers.", "Các quán cà phê đang chuyển sang ly phân hủy sinh học từ sợi thực vật."],
        ["conservation", "/ˌkɒn.səˈveɪ.ʃən/", "noun", "B2", "sự bảo tồn (thiên nhiên, năng lượng, nước)", "Đừng nhầm chính tả với 'conversation' (cuộc trò chuyện)!", "Wildlife conservation depends heavily on partnerships with local communities.", "Bảo tồn động vật hoang dã phụ thuộc lớn vào sự hợp tác với cộng đồng địa phương."],
        ["emission", "/ɪˈmɪʃ.ən/", "noun", "B2", "khí thải, sự phát thải", "Thường dùng số nhiều: 'cut carbon emissions'.", "Expanding electric rail networks can slash transport emissions dramatically.", "Mở rộng mạng lưới đường sắt điện có thể cắt giảm mạnh khí thải giao thông."],
        ["ecosystem", "/ˈiː.kəʊˌsɪs.təm/", "noun", "B2", "hệ sinh thái", "Cũng hay dùng ẩn dụ cho công nghệ ('a tech ecosystem').", "Coral reefs support an entire underwater ecosystem despite covering tiny ocean areas.", "Rạn san hô nâng đỡ cả một hệ sinh thái dưới nước dù chỉ chiếm diện tích nhỏ."],
        ["irreversible", "/ˌɪr.ɪˈvɜː.sə.bəl/", "adj", "C1", "không thể đảo ngược, không thể cứu vãn lại", "Rất mạnh khi cảnh báo hệ quả môi trường ('irreversible damage').", "Scientists warn that delaying climate action risks irreversible glacial loss.", "Các nhà khoa học cảnh báo trì hoãn hành động khí hậu có nguy cơ làm tan băng không thể đảo ngược."]
      ],
      expressions: [
        ["carbon footprint", "Expression", "dấu chân carbon (tổng lượng khí thải cá nhân/tổ chức tạo ra)", "Cụm thông dụng nhất khi bàn về lối sống xanh.", "Taking trains instead of short-haul flights shrinks your personal carbon footprint.", "Đi tàu hỏa thay vì bay chặng ngắn giúp thu nhỏ dấu chân carbon cá nhân."],
        ["go green", "Expression", "chuyển sang lối sống/vận hành thân thiện môi trường", "Tự nhiên, ngắn gọn trong cả đời thường lẫn doanh nghiệp.", "More small manufacturers are finding that going green also lowers energy bills.", "Nhiều nhà sản xuất nhỏ nhận ra chuyển đổi xanh cũng giúp giảm hóa đơn điện."],
        ["a wake-up call", "Expression", "hồi chuông cảnh tỉnh", "Dùng sau sự kiện thiên tai hoặc cảnh báo khoa học nghiêm trọng.", "Record-breaking floods served as a stark wake-up call for coastal cities.", "Những trận lũ lịch sử là hồi chuông cảnh tỉnh rõ rệt cho các thành phố ven biển."],
        ["tipping point", "Expression", "điểm tới hạn (vượt qua sẽ gây biến đổi dây chuyền mạnh)", "Thuật ngữ C1 cực đắt giá trong khoa học khí hậu và kinh tế.", "Researchers monitor melting permafrost closely to avoid a climate tipping point.", "Giới nghiên cứu theo dõi sát băng vĩnh cửu tan chảy để tránh điểm tới hạn khí hậu."],
        ["cut down on waste", "Phrasal Verb", "cắt giảm lượng rác thải", "Rất tự nhiên khi kể về thói quen sinh hoạt bền vững.", "Planning meals ahead is the simplest way for households to cut down on food waste.", "Lên thực đơn trước là cách đơn giản nhất để các gia đình giảm lãng phí thực phẩm."],
        ["do your part", "Expression", "góp phần trách nhiệm của bản thân", "Cách kêu gọi hành động tích cực, không giáo điều.", "Individual habits may seem small, yet everyone doing their part creates momentum.", "Thói quen cá nhân có vẻ nhỏ, nhưng mỗi người góp một phần sẽ tạo sức lan tỏa."],
        ["take a heavy toll", "Idiom", "gây tổn thất nặng nề", "Áp dụng linh hoạt cho cả thiên nhiên lẫn sức khỏe.", "Unchecked deforestation has taken a heavy toll on regional rainfall patterns.", "Nạn phá rừng thiếu kiểm soát đã ảnh hưởng nặng nề đến lượng mưa khu vực."],
        ["a drop in the ocean", "Idiom", "như muối bỏ biển (quá nhỏ bé so với quy mô vấn đề)", "Dùng khi phản biện rằng cần giải pháp mang tính hệ thống hơn.", "Banning plastic straws alone is just a drop in the ocean without industrial reform.", "Chỉ cấm ống hút nhựa là như muối bỏ biển nếu thiếu cải cách công nghiệp."],
        ["circular economy", "Expression", "kinh tế tuần hoàn (tái sử dụng & tái chế khép kín)", "Khái niệm C1 hiện đại thay cho mô hình sản xuất-vứt bỏ.", "A circular economy designs products to be repaired and recycled rather than discarded.", "Kinh tế tuần hoàn thiết kế sản phẩm để sửa chữa và tái chế thay vì vứt bỏ."],
        ["in harmony with nature", "Expression", "hài hòa với thiên nhiên", "Cách diễn đạt đẹp cho kiến trúc và lối sống xanh.", "Thoughtful urban planning allows modern cities to grow in harmony with nature.", "Quy hoạch đô thị tinh tế giúp thành phố hiện đại phát triển hài hòa với thiên nhiên."]
      ],
      speaking: [
        [1, "Mỗi người góp một phần nhỏ đều giúp giảm dấu chân carbon.", "Everyone doing their part helps reduce our carbon footprint.", "If everyone does their part, we can shrink our carbon footprint.", ["doing their part", "carbon footprint"], "Kết hợp mượt mà 2 cụm cơ bản về lối sống xanh."],
        [1, "Những đợt nắng nóng kỷ lục là hồi chuông cảnh tỉnh cho tất cả chúng ta.", "Record-breaking heat waves are a wake-up call for all of us.", "These record heat waves serve as a wake-up call for everyone.", ["Record-breaking", "wake-up call"], "'Serve as a wake-up call' nghe đậm chất báo chí C1."],
        [2, "Trồng thêm cây xanh đô thị giúp giảm thiểu nắng nóng và bảo vệ đa dạng sinh học.", "Planting more urban trees helps mitigate heat and protect biodiversity.", "Expanding urban greenery mitigates extreme heat while protecting biodiversity.", ["mitigate", "biodiversity"], "Thay 'reduce' bằng 'mitigate' nâng tầm câu lập tức."],
        [2, "Chuyển sang bao bì phân hủy sinh học là bước đi tốt, nhưng chỉ như muối bỏ biển nếu thiếu chính sách mạnh.", "Switching to biodegradable packaging is a good step, yet it's a drop in the ocean without bold policies.", "Using biodegradable packaging helps, though it's just a drop in the ocean without systemic policy.", ["biodegradable packaging", "drop in the ocean"], "Idiom 'a drop in the ocean' cực kỳ đắt giá khi tranh luận."],
        [3, "Để tránh gây ra tổn hại không thể đảo ngược cho hệ sinh thái, các quốc gia cần đẩy nhanh chuyển đổi sang năng lượng tái tạo và cắt giảm khí thải.", "To avoid causing irreversible damage to ecosystems, nations must accelerate the shift toward renewable energy and slash emissions.", "Countries need to speed up the transition to renewable energy and cut emissions to prevent irreversible ecosystem damage.", ["irreversible damage", "ecosystems", "renewable energy", "emissions"], "Động từ 'slash emissions' (cắt giảm mạnh) rất chuẩn phong cách C1."],
        [3, "Xây dựng nền kinh tế tuần hoàn không chỉ ngăn chặn cạn kiệt tài nguyên mà còn giúp doanh nghiệp phát triển bền vững hài hòa với thiên nhiên.", "Building a circular economy not only prevents resource depletion but also enables businesses to thrive in harmony with nature.", "Adopting a circular economy curbs resource depletion and lets companies grow in harmony with nature.", ["circular economy", "resource depletion", "in harmony with nature"], "Cấu trúc 'not only ... but also ...' mạch lạc, giàu sức thuyết phục."]
      ],
      upgrader: [
        ["Green roofs help ", "make less severe", " urban flooding during heavy storms.", ["mitigate", "irritate", "hesitate", "imitate"], 0, "'Mitigate' là động từ C1 chuẩn xác nhất cho giảm thiểu tác động xấu."],
        ["Delaying action could cause ", "impossible to undo", " harm to coral reefs.", ["irresponsible", "irreversible", "irrelevant", "irregular"], 1, "'Irreversible harm / damage' = tổn hại không thể đảo ngược."],
        ["Rapid mining accelerated the ", "running out completely", " of groundwater.", ["completion", "depletion", "deletion", "devotion"], 1, "'Resource / groundwater depletion' = sự cạn kiệt tài nguyên."],
        ["Companies should replace single-use plastics with ", "naturally breaking down", " alternatives.", ["biodegradable", "biographical", "biological", "bilingual"], 0, "'Biodegradable' = phân hủy sinh học tự nhiên."],
        ["Wildlife ", "careful protection", " requires both funding and community support.", ["conversation", "conservation", "reservation", "observation"], 1, "Cẩn thận lỗi chính tả kinh điển: 'conservation' (bảo tồn) ≠ 'conversation' (hội thoại)."]
      ],
      collocations: [
        ["mitigate", "climate risks", "giảm thiểu rủi ro khí hậu", "Coastal wetlands help mitigate climate risks naturally."],
        ["slash", "carbon emissions", "cắt giảm mạnh khí thải carbon", "Public transit investments slash carbon emissions."],
        ["preserve", "biodiversity", "gìn giữ đa dạng sinh học", "National parks exist to preserve biodiversity."],
        ["shrink", "your carbon footprint", "thu nhỏ dấu chân carbon", "Eating seasonal produce helps shrink your carbon footprint."],
        ["irreversible", "damage", "tổn hại không thể cứu vãn", "We must act before ecosystems suffer irreversible damage."],
        ["circular", "economy", "nền kinh tế tuần hoàn", "Repair-friendly phones support a circular economy."]
      ],
      cloze: [
        ["mitigate", "Quy hoạch đô thị", "Permeable pavements absorb rainwater and ", " street flooding.", "'Mitigate flooding' = giảm nhẹ tình trạng ngập lụt."],
        ["renewable", "Năng lượng sạch", "Investments in ", " power outpaced fossil fuels globally last year.", "'Renewable power' = điện năng tái tạo."],
        ["depletion", "Tài nguyên thiên nhiên", "Unsustainable farming leads to rapid soil ", ".", "'Soil depletion' = sự bạc màu, cạn kiệt dinh dưỡng đất."],
        ["biodiversity", "Hệ sinh thái rừng", "Tropical rainforests shelter more than half of the world's terrestrial ", ".", "'Biodiversity' = sự đa dạng sinh học."],
        ["carbon-neutral", "Cam kết doanh nghiệp", "The logistics firm aims to operate a ", " delivery fleet by 2035.", "'Carbon-neutral fleet' = đội xe giao hàng trung hòa carbon."],
        ["biodegradable", "Vật liệu xanh", "Seaweed-based films offer a ", " wrapper that dissolves safely in soil.", "'Biodegradable wrapper' = bao bì phân hủy sinh học."],
        ["conservation", "Bảo vệ thiên nhiên", "Marine ", " zones allow depleted fish stocks to recover naturally.", "'Marine conservation zones' = khu bảo tồn biển."],
        ["emission", "Giao thông xanh", "Every electric bus reduces urban ", " levels along crowded corridors.", "'Emission levels' = mức độ phát thải khí."],
        ["ecosystem", "Sinh học biển", "Removing a single apex predator can destabilize an entire ", ".", "'Stabilize/destabilize an ecosystem' = làm mất cân bằng hệ sinh thái."],
        ["irreversible", "Cảnh báo khí hậu", "Once a species goes extinct, the loss is completely ", ".", "'Irreversible loss' = mất mát không thể đảo ngược."]
      ],
      scramble: [
        [["Taking trains", "instead of", "short flights", "shrinks your", "carbon footprint."], "Đi tàu hỏa thay vì bay chặng ngắn giúp thu nhỏ dấu chân carbon của bạn.", "Thói quen di chuyển xanh"],
        [["Record-breaking", "floods served as", "a stark", "wake-up call", "for coastal cities."], "Những trận lũ lịch sử là hồi chuông cảnh tỉnh rõ rệt cho các đô thị ven biển.", "Biến đổi khí hậu"],
        [["Planning meals", "ahead is", "the simplest way", "to cut down", "on food waste."], "Lên thực đơn trước là cách đơn giản nhất để giảm lãng phí thực phẩm.", "Lối sống bền vững"],
        [["A circular economy", "designs products", "to be repaired", "rather than", "discarded."], "Kinh tế tuần hoàn thiết kế sản phẩm để sửa chữa thay vì vứt bỏ.", "Tư duy xanh hiện đại"],
        [["Banning plastic straws", "alone is", "just a drop", "in the ocean."], "Chỉ cấm ống hút nhựa đơn lẻ thì chỉ như muối bỏ biển.", "Phản biện chính sách"]
      ],
      spot: [
        ["Nhầm lẫn Conservation / Conversation", ["The", "park", "raises", "funds", "for", "tiger", "conversation", "projects."], 6, ["conservation", "conversations", "conservative", "conserving"], "The park raises funds for tiger conservation projects.", "'Conservation' mới là bảo tồn thiên nhiên; 'conversation' là cuộc trò chuyện."],
        ["Giới từ với Impact", ["Single-use", "plastics", "have", "a", "devastating", "impact", "to", "ocean", "wildlife."], 6, ["on", "for", "at", "with"], "Single-use plastics have a devastating impact on ocean wildlife.", "Danh từ 'impact / effect' đi với giới từ 'ON' ('have an impact on something')."],
        ["Cấu trúc Cause", ["Rising", "ocean", "temperatures", "cause", "coral", "reefs", "bleaching."], 6, ["to bleach.", "bleach.", "bleached.", "for bleaching."], "Rising ocean temperatures cause coral reefs to bleach.", "Cấu trúc chuẩn là 'cause something/somebody TO DO something'."],
        ["Phân biệt Amount / Number", ["A", "huge", "amount", "of", "plastic", "bottles", "end", "up", "in", "landfills."], 2, ["number", "deal", "quantity of a", "lot"], "A huge number of plastic bottles end up in landfills.", "'Bottles' là danh từ đếm được số nhiều nên phải dùng 'number of', không dùng 'amount of'."],
        ["Thì bị động với Must", ["Urgent", "measures", "must", "take", "to", "protect", "endangered", "habitats."], 3, ["be taken", "taking", "been taken", "to be taken"], "Urgent measures must be taken to protect endangered habitats.", "Chủ ngữ 'Urgent measures' (biện pháp) mang nghĩa bị động → dùng 'must be taken'."]
      ]
    },
    {
      day: 12,
      themeVi: "Truyền thông & Phản biện thông tin",
      themeEn: "Media & Information Literacy",
      quote: ["A lie can travel halfway around the world while the truth is putting on its shoes.", "Attributed to Jonathan Swift", "Một lời nói dối có thể đi nửa vòng Trái Đất trong lúc sự thật còn chưa kịp xỏ giày."],
      vocab: [
        ["sensationalize", "/senˈseɪ.ʃən.ə.laɪz/", "verb", "C1", "giật gân hóa, thổi phồng tin tức để câu view", "Từ cực chuẩn để phê bình báo chí lá cải hoặc mạng xã hội.", "Tabloids often sensationalize minor events to drive clicks and outrage.", "Báo lá cải thường giật gân hóa sự việc nhỏ để câu lượt bấm và sự phẫn nộ."],
        ["credibility", "/ˌkred.əˈbɪl.ə.ti/", "noun", "C1", "độ uy tín, sự đáng tin cậy", "Cụm chuẩn: 'establish / lose credibility'.", "Publishing unverified rumors can ruin a journalist's credibility overnight.", "Đăng tin đồn chưa kiểm chứng có thể hủy hoại uy tín nhà báo chỉ sau một đêm."],
        ["verify", "/ˈver.ɪ.faɪ/", "verb", "B2", "xác minh, kiểm chứng tính xác thực", "Động từ cốt lõi trong kỷ nguyên thông tin số.", "Always verify surprising statistics against primary research before sharing.", "Luôn kiểm chứng các số liệu gây sốc với nguồn gốc trước khi chia sẻ."],
        ["propaganda", "/ˌprɒp.əˈɡæn.də/", "noun", "C1", "thông tin tuyên truyền một chiều có chủ đích", "Danh từ không đếm được — không thêm 'a' hay '-s'.", "Media literacy helps citizens distinguish objective reporting from propaganda.", "Hiểu biết truyền thông giúp công dân phân biệt tin khách quan với tuyên truyền."],
        ["misinformation", "/ˌmɪs.ɪn.fəˈmeɪ.ʃən/", "noun", "C1", "thông tin sai lệch (lan truyền dù có thể không cố ý)", "Phân biệt: 'disinformation' là cố tình bịa đặt lừa dối.", "Health misinformation spreads dangerously fast during public emergencies.", "Thông tin sức khỏe sai lệch lan truyền cực nhanh trong tình huống khẩn cấp."],
        ["objective", "/əbˈdʒek.tɪv/", "adj", "B2", "khách quan, dựa trên sự thật không thiên kiến", "Trái nghĩa với 'subjective' (chủ quan).", "True journalists strive to remain objective even when covering emotional topics.", "Nhà báo chân chính nỗ lực giữ sự khách quan ngay cả với chủ đề giàu cảm xúc."],
        ["clickbait", "/ˈklɪk.beɪt/", "noun", "B2", "tiêu đề câu view giật tít", "Danh từ không đếm được cực kỳ quen thuộc ngày nay.", "I unfollowed that channel because every video title felt like cheap clickbait.", "Tôi hủy theo dõi kênh đó vì tiêu đề nào cũng như trò câu view rẻ tiền."],
        ["corroborate", "/kəˈrɒb.ə.reɪt/", "verb", "C1", "xác nhận củng cố thêm (bằng nguồn độc lập khác)", "Từ C1 siêu sang thay cho 'confirm with more proof'.", "Two independent witnesses came forward to corroborate the reporter's findings.", "Hai nhân chứng độc lập đã lên tiếng xác nhận kết quả điều tra của phóng viên."],
        ["biased", "/ˈbaɪ.əst/", "adj", "B2", "thiên vị, phiến diện", "Đi với giới từ 'toward / against'.", "Relying on a single news outlet often leaves readers with a biased perspective.", "Chỉ đọc một nguồn tin duy nhất dễ khiến độc giả có góc nhìn phiến diện."],
        ["editorial", "/ˌed.ɪˈtɔː.ri.əl/", "noun / adj", "C1", "bài xã luận (nêu quan điểm tòa soạn); thuộc biên tập", "Giúp phân biệt giữa bài đưa tin thuần túy và bài bình luận.", "The newspaper published a thoughtful editorial on youth screen time.", "Tờ báo đăng một bài xã luận sâu sắc về thời gian dùng màn hình của giới trẻ."]
      ],
      expressions: [
        ["echo chamber", "Expression", "buồng vang thông tin (chỉ thấy ý kiến giống mình)", "Thuật ngữ thời sự B2–C1 siêu đắt giá về mạng xã hội.", "Social algorithms easily trap users inside an ideological echo chamber.", "Thuật toán mạng xã hội dễ nhốt người dùng trong buồng vang ý thức hệ."],
        ["go viral", "Expression", "lan truyền chóng mặt trên mạng", "Dùng tự nhiên cho video, bài viết hay tin tức.", "Her honest breakdown of housing costs went viral within hours.", "Bài phân tích chân thật về chi phí nhà ở của cô ấy đã lan truyền chóng mặt trong vài giờ."],
        ["fact-check", "Expression", "kiểm tra tính xác thực của thông tin", "Dùng như động từ hoặc danh từ ghép.", "Take thirty seconds to fact-check dramatic quotes before hitting repost.", "Hãy dành ba mươi giây kiểm chứng các câu trích dẫn gây sốc trước khi chia sẻ lại."],
        ["spin a story", "Idiom", "bẻ lái, dẫn dắt câu chuyện theo góc nhìn có lợi cho mình", "Hay dùng trong PR, truyền thông và chính trị.", "Critics accused the spokesperson of trying to spin the story after the recall.", "Giới phê bình cáo buộc người phát ngôn cố bẻ lái dư luận sau đợt thu hồi sản phẩm."],
        ["word of mouth", "Expression", "truyền miệng từ người này sang người khác", "Cụm cực hay trong marketing và truyền thông.", "Despite a tiny ad budget, the indie film succeeded purely through word of mouth.", "Dù ngân sách quảng cáo nhỏ, bộ phim độc lập vẫn thành công nhờ truyền miệng."],
        ["behind the scenes", "Expression", "đằng sau hậu trường, sự thật phía sau ống kính", "Rất tự nhiên khi bàn về mạng xã hội và truyền thông.", "Glossy influencer posts rarely show the hard work happening behind the scenes.", "Những bài đăng lung linh hiếm khi cho thấy sự vất vả đằng sau hậu trường."],
        ["blown out of proportion", "Idiom", "bị thổi phồng quá mức so với thực tế", "Cực chuẩn khi nói về phản ứng thái quá trên mạng.", "A minor scheduling mix-up was blown completely out of proportion online.", "Một sự nhầm lịch nhỏ đã bị thổi phồng quá mức trên mạng."],
        ["in the spotlight", "Expression", "ở tâm điểm chú ý của công chúng", "Dùng cho người nổi tiếng, thương hiệu hoặc sự kiện lớn.", "Suddenly finding yourself in the spotlight comes with intense scrutiny.", "Bất ngờ đứng giữa tâm điểm chú ý đi kèm với sự soi xét rất lớn."],
        ["separate fact from fiction", "Expression", "tách bạch sự thật khỏi điều hư cấu/bịa đặt", "Cụm C1 rất sáng cho chủ đề AI và tin giả.", "With hyper-realistic AI clips, it's getting harder to separate fact from fiction.", "Với các clip AI siêu chân thật, việc phân biệt thật giả ngày càng khó."],
        ["hold someone accountable", "Expression", "buộc ai phải chịu trách nhiệm giải trình", "Cụm mạnh trong báo chí điều tra và quản trị.", "Independent journalism plays a vital role in holding institutions accountable.", "Báo chí độc lập đóng vai trò thiết yếu trong việc giám sát trách nhiệm giải trình."]
      ],
      speaking: [
        [1, "Hãy kiểm chứng thông tin trước khi chia sẻ trên mạng xã hội.", "Always fact-check information before sharing it on social media.", "Make sure to verify information before sharing it online.", ["fact-check", "before sharing"], "Động từ ghép 'fact-check' rất gọn gàng và thời sự."],
        [1, "Sự việc nhỏ đó đã bị thổi phồng quá mức trên mạng.", "That minor incident was blown completely out of proportion online.", "A small incident got blown out of proportion on social media.", ["blown ... out of proportion"], "Idiom cực chuẩn để mô tả tin tức bị làm quá."],
        [2, "Thuật toán mạng xã hội dễ nhốt chúng ta vào buồng vang thông tin đầy thiên kiến.", "Social media algorithms easily trap us in a biased echo chamber.", "Algorithms can easily trap users inside biased echo chambers.", ["echo chamber", "biased"], "'Echo chamber' là từ khóa C1 không thể thiếu khi bàn về mạng xã hội."],
        [2, "Đăng tin đồn chưa xác minh có thể nhanh chóng hủy hoại uy tín của một tờ báo.", "Publishing unverified rumors can quickly destroy a publication's credibility.", "Sharing unverified claims ruins a news outlet's credibility fast.", ["unverified", "credibility"], "Collocation 'ruin/destroy credibility' cực kỳ tự nhiên."],
        [3, "Với sự bùng nổ của video AI và tiêu đề câu view, độc giả cần tư duy phản biện để tách bạch sự thật khỏi điều hư cấu.", "With the rise of AI videos and clickbait headlines, readers need critical thinking to separate fact from fiction.", "Amid growing AI clips and clickbait, audiences must think critically to separate fact from fiction.", ["clickbait", "separate fact from fiction"], "Mở câu bằng 'With the rise of...' rất tự nhiên cho IELTS Speaking Part 3."],
        [3, "Báo chí khách quan cần xác minh chéo bằng nhiều nguồn độc lập thay vì giật gân hóa tin tức để câu lượt xem.", "Objective journalism requires corroborating claims with multiple independent sources rather than sensationalizing news for clicks.", "Truly objective reporters corroborate stories across independent sources instead of sensationalizing headlines.", ["Objective journalism", "corroborating", "sensationalizing"], "Kết hợp 3 động/tính từ C1 sắc nét trong một lập luận hoàn chỉnh."]
      ],
      upgrader: [
        ["Some channels ", "exaggerate dramatically to shock people", " ordinary weather forecasts.", ["sensationalize", "standardize", "socialize", "stabilize"], 0, "'Sensationalize' diễn tả đúng việc giật gân hóa để câu view."],
        ["A second witness stepped forward to ", "confirm and support with extra proof", " her account.", ["collaborate", "corroborate", "celebrate", "calibrate"], 1, "Chú ý phân biệt: 'corroborate' (xác thực củng cố) ≠ 'collaborate' (hợp tác)."],
        ["Repeated errors slowly erode a brand's ", "trustworthiness", ".", ["credibility", "flexibility", "visibility", "mobility"], 0, "'Erode credibility' là collocation C1 cực hay."],
        ["Balanced reporting aims to stay ", "neutral and fact-based", " rather than emotional.", ["subjective", "objective", "selective", "defective"], 1, "'Objective' (khách quan) trái nghĩa với 'subjective' (chủ quan)."],
        ["Critical readers watch out for ", "unfairly one-sided", " language in headlines.", ["based", "biased", "braced", "blessed"], 1, "'Biased language' = ngôn từ mang tính thiên kiến."]
      ],
      collocations: [
        ["erode", "public credibility", "làm xói mòn uy tín công chúng", "Hidden sponsorships quickly erode public credibility."],
        ["corroborate", "a claim", "xác nhận củng cố một tuyên bố", "Editors require two sources to corroborate a claim."],
        ["separate", "fact from fiction", "tách bạch thật giả", "Media training helps teens separate fact from fiction."],
        ["echo", "chamber", "buồng vang thông tin", "Follow diverse writers to escape your echo chamber."],
        ["word", "of mouth", "lan truyền qua truyền miệng", "Great service still grows fastest by word of mouth."],
        ["hold", "someone accountable", "buộc ai chịu trách nhiệm", "Transparent audits help hold platforms accountable."]
      ],
      cloze: [
        ["sensationalize", "Đạo đức báo chí", "Responsible reporters refuse to ", " personal tragedies for higher ratings.", "'Sensationalize tragedies' = giật gân hóa bi kịch."],
        ["credibility", "Xây dựng niềm tin", "Correcting mistakes openly actually strengthens long-term ", ".", "'Strengthen credibility' = củng cố sự đáng tin cậy."],
        ["verify", "Kiểm chứng tin", "Before quoting a viral chart, ", " where the original survey came from.", "'Verify' = xác minh nguồn gốc."],
        ["propaganda", "Phân tích truyền thông", "History lessons teach students how wartime ", " shaped public opinion.", "'Propaganda' = tuyên truyền định hướng dư luận."],
        ["misinformation", "An toàn thông tin", "Platforms introduced warning labels to curb medical ", ".", "'Curb misinformation' = kiềm chế tin sai lệch."],
        ["objective", "Kỹ năng viết", "Try to keep your product review ", " by listing both strengths and flaws.", "'Objective review' = bài đánh giá khách quan."],
        ["clickbait", "Thói quen đọc báo", "I skip headlines promising 'one weird trick' because they are obvious ", ".", "'Obvious clickbait' = kiểu câu view lộ liễu."],
        ["corroborate", "Báo chí điều tra", "Leaked emails helped ", " the whistleblower's testimony.", "'Corroborate testimony' = xác thực lời khai."],
        ["biased", "Tư duy đa chiều", "Reading international sources reminds you how ", " domestic coverage can be.", "'Biased coverage' = cách đưa tin thiên vị."],
        ["editorial", "Báo in & điện tử", "The Sunday ", " argued strongly for investing in public libraries.", "'Editorial' = bài xã luận thể hiện quan điểm tòa soạn."]
      ],
      scramble: [
        [["Social algorithms", "easily trap", "everyday users", "inside an", "echo chamber."], "Thuật toán mạng xã hội dễ nhốt người dùng trong một buồng vang thông tin.", "Mạng xã hội hiện đại"],
        [["Always take", "thirty seconds", "to fact-check", "dramatic headlines", "before sharing."], "Hãy luôn dành ba mươi giây kiểm chứng các tiêu đề gây sốc trước khi chia sẻ.", "Thói quen đọc tin thông minh"],
        [["A minor", "scheduling mix-up", "was blown", "completely out", "of proportion."], "Một sự nhầm lịch nhỏ đã bị thổi phồng hoàn toàn quá mức.", "Bình luận tin tức"],
        [["With realistic", "AI videos,", "it is harder", "to separate fact", "from fiction."], "Với các video AI chân thật, việc tách bạch thật giả ngày càng khó.", "Công nghệ và truyền thông"],
        [["Independent journalism", "plays a", "vital role", "in holding", "leaders accountable."], "Báo chí độc lập đóng vai trò thiết yếu trong việc giám sát trách nhiệm lãnh đạo.", "Vai trò truyền thông"]
      ],
      spot: [
        ["Danh từ không đếm được", ["Social", "media", "is", "flooded", "with", "false", "misinformations", "nowadays."], 6, ["misinformation", "a misinformation", "misinforming", "misinformed"], "Social media is flooded with false misinformation nowadays.", "'Misinformation' (giống 'information') là danh từ không đếm được, không thêm '-s'."],
        ["Giới từ với Accuse", ["Critics", "accused", "the", "outlet", "for", "sensationalizing", "the", "report."], 4, ["of", "about", "with", "on"], "Critics accused the outlet of sensationalizing the report.", "Cấu trúc chuẩn là 'accuse somebody OF doing something'."],
        ["Cấu trúc Despite / Even though", ["Even", "she", "checked", "two", "blogs,", "the", "rumor", "was", "false."], 0, ["Even though", "Despite", "However", "In spite"], "Even though she checked two blogs, the rumor was false.", "'Even' đứng một mình không nối mệnh đề tương phản; phải dùng 'Even though' hoặc 'Although'."],
        ["Phân biệt Biased / Bias", ["That", "article", "seemed", "heavily", "bias", "against", "small", "creators."], 4, ["biased", "biasing", "biases", "biassedly"], "That article seemed heavily biased against small creators.", "Sau động từ nối 'seem' cần tính từ 'biased' (thiên kiến); 'bias' là danh từ."],
        ["Cấu trúc So ... that", ["The", "video", "was", "such", "compelling", "that", "it", "went", "viral", "overnight."], 3, ["so", "too", "very", "quite"], "The video was so compelling that it went viral overnight.", "Trước tính từ đơn lẻ ('compelling') dùng 'SO + adj + that'; 'such' chỉ dùng trước cụm danh từ ('such a compelling video')."]
      ]
    },
    {
      day: 13,
      themeVi: "Du lịch, Trải nghiệm & Văn hóa toàn cầu",
      themeEn: "Travel & Global Culture",
      quote: ["Travel is fatal to prejudice, bigotry, and narrow-mindedness.", "Mark Twain", "Những chuyến đi là liều thuốc hóa giải định kiến và lối suy nghĩ hạn hẹp."],
      vocab: [
        ["itinerary", "/aɪˈtɪn.ər.ər.i/", "noun", "C1", "lịch trình chi tiết của chuyến đi", "Trang trọng và chuẩn xác hơn 'travel plan'.", "We kept our Kyoto itinerary flexible so we could linger in quiet neighborhoods.", "Chúng tôi giữ lịch trình Kyoto linh hoạt để thong thả khám phá các khu phố yên tĩnh."],
        ["authentic", "/ɔːˈθen.tɪk/", "adj", "B2", "chân thật, nguyên bản đúng chất địa phương", "Rất hay dùng khi đánh giá ẩm thực, trải nghiệm du lịch.", "Stepping two streets away from the square leads you to far more authentic eateries.", "Đi xa quảng trường hai dãy phố sẽ đưa bạn đến những quán ăn chuẩn vị địa phương hơn nhiều."],
        ["hospitable", "/hɒsˈpɪt.ə.bəl/", "adj", "C1", "hiếu khách, niềm nở đón tiếp", "Tính từ của 'hospitality' (lòng mến khách).", "Locals in the mountain village were remarkably warm and hospitable to solo hikers.", "Người dân ngôi làng trên núi vô cùng ấm áp và hiếu khách với khách đi bộ một mình."],
        ["cosmopolitan", "/ˌkɒz.məˈpɒl.ɪ.tən/", "adj", "C1", "đa văn hóa, mang tầm vóc quốc tế sôi động", "Mô tả thành phố hội tụ nhiều nền văn hóa (London, Singapore, Toronto).", "Melbourne is a vibrant, cosmopolitan city celebrated for its coffee and arts.", "Melbourne là thành phố đa văn hóa sôi động nổi tiếng với cà phê và nghệ thuật."],
        ["picturesque", "/ˌpɪk.tʃərˈesk/", "adj", "C1", "đẹp như tranh vẽ, thơ mộng cổ kính", "Nâng cấp cực đẹp cho 'very pretty' khi tả phố cổ hoặc ngôi làng.", "Cobbled alleys wind down to a picturesque harbor lined with wooden boats.", "Những con hẻm lát đá uốn lượn xuống bến cảng đẹp như tranh với thuyền gỗ neo đậu."],
        ["unspoiled", "/ʌnˈspɔɪld/", "adj", "C1", "hoang sơ, nguyên vẹn chưa bị thương mại hóa", "Collocation: 'unspoiled beaches / unspoiled countryside'.", "They rented motorbikes to discover unspoiled coves along the central coast.", "Họ thuê xe máy để khám phá những vịnh nhỏ hoang sơ dọc bờ biển miền Trung."],
        ["etiquette", "/ˈet.ɪ.ket/", "noun", "C1", "phép lịch sự, quy tắc ứng xử văn hóa", "Rất hữu ích khi du lịch nước ngoài ('local dining etiquette').", "Learning basic tipping and greeting etiquette shows respect when visiting abroad.", "Tìm hiểu quy tắc chào hỏi và tiền boa cơ bản thể hiện sự tôn trọng khi ra nước ngoài."],
        ["excursion", "/ɪkˈskɜː.ʒən/", "noun", "C1", "chuyến tham quan ngắn ngày (thường trong ngày)", "Cụm: 'go on a day excursion'.", "We booked a guided boat excursion to explore the limestone caves.", "Chúng tôi đặt một chuyến tham quan bằng thuyền có hướng dẫn để khám phá hang đá vôi."],
        ["wanderlust", "/ˈwɒn.də.lʌst/", "noun", "C1", "niềm khao khát xê dịch, đam mê khám phá thế giới", "Từ mượn tiếng Đức cực kỳ giàu cảm xúc trong tiếng Anh hiện đại.", "Scrolling through travel journals always sparks my wanderlust.", "Đọc nhật ký du lịch luôn khơi dậy niềm đam mê xê dịch trong tôi."],
        ["acclimatize", "/əˈklaɪ.mə.taɪz/", "verb", "C1", "làm quen, thích nghi (với khí hậu, độ cao, môi trường mới)", "Anh-Mỹ thường viết 'acclimate'.", "Give yourself a full day to acclimatize before attempting high-altitude treks.", "Hãy cho bản thân trọn một ngày thích nghi trước khi leo núi ở độ cao lớn."]
      ],
      expressions: [
        ["off the beaten track", "Idiom", "nơi ít khách du lịch, tách khỏi lối mòn quen thuộc", "Idiom số 1 khi nói về du lịch khám phá (Mỹ: 'off the beaten path').", "I prefer wandering off the beaten track rather than queuing at tourist traps.", "Tôi thích đi những nơi ít người biết hơn là xếp hàng ở điểm du lịch đông đúc."],
        ["soak up the atmosphere", "Expression", "tận hưởng, đắm chìm vào không khí bản địa", "Cụm cực đẹp cho IELTS Speaking chủ đề du lịch.", "We spent the evening at a riverside café just soaking up the atmosphere.", "Chúng tôi dành buổi tối ở quán cà phê ven sông để tận hưởng trọn bầu không khí."],
        ["travel light", "Expression", "đi du lịch gọn nhẹ, mang ít hành lý", "Tự nhiên hơn hẳn 'bring few bags'.", "Learning to travel light with a single carry-on makes transit effortless.", "Học cách đi gọn nhẹ với một hành lý xách tay giúp việc di chuyển nhẹ tênh."],
        ["culture shock", "Expression", "sốc văn hóa khi tiếp xúc môi trường hoàn toàn mới", "Cụm thiết yếu khi kể trải nghiệm du học hay du lịch xa.", "Experiencing mild culture shock at first is a normal part of living abroad.", "Hơi sốc văn hóa lúc đầu là điều hoàn toàn bình thường khi sống ở nước ngoài."],
        ["live out of a suitcase", "Idiom", "di chuyển liên tục không kịp dỡ hành lý ổn định", "Mô tả lịch trình công tác hoặc du lịch dày đặc.", "After two months of living out of a suitcase, sleeping in my own bed felt heavenly.", "Sau hai tháng nay đây mai đó với chiếc vali, ngủ trên giường mình thật tuyệt."],
        ["a tourist trap", "Expression", "bẫy du lịch (nơi đông đúc, đắt đỏ và thiếu bản sắc)", "Rất tự nhiên khi chia sẻ kinh nghiệm du lịch thông minh.", "Ask local baristas where they eat so you can steer clear of tourist traps.", "Hãy hỏi nhân viên pha chế địa phương xem họ ăn ở đâu để tránh bẫy du lịch."],
        ["hit the road", "Idiom", "lên đường khởi hành", "Thân thiện, giàu năng lượng cho những chuyến road trip.", "Let's grab breakfast early so we can hit the road before rush hour.", "Hãy ăn sáng sớm để lên đường trước giờ cao điểm nhé."],
        ["broaden one's perspective", "Expression", "mở rộng góc nhìn nhân sinh quan", "Rất hợp chủ đề giao thoa văn hóa.", "Staying with host families broadened my perspective far more than luxury resorts.", "Ở cùng gia đình bản xứ mở rộng góc nhìn của tôi hơn nhiều so với resort sang trọng."],
        ["lose track of time", "Expression", "quên cả thời gian vì quá cuốn hút", "Dùng khi mải mê khám phá bảo tàng, phố cổ hay trò chuyện.", "We completely lost track of time exploring the night market.", "Chúng tôi quên bẵng cả thời gian khi mải mê khám phá chợ đêm."],
        ["a home away from home", "Idiom", "một mái nhà thứ hai (nơi ấm cúng thân thuộc dù xa nhà)", "Cách khen khách sạn nhỏ, homestay hoặc thành phố bạn yêu mến.", "The cozy guesthouse quickly felt like a home away from home.", "Nhà nghỉ ấm cúng đó nhanh chóng mang lại cảm giác thân thuộc như nhà mình."]
      ],
      speaking: [
        [1, "Tôi thích đi du lịch gọn nhẹ với chỉ một ba lô xách tay.", "I prefer to travel light with just a single carry-on backpack.", "I like traveling light with only one backpack.", ["travel light", "carry-on"], "'Travel light' tự nhiên hơn nhiều so với 'travel with little luggage'."],
        [1, "Hãy lên đường sớm để tránh kẹt xe nhé.", "Let's hit the road early to avoid traffic.", "We should hit the road early so we beat the traffic.", ["hit the road", "avoid traffic"], "Idiom ngắn gọn và cực kỳ thân thuộc trong giao tiếp."],
        [2, "Tôi thích khám phá những nơi ít khách du lịch để tìm trải nghiệm ẩm thực chân thật.", "I enjoy exploring off the beaten track to find authentic local food.", "I'd rather go off the beaten track in search of authentic cuisine.", ["off the beaten track", "authentic"], "Cặp cụm từ kinh điển ghi điểm cao ở chủ đề Travel."],
        [2, "Tìm hiểu quy tắc ứng xử địa phương thể hiện sự tôn trọng với người dân hiếu khách.", "Learning local etiquette shows respect for hospitable residents.", "Respecting local etiquette is important when visiting hospitable communities.", ["local etiquette", "hospitable"], "Dùng 'etiquette' thay cho 'good manners' nâng chất lượng câu lên C1."],
        [3, "Dù thành phố đa văn hóa này có nhiều bẫy du lịch đông đúc, bạn vẫn dễ dàng tìm thấy những góc phố đẹp như tranh để tận hưởng bầu không khí.", "Although this cosmopolitan city has crowded tourist traps, you can still find picturesque corners to soak up the atmosphere.", "Even though the cosmopolitan hub has its tourist traps, picturesque neighborhoods let you soak up the local atmosphere.", ["cosmopolitan", "tourist traps", "picturesque", "soak up the atmosphere"], "Kết hợp mượt mà tính từ miêu tả C1 với thành ngữ tự nhiên."],
        [3, "Chúng tôi giữ lịch trình linh hoạt để có một ngày thích nghi khí hậu và khám phá những bãi biển hoang sơ dọc đường.", "We kept our itinerary flexible so we had a full day to acclimatize and discover unspoiled beaches along the way.", "Keeping our itinerary open gave us time to acclimatize before exploring unspoiled coastline.", ["itinerary", "acclimatize", "unspoiled"], "Diễn tả trải nghiệm du lịch tinh tế, giàu hình ảnh."]
      ],
      upgrader: [
        ["We wandered through a ", "pretty like a painting", " coastal village at sunset.", ["picturesque", "grotesque", "burlesque", "statuesque"], 0, "'Picturesque' chuyên dùng tả cảnh quan cổ kính đẹp như tranh."],
        ["Toronto is famous for its lively, ", "international and multicultural", " dining scene.", ["metropolitan", "cosmopolitan", "suburban", "provincial"], 1, "'Cosmopolitan' nhấn mạnh sự hội tụ đa văn hóa quốc tế."],
        ["Check our ", "detailed travel schedule", " before booking the train tickets.", ["inventory", "itinerary", "sanctuary", "documentary"], 1, "'Itinerary' là danh từ chuẩn cho lịch trình chuyến đi."],
        ["They sought out ", "untouched and natural", " valleys far from highway noise.", ["unspoiled", "unfolded", "unsettled", "unsolved"], 0, "'Unspoiled' mô tả cảnh đẹp nguyên sơ chưa bị bê tông hóa."],
        ["Travelers should respect temple ", "cultural rules of behavior", " when visiting historic sites.", ["etiquette", "silhouette", "bouquet", "croquette"], 0, "'Etiquette' là quy tắc phép lịch sự trong văn hóa/xã hội."]
      ],
      collocations: [
        ["off the", "beaten track", "xa lối mòn du lịch đông đúc", "We cycled off the beaten track through quiet rice fields."],
        ["soak up", "the atmosphere", "đắm mình tận hưởng không khí", "Sit by the square at dusk and soak up the atmosphere."],
        ["unspoiled", "natural beauty", "vẻ đẹp thiên nhiên hoang sơ", "The national park is prized for its unspoiled natural beauty."],
        ["cultural", "etiquette", "quy tắc ứng xử văn hóa", "A quick read on cultural etiquette prevents awkward moments."],
        ["a tourist", "trap", "điểm du lịch đắt đỏ kém bản sắc", "Skip the overpriced cafes right outside the gate—they're a tourist trap."],
        ["travel", "light", "du lịch hành lý gọn nhẹ", "Packing versatile layers makes it easy to travel light."]
      ],
      cloze: [
        ["itinerary", "Lập kế hoạch du lịch", "Don't cram too many stops into your ", ", or you'll return exhausted.", "'Itinerary' = lịch trình chuyến đi."],
        ["authentic", "Ẩm thực địa phương", "This family-run stall serves the most ", " street noodles in town.", "'Authentic' = đúng chuẩn hương vị nguyên bản."],
        ["hospitable", "Trải nghiệm cộng đồng", "The innkeepers were so ", " that they invited us to share their family dinner.", "'Hospitable' = hiếu khách, nhiệt tình."],
        ["cosmopolitan", "Đô thị toàn cầu", "Living in a ", " hub exposes you to dozens of languages every week.", "'Cosmopolitan hub' = trung tâm đa văn hóa."],
        ["picturesque", "Khám phá châu Âu", "Autumn leaves turned the ", " canal town into a postcard scene.", "'Picturesque' = đẹp thơ mộng như tranh."],
        ["unspoiled", "Du lịch sinh thái", "Strict visitor caps help keep the island's reefs ", ".", "'Keep reefs unspoiled' = giữ rạn san hô nguyên vẹn."],
        ["etiquette", "Văn hóa Nhật Bản", "Bowing slightly and speaking softly on trains are key parts of local ", ".", "'Local etiquette' = phép lịch sự bản địa."],
        ["excursion", "Hoạt động trong ngày", "We joined a morning ", " to a nearby organic tea plantation.", "'Morning excursion' = chuyến tham quan ngắn buổi sáng."],
        ["wanderlust", "Đam mê khám phá", "Even a rainy weekend documentary can awaken my ", ".", "'Awaken wanderlust' = đánh thức niềm khao khát xê dịch."],
        ["acclimatize", "Leo núi độ cao", "Hikers pause at base camp for two days to ", " to the thinner air.", "'Acclimatize to' = thích nghi với khí hậu/môi trường mới."]
      ],
      scramble: [
        [["I prefer", "wandering off", "the beaten track", "rather than", "visiting tourist traps."], "Tôi thích đi những nơi ít người biết hơn là ghé các bẫy du lịch.", "Phong cách du lịch"],
        [["We spent", "the evening", "at a riverside café", "soaking up", "the atmosphere."], "Chúng tôi dành buổi tối ở quán ven sông tận hưởng trọn bầu không khí.", "Kể chuyện chuyến đi"],
        [["Learning to", "travel light", "makes airport transit", "far less", "stressful."], "Học cách du lịch gọn nhẹ giúp việc quá cảnh sân bay đỡ căng thẳng hơn nhiều.", "Mẹo đi lại thông minh"],
        [["The cozy", "mountain guesthouse", "quickly felt like", "a home away", "from home."], "Nhà nghỉ ấm cúng trên núi nhanh chóng mang lại cảm giác như mái nhà thứ hai.", "Đánh giá nơi lưu trú"],
        [["We completely", "lost track", "of time", "exploring the", "lively night market."], "Chúng tôi quên cả thời gian khi mải mê khám phá chợ đêm sôi động.", "Kỷ niệm du lịch"]
      ],
      spot: [
        ["Danh từ không đếm được", ["Traveling", "light", "means", "bringing", "only", "one", "luggage."], 6, ["piece of luggage.", "luggages.", "baggages.", "suitcase of luggages."], "Traveling light means bringing only one piece of luggage.", "'Luggage / baggage' là danh từ không đếm được — dùng 'one piece of luggage' hoặc 'one suitcase'."],
        ["Phân biệt Travel / Trip", ["We", "had", "an", "unforgettable", "travel", "to", "Da", "Nang", "last", "summer."], 4, ["trip", "travels", "voyage by walk", "traveling"], "We had an unforgettable trip to Da Nang last summer.", "'Travel' thường là danh từ không đếm được nói chung; một chuyến đi cụ thể dùng 'a trip' hoặc 'a journey'."],
        ["Giới từ với Arrive", ["Our", "overnight", "train", "arrived", "to", "Hue", "right", "at", "sunrise."], 4, ["in", "into", "onto", "for"], "Our overnight train arrived in Hue right at sunrise.", "Không dùng 'arrive to'. Dùng 'arrive IN + thành phố/quốc gia' và 'arrive AT + địa điểm cụ thể (station/airport)'."],
        ["Cấu trúc Prefer", ["I", "prefer", "exploring", "local", "markets", "than", "visiting", "luxury", "malls."], 5, ["to", "over than", "more than", "instead"], "I prefer exploring local markets to visiting luxury malls.", "Cấu trúc chuẩn là 'prefer V-ing TO V-ing' (hoặc 'would rather V than V')."],
        ["Giới từ với Familiar / Used", ["It", "took", "two", "days", "to", "get", "used", "with", "the", "time", "difference."], 7, ["to", "for", "at", "in"], "It took two days to get used to the time difference.", "Cụm chuẩn là 'get used TO something' (làm quen với điều gì)."]
      ]
    }
  ]);

  // =========================================================================
  // BATCH 2: DAYS 14 – 19
  // =========================================================================
  registerCompactDays([
    {
      day: 14,
      themeVi: "Tâm lý học hành vi & Thói quen",
      themeEn: "Behavioral Psychology & Habits",
      quote: ["We are what we repeatedly do. Excellence, then, is not an act, but a habit.", "Will Durant", "Chúng ta là kết quả của những gì ta làm lặp đi lặp lại. Xuất sắc không phải hành động nhất thời, mà là một thói quen."],
      vocab: [
        ["impulse", "/ˈɪm.pʌls/", "noun", "B2", "sự bốc đồng, thôi thúc nhất thời", "Collocation: 'resist an impulse / impulse buying'.", "Waiting twenty-four hours before checking out helps you resist buying on impulse.", "Chờ 24 giờ trước khi thanh toán giúp bạn kiềm chế thói quen mua sắm bốc đồng."],
        ["intrinsic", "/ɪnˈtrɪn.zɪk/", "adj", "C1", "nội tại, xuất phát từ bản chất bên trong", "Collocation C1 kinh điển: 'intrinsic motivation' (động lực nội tại).", "Intrinsic motivation keeps learners going long after external prizes fade.", "Động lực nội tại giúp người học bền bỉ ngay cả khi phần thưởng bên ngoài không còn."],
        ["reinforce", "/ˌriː.ɪnˈfɔːs/", "verb", "C1", "củng cố, tăng cường (thói quen, niềm tin)", "Rất hay dùng trong tâm lý học: 'positive reinforcement'.", "Tracking a daily streak can powerfully reinforce consistent study habits.", "Theo dõi chuỗi ngày học có thể củng cố mạnh mẽ thói quen tự học đều đặn."],
        ["trigger", "/ˈtrɪɡ.ər/", "noun / verb", "B2", "tác nhân kích hoạt; châm ngòi cho phản xạ", "Khái niệm cốt lõi của vòng lặp thói quen ('habit trigger').", "Leaving a book on your pillow acts as an effortless trigger for evening reading.", "Đặt cuốn sách trên gối là tác nhân kích hoạt tự nhiên cho việc đọc buổi tối."],
        ["complacent", "/kəmˈpleɪ.sənt/", "adj", "C1", "tự mãn, chủ quan ngừng cố gắng", "Sắc thái cảnh báo: 'grow / become complacent'.", "Early success is dangerous if it makes a team grow complacent.", "Thành công sớm sẽ trở nên nguy hiểm nếu khiến đội ngũ sinh ra tự mãn."],
        ["subconscious", "/ˌsʌbˈkɒn.ʃəs/", "adj / noun", "C1", "tiềm thức, diễn ra không chủ đích ý thức", "Cụm: 'subconscious bias / subconscious habits'.", "Many of our daily routines run on subconscious autopilot.", "Nhiều thói quen hằng ngày của chúng ta vận hành tự động theo tiềm thức."],
        ["inertia", "/ɪˈnɜː.ʃə/", "noun", "C1", "sức ỳ tâm lý, quán tính ngại thay đổi", "Từ C1 siêu chuẩn cho cảm giác 'lười khởi động' việc mới.", "Starting for just five minutes is often enough to overcome morning inertia.", "Chỉ cần bắt đầu làm trong năm phút thường đã đủ để vượt qua sức ỳ buổi sáng."],
        ["perseverance", "/ˌpɜː.sɪˈvɪə.rəns/", "noun", "C1", "sự kiên trì bền bỉ vượt qua trở ngại", "Trang trọng và giàu cảm hứng hơn 'not giving up'.", "Language mastery rewards quiet perseverance far more than sporadic cramming.", "Sự thành thạo ngoại ngữ đền đáp sự kiên trì thầm lặng hơn hẳn việc học nhồi nhét."],
        ["gratification", "/ˌɡræt.ɪ.fɪˈkeɪ.ʃən/", "noun", "C1", "sự thỏa mãn tức thời / trì hoãn sự thỏa mãn", "Cụm nổi tiếng: 'delayed gratification' vs 'instant gratification'.", "Short-form video apps train our brains to crave instant gratification.", "Các ứng dụng video ngắn rèn não ta khao khát sự thỏa mãn tức thì."],
        ["conditioning", "/kənˈdɪʃ.ən.ɪŋ/", "noun", "C1", "sự điều kiện hóa, hình thành phản xạ qua lặp lại", "Thuật ngữ tâm lý học hành vi rất tự nhiên ở C1.", "Years of social conditioning shape how we react to criticism.", "Nhiều năm chịu tác động xã hội định hình cách ta phản ứng trước lời phê bình."]
      ],
      expressions: [
        ["old habits die hard", "Idiom", "thói quen cũ rất khó bỏ", "Thành ngữ cực phổ biến khi nói về hành vi con người.", "I switched to a healthier desk setup, though old habits die hard when I'm tired.", "Tôi đổi sang góc làm việc lành mạnh hơn, nhưng lúc mệt thói quen cũ vẫn khó bỏ."],
        ["creature of habit", "Idiom", "người sống rất nề nếp, quen theo lệ cũ", "Dùng nhẹ nhàng, hài hước khi tự tả bản thân.", "I'm a total creature of habit—I order the exact same black coffee every morning.", "Tôi đúng kiểu người theo thói quen—sáng nào cũng gọi đúng một ly cà phê đen."],
        ["second nature", "Idiom", "trở thành bản năng thứ hai (làm thuần thục không cần nghĩ)", "Cực đẹp khi nói về kết quả luyện tập đều đặn.", "After three months of daily speaking, thinking in English became second nature.", "Sau ba tháng luyện nói hàng ngày, suy nghĩ bằng tiếng Anh đã trở thành phản xạ tự nhiên."],
        ["kick a habit", "Idiom", "cai bỏ hẳn một thói quen xấu", "Tự nhiên hơn hẳn 'stop a bad habit'.", "Replacing late-night scrolling with audio books helped me kick the habit.", "Thay lướt điện thoại khuya bằng sách nói giúp tôi bỏ hẳn thói quen xấu đó."],
        ["on autopilot", "Expression", "làm việc theo quán tính máy móc không để tâm", "Dùng khi nói về thói quen vô thức.", "I drove home completely on autopilot and barely remembered passing the bridge.", "Tôi lái xe về nhà hoàn toàn theo quán tính, hầu như không nhớ lúc qua cầu."],
        ["out of sight, out of mind", "Idiom", "xa mặt cách lòng; khuất mắt thì quên ngay", "Mẹo tâm lý tuyệt vời để tránh cám dỗ (đặt điện thoại phòng khác).", "Put snacks on the top shelf—out of sight, out of mind really works.", "Cất đồ ăn vặt lên kệ cao nhất—khuất mắt thì đỡ thèm thực sự hiệu quả."],
        ["snowball effect", "Expression", "hiệu ứng quả cầu tuyết (càng lăn càng lớn nhanh)", "Dùng cho cả thói quen tốt tích lũy lẫn rắc rối nhân lên.", "Small daily wins create a snowball effect of confidence.", "Những chiến thắng nhỏ mỗi ngày tạo ra hiệu ứng quả cầu tuyết cho sự tự tin."],
        ["in the zone", "Expression", "đang vào guồng tập trung cao độ (trạng thái dòng chảy)", "Cách nói cực chuẩn bản xứ cho trạng thái 'flow'.", "Once I put on instrumental music and mute Slack, I get in the zone within ten minutes.", "Mỗi khi bật nhạc không lời và tắt thông báo, tôi vào guồng tập trung chỉ sau mười phút."],
        ["break the cycle", "Expression", "phá vỡ vòng luẩn quẩn", "Rất mạnh khi nói về vượt qua trì hoãn hoặc căng thẳng.", "Going to bed thirty minutes earlier helped break the cycle of afternoon fatigue.", "Đi ngủ sớm hơn ba mươi phút giúp phá vỡ vòng luẩn quẩn mệt mỏi buổi chiều."],
        ["willpower alone isn't enough", "Expression", "chỉ dựa vào ý chí suông là không đủ", "Câu nói phổ biến trong sách tâm lý học thói quen.", "Design your environment wisely, because willpower alone isn't enough on exhausting days.", "Hãy thiết kế môi trường xung quanh khéo léo, vì những ngày mệt mỏi ý chí suông không đủ đâu."]
      ],
      speaking: [
        [1, "Thói quen cũ đúng là rất khó bỏ.", "Old habits really do die hard.", "It's true that old habits die hard.", ["Old habits", "die hard"], "Thêm 'really do' để nhấn mạnh cảm xúc tự nhiên như người bản xứ."],
        [1, "Sau vài tháng luyện đều đặn, việc nói tiếng Anh sẽ trở thành phản xạ tự nhiên.", "After a few months of steady practice, speaking English becomes second nature.", "With a few months of daily practice, English will become second nature.", ["steady practice", "second nature"], "'Become second nature' cực đắt giá cho mục tiêu học kỹ năng."],
        [2, "Ứng dụng video ngắn khiến não chúng ta nghiện sự thỏa mãn tức thì.", "Short-form video apps train our brains to crave instant gratification.", "Short videos condition our minds to expect instant gratification.", ["crave", "instant gratification"], "Cụm 'crave instant gratification' chuẩn văn phong phân tích tâm lý C1."],
        [2, "Chỉ cần bắt tay vào làm năm phút là đủ để vượt qua sức ỳ buổi sáng.", "Starting for just five minutes is enough to overcome morning inertia.", "Working for five minutes helps you break through morning inertia.", ["overcome", "inertia"], "Từ 'inertia' (sức ỳ) sắc sảo hơn nhiều so với 'laziness'."],
        [3, "Động lực nội tại và sự kiên trì thầm lặng sẽ củng cố thói quen bền vững hơn nhiều so với việc chỉ dựa vào ý chí nhất thời.", "Intrinsic motivation and quiet perseverance reinforce lasting habits far better than relying on fleeting willpower.", "Intrinsic motivation paired with steady perseverance reinforces habits much better than sheer willpower alone.", ["Intrinsic motivation", "perseverance", "reinforce"], "Ghép 3 từ khóa tâm lý học C1 tạo lập luận cực chặt chẽ."],
        [3, "Nếu ta thay đổi tác nhân kích hoạt quanh mình, ta có thể phá vỡ vòng luẩn quẩn trì hoãn và tạo ra hiệu ứng quả cầu tuyết tích cực.", "If we redesign the triggers around us, we can break the cycle of procrastination and spark a positive snowball effect.", "By reshaping our daily triggers, we can break the cycle of delay and build a positive snowball effect.", ["triggers", "break the cycle", "snowball effect"], "Diễn tả tư duy thiết kế thói quen hiện đại cực mượt."]
      ],
      upgrader: [
        ["True curiosity provides ", "coming from inside yourself", " motivation to keep learning.", ["external", "intrinsic", "exotic", "eccentric"], 1, "'Intrinsic motivation' = động lực xuất phát từ bên trong."],
        ["Success can make athletes ", "too satisfied and careless", " if they stop pushing.", ["compliant", "complacent", "compatible", "competent"], 1, "Cẩn thận 'complacent' (tự mãn) ≠ 'compliant' (tuân thủ)."],
        ["Small rewards help ", "make stronger", " newly formed study habits.", ["reinforce", "enforce", "reverse", "rehearse"], 0, "'Reinforce habits' = củng cố thói quen."],
        ["Long-term investing requires practicing ", "waiting for a bigger reward later", ".", ["instant luck", "delayed gratification", "quick satisfaction", "slow relief"], 1, "'Delayed gratification' là thuật ngữ tâm lý học kinh điển."],
        ["Taking the very first tiny step breaks mental ", "heavy resistance to starting", ".", ["criteria", "inertia", "hysteria", "bacteria"], 1, "'Mental inertia' = sức ỳ tâm lý."]
      ],
      collocations: [
        ["intrinsic", "motivation", "động lực nội tại", "Autonomy and purpose fuel intrinsic motivation."],
        ["delayed", "gratification", "trì hoãn sự thỏa mãn tức thời", "Saving for big goals builds delayed gratification."],
        ["become", "second nature", "trở thành phản xạ tự nhiên", "Touch typing soon becomes second nature."],
        ["break", "the cycle", "phá vỡ vòng luẩn quẩn", "A morning walk helped break the cycle of late nights."],
        ["snowball", "effect", "hiệu ứng quả cầu tuyết", "Tiny improvements trigger a powerful snowball effect."],
        ["resist", "an impulse", "kiềm chế sự bốc đồng", "Pause and breathe to resist an impulse purchase."]
      ],
      cloze: [
        ["impulse", "Tài chính hành vi", "Delete saved credit cards from shopping apps to curb ", " spending.", "'Impulse spending' = chi tiêu bốc đồng."],
        ["intrinsic", "Động lực học tập", "Students driven by ", " curiosity explore topics far beyond the exam.", "'Intrinsic curiosity' = sự tò mò nội tại."],
        ["reinforce", "Xây dựng thói quen", "Celebrating tiny milestones will ", " the neural pathways of a new habit.", "'Reinforce' = củng cố mạnh mẽ thêm."],
        ["trigger", "Tâm lý thói quen", "Noticing what stress ", " makes you snack helps you respond calmly.", "'Trigger' = tác nhân châm ngòi hành vi."],
        ["complacent", "Phát triển bản thân", "Even market leaders fall behind the moment they become ", ".", "'Become complacent' = trở nên tự mãn, chủ quan."],
        ["subconscious", "Tâm trí con người", "Much of our body language sends ", " signals without us realizing it.", "'Subconscious signals' = tín hiệu thuộc tiềm thức."],
        ["inertia", "Vượt qua trì hoãn", "Once you break initial ", ", finishing the rest of the task feels easy.", "'Break initial inertia' = vượt qua sức ỳ ban đầu."],
        ["perseverance", "Hành trình C1", "Quiet daily ", " beats sudden bursts of motivation every single time.", "'Perseverance' = sự bền bỉ kiên trì."],
        ["gratification", "Kỷ luật cá nhân", "Learning an instrument teaches patience in an era of instant ", ".", "'Instant gratification' = thỏa mãn tức thì."],
        ["conditioning", "Tâm lý học", "Early cultural ", " influences how openly people express disagreement.", "'Cultural conditioning' = sự định hình phản xạ bởi văn hóa."]
      ],
      scramble: [
        [["After three months", "of daily speaking,", "thinking in English", "became", "second nature."], "Sau ba tháng luyện nói hàng ngày, suy nghĩ bằng tiếng Anh đã thành bản năng tự nhiên.", "Thành quả luyện tập"],
        [["Design your", "environment wisely,", "because willpower", "alone is", "rarely enough."], "Hãy thiết kế môi trường khôn ngoan, vì chỉ ý chí suông hiếm khi đủ.", "Bí quyết giữ thói quen"],
        [["Small daily wins", "gradually create", "a powerful", "snowball effect", "of confidence."], "Những thắng lợi nhỏ mỗi ngày dần tạo hiệu ứng quả cầu tuyết cho sự tự tin.", "Tâm lý tích cực"],
        [["Put distractions", "in another room—", "out of sight,", "out of mind", "truly works."], "Hãy để thứ gây xao nhãng sang phòng khác—khuất mắt thì đỡ nhớ thực sự hiệu quả.", "Tối ưu sự tập trung"],
        [["Going to bed", "earlier helped me", "break the cycle", "of morning", "exhaustion."], "Đi ngủ sớm hơn giúp tôi phá vỡ vòng luẩn quẩn mệt mỏi buổi sáng.", "Cải thiện nếp sống"]
      ],
      spot: [
        ["Cấu trúc Avoid", ["To", "kick", "the", "habit,", "avoid", "to check", "your", "phone", "in", "bed."], 5, ["checking", "check", "for checking", "checked"], "To kick the habit, avoid checking your phone in bed.", "Động từ 'avoid' luôn đi với V-ing ('avoid checking'), không dùng 'to V'."],
        ["Phân biệt Habit / Custom", ["Checking", "news", "before", "breakfast", "has", "become", "a", "daily", "custom", "for", "me."], 8, ["habit", "tradition", "rituals", "customer"], "Checking news before breakfast has become a daily habit for me.", "'Habit' là thói quen cá nhân; 'custom' là phong tục tập quán của một xã hội/cộng đồng."],
        ["Giới từ với Addicted", ["Many", "teens", "feel", "addicted", "with", "short-form", "scrolling", "apps."], 4, ["to", "on", "for", "by"], "Many teens feel addicted to short-form scrolling apps.", "Cụm chuẩn là 'be addicted TO something'."],
        ["Cấu trúc Stop V-ing vs To V", ["He", "finally", "stopped", "to drink", "energy", "drinks", "after", "midnight."], 3, ["drinking", "drink", "for drinking", "drank"], "He finally stopped drinking energy drinks after midnight.", "'Stop + V-ing' = bỏ hẳn việc đang làm; 'stop to V' = dừng lại để làm việc khác."],
        ["Chủ ngữ số ít", ["Building", "sustainable", "daily", "habits", "require", "patience", "and", "clarity."], 4, ["requires", "requiring", "are requiring", "have required"], "Building sustainable daily habits requires patience and clarity.", "Chủ ngữ là cụm danh động từ 'Building...' (số ít) nên động từ chia số ít ('requires')."]
      ]
    },
    {
      day: 15,
      themeVi: "Khởi nghiệp & Chiến lược kinh doanh",
      themeEn: "Entrepreneurship & Strategy",
      quote: ["Strategy is about making choices, trade-offs; it's about deliberately choosing to be different.", "Michael Porter", "Chiến lược là nghệ thuật lựa chọn và đánh đổi; là chủ đích chọn cách trở nên khác biệt."],
      vocab: [
        ["viable", "/ˈvaɪ.ə.bəl/", "adj", "C1", "có khả năng tồn tại và phát triển bền vững (về kinh doanh)", "Collocation vàng: 'a commercially viable product / MVP (minimum viable product)'.", "Before scaling up, test whether the idea is commercially viable.", "Trước khi mở rộng, hãy kiểm chứng xem ý tưởng có khả thi thương mại không."],
        ["niche", "/niːʃ/", "noun / adj", "C1", "thị trường ngách chuyên biệt", "Dùng nhiều trong khởi nghiệp: 'carve out a niche'.", "Focusing on a tiny niche lets small startups outshine giant competitors.", "Tập trung vào một thị trường ngách nhỏ giúp startup vượt mặt các ông lớn."],
        ["traction", "/ˈtræk.ʃən/", "noun", "C1", "lực đẩy tăng trưởng ban đầu, sức hút thực tế với thị trường", "Collocation: 'gain traction' (bắt đầu được đón nhận mạnh).", "The productivity app gained rapid traction among freelance designers.", "Ứng dụng năng suất nhanh chóng tạo được sức hút với giới thiết kế tự do."],
        ["pivot", "/ˈpɪv.ət/", "verb / noun", "C1", "chuyển hướng chiến lược nhanh chóng dựa trên phản hồi thị trường", "Từ khóa kinh điển của giới khởi nghiệp công nghệ.", "When B2C growth slowed, the founders decided to pivot toward enterprise clients.", "Khi mảng khách lẻ chậm lại, các nhà sáng lập chuyển hướng sang khách doanh nghiệp."],
        ["monetize", "/ˈmʌn.ɪ.taɪz/", "verb", "C1", "chuyển hóa thành doanh thu, kiếm tiền từ sản phẩm/nội dung", "Cực thông dụng cho nền tảng số và nhà sáng tạo.", "Many popular platforms attract millions of users yet struggle to monetize cleanly.", "Nhiều nền tảng hút hàng triệu người dùng nhưng lại chật vật tạo doanh thu bền vững."],
        ["agile", "/ˈædʒ.aɪl/", "adj", "C1", "linh hoạt, nhanh nhạy thích ứng với thay đổi", "Dùng cho cả phương pháp phát triển phần mềm lẫn tư duy tổ chức.", "Small teams stay competitive by remaining agile and listening closely to customers.", "Nhóm nhỏ giữ sức cạnh tranh nhờ linh hoạt và lắng nghe sát sao khách hàng."],
        ["benchmark", "/ˈbentʃ.mɑːk/", "noun / verb", "C1", "chuẩn mực đối chiếu, thước đo tiêu chuẩn ngành", "Cụm: 'set a new benchmark for quality'.", "Their customer support speed set a new benchmark for the entire industry.", "Tốc độ hỗ trợ khách hàng của họ đã lập nên chuẩn mực mới cho cả ngành."],
        ["competitive", "/kəmˈpet.ɪ.tɪv/", "adj", "B2", "có sức cạnh tranh cao", "Collocation: 'competitive edge / competitive advantage'.", "Deep local knowledge gives boutique agencies a clear competitive edge.", "Sự am hiểu bản địa sâu sắc mang lại lợi thế cạnh tranh rõ rệt cho các agency nhỏ."],
        ["synergy", "/ˈsɪn.ə.dʒi/", "noun", "C1", "sức mạnh cộng hưởng (1 + 1 > 2)", "Dùng khi hai sản phẩm hoặc tập thể kết hợp tạo giá trị vượt trội.", "Combining hardware sensors with smart analytics created tremendous synergy.", "Kết hợp cảm biến phần cứng với phân tích thông minh tạo sức mạnh cộng hưởng lớn."],
        ["bootstrapping", "/ˈbuːt.stræp.ɪŋ/", "noun", "C1", "tự lực khởi nghiệp bằng vốn tự thân, không gọi vốn ngoài", "Thuật ngữ thực chiến rất được nể trọng trong giới founder.", "Bootstrapping forced the team to focus on real paying customers from day one.", "Tự lực bằng vốn tự thân buộc nhóm tập trung vào khách trả tiền ngay từ ngày đầu."]
      ],
      expressions: [
        ["from scratch", "Expression", "từ con số không, xây dựng lại hoàn toàn từ đầu", "Rất tự nhiên trong cả kinh doanh lẫn lập trình, nấu ăn.", "They built an international software studio completely from scratch.", "Họ xây dựng một studio phần mềm quốc tế hoàn toàn từ con số không."],
        ["carve out a niche", "Idiom", "tạo dựng chỗ đứng vững chắc ở một phân khúc ngách", "Cụm C1 siêu ấn tượng trong phân tích chiến lược.", "By specializing in eco-friendly packaging, the brand carved out a loyal niche.", "Nhờ chuyên sâu về bao bì xanh, thương hiệu đã tạo được phân khúc ngách trung thành."],
        ["test the waters", "Idiom", "thăm dò thị trường trước khi đầu tư lớn", "Cực kỳ thực tế khi ra mắt sản phẩm thử nghiệm.", "We launched a small pop-up shop to test the waters before signing a five-year lease.", "Chúng tôi mở cửa hàng tạm để thăm dò thị trường trước khi ký hợp đồng năm năm."],
        ["scale up", "Phrasal Verb", "mở rộng quy mô sản xuất/vận hành nhanh chóng", "Động từ thiết yếu khi startup bước sang giai đoạn tăng trưởng.", "Once unit economics look healthy, we'll be ready to scale up regionally.", "Khi hiệu quả đơn vị ổn định, ta sẽ sẵn sàng mở rộng quy mô toàn khu vực."],
        ["value proposition", "Expression", "giá trị cốt lõi thuyết phục khách hàng chọn bạn", "Thuật ngữ kinh doanh chuẩn mực ở trình độ B2–C1.", "Your landing page should communicate your value proposition within five seconds.", "Trang đích cần truyền tải rõ giá trị cốt lõi trong vòng năm giây đầu."],
        ["stay lean", "Expression", "giữ bộ máy tinh gọn, tránh phình to lãng phí", "Rất phổ biến trong văn hóa khởi nghiệp hiện đại.", "Staying lean allowed the business to stay profitable during the market downturn.", "Giữ bộ máy tinh gọn giúp doanh nghiệp vẫn có lãi trong giai đoạn suy thoái."],
        ["go the extra mile", "Idiom", "nỗ lực vượt kỳ vọng để tạo trải nghiệm xuất sắc", "Cụm vàng trong dịch vụ khách hàng và sự nghiệp.", "Startups win lifelong fans when they consistently go the extra mile on support.", "Startup có được khách hàng trung thành khi luôn nỗ lực vượt kỳ vọng trong khâu hỗ trợ."],
        ["cash flow", "Expression", "dòng tiền ra vào của doanh nghiệp", "Khái niệm sống còn trong kinh doanh.", "Even profitable companies can fail if they mismanage short-term cash flow.", "Ngay cả công ty có lãi vẫn có thể sụp đổ nếu quản lý kém dòng tiền ngắn hạn."],
        ["level the playing field", "Idiom", "tạo sân chơi công bằng cho các bên nhỏ hơn", "Dùng rất hay khi nói về công nghệ giúp doanh nghiệp nhỏ cạnh tranh.", "Modern cloud tools have leveled the playing field for independent creators.", "Công cụ đám mây hiện đại đã tạo sân chơi công bằng cho các nhà sáng tạo độc lập."],
        ["move the needle", "Idiom", "tạo ra tác động đáng kể, xoay chuyển rõ rệt kết quả", "Cụm C1 cực kỳ 'chất' trong họp chiến lược tăng trưởng.", "Focus on the two initiatives that will genuinely move the needle this quarter.", "Hãy tập trung vào hai sáng kiến thực sự tạo đột phá rõ rệt trong quý này."]
      ],
      speaking: [
        [1, "Chúng tôi muốn tung bản thử nghiệm nhỏ để thăm dò thị trường trước.", "We want to launch a small pilot to test the waters first.", "Let's release a small version to test the waters first.", ["pilot", "test the waters"], "'Test the waters' tự nhiên hơn hẳn 'try to see if customers like it'."],
        [1, "Họ đã xây dựng cả thương hiệu này hoàn toàn từ con số không.", "They built this entire brand completely from scratch.", "They built the whole brand from scratch.", ["from scratch"], "Cụm gọn gàng, giàu cảm xúc ngưỡng mộ."],
        [2, "Tập trung vào một phân khúc ngách giúp doanh nghiệp nhỏ tạo lợi thế cạnh tranh rõ rệt.", "Carving out a niche gives small businesses a clear competitive edge.", "Focusing on a specific niche gives small firms a distinct competitive edge.", ["Carving out a niche", "competitive edge"], "Ghép 2 cụm kinh doanh C1 cực kỳ chuyên nghiệp."],
        [2, "Giữ bộ máy tinh gọn và linh hoạt giúp startup nhanh chóng chuyển hướng khi cần.", "Staying lean and agile allows startups to pivot quickly when needed.", "Being lean and agile helps startups pivot rapidly if market demand shifts.", ["Staying lean", "agile", "pivot"], "Chuỗi 3 từ khóa chiến lược khởi nghiệp rất sắc sảo."],
        [3, "Trước khi mở rộng quy mô, người sáng lập phải kiểm chứng sản phẩm có khả thi thương mại và tạo ra dòng tiền lành mạnh hay không.", "Before scaling up, founders must verify whether the product is commercially viable and generates healthy cash flow.", "Founders should prove commercial viability and healthy cash flow prior to scaling up.", ["scaling up", "commercially viable", "cash flow"], "Câu phân tích kinh doanh chặt chẽ chuẩn trình độ C1."],
        [3, "Thay vì làm mọi việc cùng lúc, hãy tập trung vào những cải tiến thực sự tạo đột phá và lập nên chuẩn mực mới cho khách hàng.", "Instead of chasing everything at once, focus on improvements that truly move the needle and set a new benchmark for customers.", "Rather than spreading thin, prioritize initiatives that move the needle and set a new benchmark.", ["move the needle", "set a new benchmark"], "Hai thành ngữ chiến lược giúp bài nói nghe như lãnh đạo thực thụ."]
      ],
      upgrader: [
        ["The team decided to ", "quickly change business direction", " after analyzing user interviews.", ["pivot", "pilot", "prohibit", "predict"], 0, "'Pivot' là thuật ngữ chuẩn xác nhất cho chuyển hướng chiến lược."],
        ["Their onboarding flow ", "started gaining strong customer interest", " within weeks of launch.", ["gained traction", "got friction", "made fraction", "took action"], 0, "'Gain traction' = bắt đầu tạo được đà hút thị trường."],
        ["Is this subscription model ", "able to survive and succeed financially", " in emerging markets?", ["visible", "viable", "verbal", "visual"], 1, "'Commercially viable' = khả thi và bền vững về mặt kinh doanh."],
        ["Their design quality set a new ", "standard for comparison", " across the sector.", ["bookmark", "benchmark", "trademark", "hallmark"], 1, "'Set a benchmark' = thiết lập tiêu chuẩn đối chiếu cho cả ngành."],
        ["Remaining ", "quick to adapt and flexible", " matters more than sheer company size.", ["fragile", "agile", "hostile", "sterile"], 1, "'Agile' = nhanh nhẹn, linh hoạt thích ứng."]
      ],
      collocations: [
        ["carve out", "a loyal niche", "tạo dựng thị trường ngách trung thành", "Specialty roasters carved out a loyal niche online."],
        ["gain", "rapid traction", "nhanh chóng tạo sức hút tăng trưởng", "The lightweight tool gained rapid traction on product forums."],
        ["set", "a new benchmark", "lập nên chuẩn mực mới", "Fast refunds set a new benchmark for e-commerce trust."],
        ["test", "the waters", "thăm dò thị trường", "Offer a pre-order campaign to test the waters safely."],
        ["level", "the playing field", "tạo sân chơi công bằng", "Open APIs help level the playing field for indie developers."],
        ["move", "the needle", "tạo tác động xoay chuyển rõ rệt", "Cut busywork and prioritize projects that move the needle."]
      ],
      cloze: [
        ["viable", "Khởi nghiệp tinh gọn", "Always confirm you have a ", " business model before renting a huge office.", "'Viable business model' = mô hình kinh doanh khả thi bền vững."],
        ["niche", "Chiến lược thương hiệu", "Rather than selling generic shoes, they targeted a ", " market of trail runners.", "'Niche market' = thị trường ngách."],
        ["traction", "Gọi vốn vòng hạt giống", "Investors loved seeing early ", " with zero paid advertising.", "'Early traction' = lực hút người dùng sớm."],
        ["pivot", "Thích ứng thị trường", "Sometimes a bold ", " saves a company whose first product missed the mark.", "'Bold pivot' = cú chuyển hướng táo bạo."],
        ["monetize", "Kinh tế sáng tạo", "Independent writers now ", " newsletters through reader memberships.", "'Monetize' = tạo doanh thu từ nội dung/sản phẩm."],
        ["agile", "Vận hành hiện đại", "An ", " organization experiments weekly instead of waiting for annual plans.", "'Agile organization' = tổ chức linh hoạt."],
        ["benchmark", "Đo lường hiệu quả", "We compare our conversion rate against the industry ", " every quarter.", "'Industry benchmark' = chuẩn mực trung bình của ngành."],
        ["competitive", "Phân tích đối thủ", "Transparent pricing gave the startup a strong ", " edge.", "'Competitive edge' = lợi thế cạnh tranh."],
        ["synergy", "Sáp nhập chiến lược", "The merger succeeded because both product lines had genuine ", ".", "'Genuine synergy' = sự cộng hưởng giá trị thực sự."],
        ["bootstrapping", "Tài chính khởi nghiệp", "By ", " for the first two years, the founders kept full ownership of the firm.", "'Bootstrapping' = khởi nghiệp bằng nguồn vốn tự có."]
      ],
      scramble: [
        [["Before scaling up,", "founders must test", "whether the idea", "is commercially", "viable."], "Trước khi mở rộng quy mô, người sáng lập phải kiểm chứng ý tưởng có khả thi thương mại không.", "Nguyên tắc khởi nghiệp"],
        [["Modern cloud tools", "have leveled", "the playing field", "for small", "independent teams."], "Công cụ đám mây hiện đại đã tạo sân chơi công bằng cho các nhóm nhỏ độc lập.", "Lợi thế công nghệ"],
        [["Focus on", "the two projects", "that will genuinely", "move the needle", "this quarter."], "Hãy tập trung vào hai dự án thực sự tạo đột phá trong quý này.", "Ưu tiên chiến lược"],
        [["Startups win", "lifelong fans", "when they consistently", "go the extra", "mile."], "Startup chiếm trọn trái tim khách hàng khi luôn nỗ lực vượt kỳ vọng.", "Chăm sóc khách hàng"],
        [["We launched", "a small pilot", "to test the waters", "before expanding", "nationwide."], "Chúng tôi chạy thử một chương trình nhỏ để thăm dò thị trường trước khi mở rộng toàn quốc.", "Quản trị rủi ro"]
      ],
      spot: [
        ["Giới từ với Focus", ["Small", "teams", "succeed", "when", "they", "focus", "in", "a", "clear", "niche."], 6, ["on", "at", "to", "for"], "Small teams succeed when they focus on a clear niche.", "Động từ 'focus' luôn đi với giới từ 'ON' ('focus on something')."],
        ["Cấu trúc Despite", ["Despite", "having", "a", "small", "budget,", "but", "they", "gained", "rapid", "traction."], 5, ["(bỏ 'but') they", "however they", "yet they", "still they"], "Despite having a small budget, they gained rapid traction.", "KHÔNG dùng đồng thời 'Despite / Although' và 'but' trong cùng một câu!"],
        ["Phân biệt Lend / Borrow", ["The", "angel", "investor", "agreed", "to", "borrow", "the", "startup", "seed", "capital."], 5, ["lend", "borrowing", "lent", "loaned to borrow"], "The angel investor agreed to lend the startup seed capital.", "'Lend someone something' = cho ai vay; 'borrow something from someone' = vay mượn từ ai."],
        ["Cấu trúc Allow", ["Bootstrapping", "allowed", "the", "founders", "keeping", "full", "creative", "control."], 4, ["to keep", "keep", "kept", "for keeping"], "Bootstrapping allowed the founders to keep full creative control.", "Cấu trúc chủ động là 'allow somebody TO DO something'."],
        ["Số nhiều với Every", ["Every", "successful", "startups", "listens", "obsessively", "to", "early", "customer", "feedback."], 2, ["startup", "startups'", "the startup", "of startups"], "Every successful startup listens obsessively to early customer feedback.", "Sau 'Every' danh từ đếm được luôn ở dạng SỐ ÍT ('Every successful startup')."]
      ]
    },
    {
      day: 16,
      themeVi: "Nghệ thuật, Sáng tạo & Thiết kế",
      themeEn: "Art, Creativity & Design",
      quote: ["Simplicity is the ultimate sophistication.", "Attributed to Leonardo da Vinci", "Sự giản dị tinh tế chính là đỉnh cao của sự sang trọng."],
      vocab: [
        ["aesthetic", "/iːsˈθet.ɪk/", "adj / noun", "C1", "thuộc về thẩm mỹ; phong cách thẩm mỹ", "Từ cốt lõi khi bình luận thiết kế, kiến trúc, nghệ thuật.", "The café's warm wood aesthetic immediately puts visitors at ease.", "Phong cách thẩm mỹ gỗ ấm áp của quán cà phê lập tức khiến khách thấy dễ chịu."],
        ["minimalist", "/ˈmɪn.ɪ.məl.ɪst/", "adj / noun", "B2", "tối giản, lược bỏ chi tiết thừa để tôn vẻ tinh tế", "Cực phổ biến trong UI/UX, nội thất và lối sống.", "A minimalist layout guides the reader's eye straight to what matters.", "Bố cục tối giản dẫn ánh nhìn người đọc thẳng tới nội dung quan trọng."],
        ["evocative", "/ɪˈvɒk.ə.tɪv/", "adj", "C1", "giàu sức gợi cảm xúc, khơi gợi ký ức sống động", "Nâng cấp cực đẹp cho 'emotional / touching' khi khen phim, nhạc, văn.", "The film's evocative soundtrack lingered in my mind for days.", "Nhạc phim giàu sức gợi cảm xúc ấy vẫn vương vấn trong tâm trí tôi nhiều ngày liền."],
        ["craftsmanship", "/ˈkrɑːfts.mən.ʃɪp/", "noun", "C1", "tay nghề thủ công tinh xảo, sự trau chuốt tỉ mỉ", "Khen ngợi độ hoàn thiện xuất sắc của sản phẩm hoặc tác phẩm.", "Every ceramic bowl displayed remarkable craftsmanship and subtle glaze textures.", "Mỗi chiếc bát gốm đều thể hiện tay nghề tinh xảo và lớp men tinh tế."],
        ["originality", "/əˌrɪdʒ.əˈnæl.ə.ti/", "noun", "B2", "tính độc bản, sự mới mẻ sáng tạo riêng", "Danh từ của 'original' theo nghĩa độc đáo.", "Judges praised the short film for its boldness and refreshing originality.", "Ban giám khảo khen ngợi bộ phim ngắn vì sự táo bạo và tính độc bản tươi mới."],
        ["juxtapose", "/ˌdʒʌk.stəˈpəʊz/", "verb", "C1", "đặt cạnh nhau để tạo sự tương phản nổi bật", "Từ C1 đẳng cấp cao khi phân tích nghệ thuật, nhiếp ảnh, kiến trúc.", "The exhibition juxtaposes centuries-old calligraphy with modern neon sculptures.", "Triển lãm đặt thư pháp hàng trăm năm cạnh các tác phẩm đèn neon hiện đại để tạo tương phản."],
        ["harmony", "/ˈhɑː.mə.ni/", "noun", "B2", "sự hài hòa, cân đối êm dịu (màu sắc, âm thanh, bố cục)", "Cụm: 'visual harmony / in perfect harmony'.", "Balanced white space creates visual harmony on complex dashboards.", "Khoảng trắng cân đối tạo nên sự hài hòa thị giác trên các bảng điều khiển phức tạp."],
        ["palette", "/ˈpæl.ət/", "noun", "C1", "bảng phối màu (nghệ thuật, thiết kế); cũng hay nhầm với 'palate' (vị giác)", "Collocation: 'a muted color palette'.", "Soft neutral tones give the brand a calm, timeless color palette.", "Tông màu trung tính dịu nhẹ mang lại bảng màu êm dịu và vượt thời gian cho thương hiệu."],
        ["masterpiece", "/ˈmɑː.stə.piːs/", "noun", "B2", "kiệt tác nghệ thuật", "Dùng cho tác phẩm xuất chúng nhất của một nghệ sĩ.", "Many critics still regard the novel as her undisputed literary masterpiece.", "Nhiều nhà phê bình vẫn coi cuốn tiểu thuyết là kiệt tác văn học không thể bàn cãi của bà."],
        ["prolific", "/prəˈlɪf.ɪk/", "adj", "C1", "sáng tác dồi dào, năng suất sáng tạo ấn tượng", "Thường đi với 'writer', 'artist', 'composer'.", "She is a remarkably prolific illustrator who publishes three books a year.", "Cô ấy là họa sĩ minh họa sáng tác cực kỳ dồi dào, ra mắt ba cuốn sách mỗi năm."]
      ],
      expressions: [
        ["a blank canvas", "Idiom", "tờ giấy trắng đầy tiềm năng để tự do sáng tạo", "Hình ảnh ẩn dụ cực đẹp khi bắt đầu dự án hoặc chương mới cuộc đời.", "Moving to a new studio felt like starting with a fresh blank canvas.", "Chuyển sang xưởng mới mang lại cảm giác như bắt đầu trên một khung tranh trắng tinh."],
        ["have an eye for detail", "Expression", "có con mắt tinh tường chú ý đến từng chi tiết nhỏ", "Cụm khen cực chuẩn cho designer, biên tập viên, kiến trúc sư.", "Great UI designers have an extraordinary eye for spacing and typography.", "Nhà thiết kế UI giỏi có con mắt cực kỳ tinh tường về khoảng cách và kiểu chữ."],
        ["less is more", "Expression", "càng ít càng tinh tế (triết lý tối giản)", "Châm ngôn thiết kế kinh điển của kiến trúc sư Mies van der Rohe.", "When designing presentation slides, remember that less is almost always more.", "Khi thiết kế slide thuyết trình, hãy nhớ càng tối giản thường càng hiệu quả."],
        ["spark creativity", "Expression", "khơi nguồn cảm hứng sáng tạo", "Collocation tự nhiên thay cho 'make creative ideas'.", "Stepping away from screens for a walk often sparks creativity effortlessly.", "Rời màn hình đi dạo một vòng thường khơi nguồn sáng tạo rất tự nhiên."],
        ["a breath of fresh air", "Idiom", "làn gió mới mẻ, dễ chịu khác hẳn lối mòn cũ", "Khen ngợi tác phẩm, phong cách hoặc con người mang năng lượng mới.", "Her witty documentary was a breath of fresh air compared to formulaic blockbusters.", "Bộ phim tài liệu dí dỏm của cô ấy như làn gió mới giữa các phim bom tấn rập khuôn."],
        ["stand the test of time", "Idiom", "vượt qua thử thách thời gian, mãi không lỗi mốt", "Cách khen cao nhất cho thiết kế, âm nhạc hay kiến trúc kinh điển.", "Clean typography and honest materials help a design stand the test of time.", "Kiểu chữ thanh thoát và chất liệu chân thật giúp thiết kế bền đẹp cùng năm tháng."],
        ["writer's block", "Expression", "tình trạng bí ý tưởng khi viết/sáng tác", "Rất phổ biến với dân sáng tạo, viết lách.", "Freewriting badly for five minutes is my favorite cure for writer's block.", "Cứ viết tự do không cầu toàn trong năm phút là cách tôi trị chứng bí ý tưởng."],
        ["push the boundaries", "Expression", "vượt qua giới hạn cũ, mở rộng biên độ sáng tạo", "Cụm C1 cực sang cho nghệ sĩ và nhà đổi mới.", "Visionary architects constantly push the boundaries of sustainable timber buildings.", "Các kiến trúc sư có tầm nhìn liên tục mở rộng giới hạn của công trình gỗ bền vững."],
        ["beauty is in the eye of the beholder", "Idiom", "vẻ đẹp nằm trong mắt người nhìn (mỗi người một gu thẩm mỹ)", "Thành ngữ kinh điển khi tôn trọng sự đa dạng gu nghệ thuật.", "Abstract sculpture can be polarizing—after all, beauty is in the eye of the beholder.", "Điêu khắc trừu tượng có thể gây tranh cãi—suy cho cùng, cái đẹp nằm trong mắt người nhìn."],
        ["a work in progress", "Expression", "một tác phẩm/hành trình vẫn đang hoàn thiện dần", "Rất khiêm tốn và truyền cảm hứng cho cả nghệ thuật lẫn tự phát triển bản thân.", "Don't judge your draft too harshly; every great piece starts as a work in progress.", "Đừng quá khắt khe với bản nháp; mọi tác phẩm lớn đều bắt đầu từ quá trình hoàn thiện dần."]
      ],
      speaking: [
        [1, "Trong thiết kế slide, càng tối giản thường càng tinh tế.", "When designing slides, less is almost always more.", "In slide design, less is usually more.", ["designing slides", "less is ... more"], "Châm ngôn thiết kế ngắn gọn, cực kỳ tự nhiên."],
        [1, "Cô ấy có con mắt rất tinh tường về màu sắc và từng chi tiết nhỏ.", "She has a sharp eye for color and small details.", "She really has an eye for detail and color.", ["eye for", "detail"], "'Have a sharp/keen eye for detail' nâng cấp vượt bậc từ 'good at noticing'."],
        [2, "Một bố cục tối giản với bảng màu dịu mắt mang lại sự hài hòa thị giác tuyệt vời.", "A minimalist layout with a soft color palette creates wonderful visual harmony.", "Using a minimalist design and calm palette produces great visual harmony.", ["minimalist", "color palette", "visual harmony"], "Chuỗi từ vựng chuyên ngành thiết kế cực mượt."],
        [2, "Bộ phim tài liệu đó như một làn gió mới nhờ nhạc phim giàu cảm xúc và tính độc bản.", "That documentary was a breath of fresh air thanks to its evocative score and originality.", "Thanks to its evocative soundtrack and originality, the documentary felt like a breath of fresh air.", ["breath of fresh air", "evocative", "originality"], "Rất phù hợp cho IELTS Speaking chủ đề phim ảnh/nghệ thuật."],
        [3, "Những tác phẩm vượt qua thử thách của thời gian thường kết hợp tay nghề tinh xảo với sự táo bạo dám vượt qua các giới hạn cũ.", "Works that stand the test of time often combine fine craftsmanship with the courage to push creative boundaries.", "Designs that stand the test of time blend exceptional craftsmanship with a willingness to push boundaries.", ["stand the test of time", "craftsmanship", "push ... boundaries"], "Câu phức sang trọng với mệnh đề quan hệ xác định."],
        [3, "Triển lãm đã khéo léo đặt kiến trúc truyền thống cạnh nghệ thuật số hiện đại để khơi nguồn sáng tạo cho người xem.", "The exhibition skillfully juxtaposes traditional architecture with modern digital art to spark creativity among visitors.", "By juxtaposing classic architecture with digital art, the gallery sparked viewers' creativity.", ["juxtaposes", "spark creativity"], "Động từ 'juxtapose A with B' là điểm nhấn C1 cực ấn tượng."]
      ],
      upgrader: [
        ["Her poetry is deeply ", "bringing up strong memories and feelings", " of rural childhoods.", ["evocative", "provocative", "talkative", "repetitive"], 0, "'Evocative' mang nghĩa giàu sức gợi cảm xúc/ký ức sâu lắng."],
        ["He was a remarkably ", "producing huge amounts of work", " composer who wrote over 200 pieces.", ["specific", "prolific", "terrific", "pacific"], 1, "'Prolific' chuyên dùng khen nghệ sĩ/tác giả sáng tác sung sức."],
        ["The gallery ", "places side by side for contrast", " ancient pottery with futuristic glass.", ["imposes", "juxtaposes", "proposes", "exposes"], 1, "'Juxtapose A with B' = đặt cạnh nhau tạo tương phản nghệ thuật."],
        ["Minimalist design balances clean ", "visual beauty and style", " with everyday usability.", ["athletics", "aesthetics", "acoustics", "analytics"], 1, "'Aesthetics' = yếu tố thẩm mỹ."],
        ["Handwoven textiles showcase generations of local ", "skilled handmade quality", ".", ["leadership", "craftsmanship", "membership", "partnership"], 1, "'Craftsmanship' = tay nghề tinh xảo."]
      ],
      collocations: [
        ["visual", "harmony", "sự hài hòa thị giác", "Consistent spacing creates effortless visual harmony."],
        ["stand", "the test of time", "bền vững vượt thời gian", "Classic melodies stand the test of time effortlessly."],
        ["have", "an eye for detail", "có con mắt tinh tường chi tiết", "Editors need a sharp eye for detail."],
        ["push", "the boundaries", "vượt qua những giới hạn cũ", "Experimental cinema aims to push the boundaries of storytelling."],
        ["spark", "creativity", "khơi nguồn cảm hứng sáng tạo", "Cross-disciplinary reading can spark creativity."],
        ["a breath", "of fresh air", "làn gió mới đầy tươi mới", "Her candid painting style was a breath of fresh air."]
      ],
      cloze: [
        ["aesthetic", "Thiết kế nội thất", "Warm lighting and linen textures define the boutique's calm ", ".", "'Aesthetic' = phong cách thẩm mỹ tổng thể."],
        ["minimalist", "Thiết kế sản phẩm", "A ", " watch face removes clutter so you read the time at a glance.", "'Minimalist' = theo phong cách tối giản."],
        ["evocative", "Phê bình nghệ thuật", "Just a few piano notes created an ", " mood of quiet nostalgia.", "'Evocative mood' = bầu không khí giàu sức gợi."],
        ["craftsmanship", "Đồ thủ công", "You can feel the ", " in the smoothly sanded joints of that wooden chair.", "'Craftsmanship' = trình độ hoàn thiện thủ công tinh tế."],
        ["originality", "Cuộc thi sáng tạo", "Technical skill matters, yet true ", " is what makes an artist unforgettable.", "'Originality' = sự độc đáo, sáng tạo nguyên bản."],
        ["juxtapose", "Nhiếp ảnh đường phố", "The photographer likes to ", " quiet temples with towering glass skyscrapers.", "'Juxtapose A with B' = đặt đối lập cạnh nhau."],
        ["harmony", "Phối màu & âm nhạc", "Soft greens and warm oak tones sit in gentle ", " across the studio.", "'Sit in harmony' = kết hợp hài hòa."],
        ["palette", "Nhận diện thương hiệu", "Choosing a disciplined three-color ", " keeps any website looking cohesive.", "'Color palette' = bảng màu thiết kế."],
        ["masterpiece", "Bảo tàng hội họa", "Crowds gathered quietly in front of the painter's final ", ".", "'Masterpiece' = kiệt tác."],
        ["prolific", "Văn học hiện đại", "Even in his seventies, the novelist remains as ", " as ever.", "'Prolific novelist' = tiểu thuyết gia sáng tác đều đặn dồi dào."]
      ],
      scramble: [
        [["Clean typography", "and honest materials", "help a design", "stand the test", "of time."], "Kiểu chữ thanh thoát và chất liệu chân thật giúp thiết kế bền đẹp theo thời gian.", "Triết lý thiết kế"],
        [["Stepping away", "from screens", "for a walk", "often sparks", "fresh creativity."], "Rời màn hình đi dạo một vòng thường khơi nguồn cảm hứng sáng tạo mới.", "Mẹo tìm ý tưởng"],
        [["Every great", "creative project", "starts out", "as a messy", "work in progress."], "Mọi dự án sáng tạo lớn đều khởi đầu như một bản nháp đang hoàn thiện dần.", "Khích lệ sáng tạo"],
        [["Her witty", "indie documentary", "felt like", "a breath of", "fresh air."], "Bộ phim tài liệu độc lập dí dỏm của cô ấy như một làn gió mới.", "Nhận xét phim"],
        [["Great designers", "always have", "a sharp eye", "for spacing", "and detail."], "Nhà thiết kế giỏi luôn có con mắt tinh tường về bố cục và từng chi tiết.", "Nghề thiết kế"]
      ],
      spot: [
        ["Nhầm lẫn Palette / Palate", ["The", "designer", "selected", "a", "soothing", "pastel", "palate", "for", "the", "app."], 6, ["palette", "plate", "pallet", "palace"], "The designer selected a soothing pastel palette for the app.", "'Palette' là bảng phối màu; 'palate' là khẩu vị/vòm miệng; 'pallet' là tấm kê hàng."],
        ["Mệnh đề quan hệ sở hữu", ["She", "is", "an", "architect", "which", "work", "blends", "bamboo", "with", "glass."], 4, ["whose", "who", "whom", "that's"], "She is an architect whose work blends bamboo with glass.", "Chỉ sự sở hữu ('tác phẩm CỦA cô ấy') phải dùng đại từ quan hệ 'WHOSE'."],
        ["Cấu trúc Consider", ["Critics", "consider", "this", "symphony", "as", "his", "finest", "masterpiece."], 4, ["(bỏ 'as') his", "like his", "for his", "to being his"], "Critics consider this symphony his finest masterpiece.", "Cấu trúc chuẩn C1 là 'consider A B' hoặc 'consider A to be B' (tránh dùng 'consider A as B')."],
        ["Phân biệt Classic / Classical", ["Minimalist", "white", "shirts", "have", "a", "timeless,", "classical", "appeal."], 6, ["classic", "classics", "classically", "classy of"], "Minimalist white shirts have a timeless, classic appeal.", "'Classic' = kinh điển, không lỗi mốt; 'classical' = thuộc thời cổ đại Hy-La hoặc nhạc cổ điển (classical music)."],
        ["Giới từ với Inspired", ["Her", "ceramic", "series", "was", "inspired", "from", "coastal", "waves."], 5, ["by", "of", "at", "for"], "Her ceramic series was inspired by coastal waves.", "Cụm bị động chuẩn là 'be inspired BY something/someone'."]
      ]
    },
    {
      day: 17,
      themeVi: "Đô thị hóa & Không gian sống hiện đại",
      themeEn: "Urban Living & Architecture",
      quote: ["Cities have the capability of providing something for everybody, only because, and only when, they are created by everybody.", "Jane Jacobs", "Thành phố có thể đáp ứng cho tất cả mọi người chỉ khi nó được kiến tạo vì tất cả mọi người."],
      vocab: [
        ["infrastructure", "/ˈɪn.frə.strʌk.tʃər/", "noun", "B2", "cơ sở hạ tầng (giao thông, điện nước, mạng lưới đô thị)", "Danh từ không đếm được — không thêm '-s'.", "Investing in reliable transit infrastructure transforms how a city breathes.", "Đầu tư vào hạ tầng giao thông công cộng đáng tin cậy thay đổi nhịp thở của cả thành phố."],
        ["congestion", "/kənˈdʒes.tʃən/", "noun", "B2", "sự ùn tắc giao thông nghiêm trọng", "Collocation chuẩn C1: 'alleviate / ease traffic congestion'.", "Congestion charges encouraged thousands of commuters to switch to metro lines.", "Phí chống ùn tắc đã khuyến khích hàng nghìn người đi làm chuyển sang tàu điện."],
        ["commute", "/kəˈmjuːt/", "verb / noun", "B2", "di chuyển đi làm hằng ngày; quãng đường đi làm", "Tự nhiên hơn hẳn 'go to work every day'.", "Cutting my daily commute from an hour to fifteen minutes gave me my evenings back.", "Giảm quãng đường đi làm từ một giờ xuống mười lăm phút trả lại cho tôi cả buổi tối."],
        ["gentrification", "/ˌdʒen.trɪ.fɪˈkeɪ.ʃən/", "noun", "C1", "quá trình chỉnh trang đô thị (làm đẹp lên nhưng đẩy giá thuê khiến cư dân cũ phải rời đi)", "Từ khóa C1 siêu đắt giá cho IELTS & tranh luận đô thị.", "While gentrification brought trendy cafés, long-time residents were priced out.", "Dù quá trình chỉnh trang đô thị mang lại nhiều quán đẹp, cư dân lâu năm lại không kham nổi giá thuê."],
        ["walkable", "/ˈwɔː.kə.bəl/", "adj", "C1", "thân thiện cho người đi bộ, dễ dàng đi bộ tiếp cận tiện ích", "Cụm hiện đại: 'a walkable neighborhood'.", "People living in walkable neighborhoods tend to feel stronger ties to their community.", "Người sống ở khu phố dễ đi bộ thường cảm thấy gắn bó với cộng đồng hơn."],
        ["density", "/ˈden.sə.ti/", "noun", "C1", "mật độ (dân số, xây dựng)", "Collocation: 'high population density'.", "Thoughtful high-density housing makes public transit financially sustainable.", "Nhà ở mật độ cao được quy hoạch tốt giúp giao thông công cộng vận hành bền vững."],
        ["amenity", "/əˈmiː.nə.ti/", "noun", "C1", "tiện ích công cộng/khu dân cư (công viên, thư viện, phòng gym)", "Thường dùng ở số nhiều: 'local amenities'.", "Families look for apartments close to schools, parks, and everyday amenities.", "Các gia đình tìm căn hộ gần trường học, công viên và các tiện ích hằng ngày."],
        ["revitalize", "/ˌriːˈvaɪ.təl.aɪz/", "verb", "C1", "hồi sinh, thổi luồng sinh khí mới vào (khu phố cũ, kinh tế địa phương)", "Nâng cấp mạnh cho 'make lively again'.", "Turning the abandoned railway into a linear park helped revitalize the district.", "Biến tuyến đường sắt bỏ hoang thành công viên tuyến tính đã hồi sinh cả khu vực."],
        ["sprawl", "/sprɔːl/", "noun", "C1", "sự phát triển đô thị tràn lan thiếu kiểm soát ra vùng ven", "Collocation kinh điển: 'urban sprawl'.", "Unchecked urban sprawl consumes farmland and forces heavy car dependence.", "Đô thị hóa tràn lan thiếu kiểm soát nuốt chửng đất nông nghiệp và buộc người dân phụ thuộc ô tô."],
        ["zoning", "/ˈzəʊ.nɪŋ/", "noun", "C1", "quy hoạch phân khu chức năng (khu ở, thương mại, cây xanh)", "Thuật ngữ quy hoạch đô thị cực hữu ích ở mức C1.", "Mixed-use zoning lets people live just steps away from bakeries and offices.", "Quy hoạch đa chức năng giúp cư dân sống ngay cạnh tiệm bánh và văn phòng."]
      ],
      expressions: [
        ["hustle and bustle", "Idiom", "nhịp sống hối hả, nhộn nhịp ồn ào của đô thị", "Cụm miêu tả thành phố cực kỳ sinh động.", "I love the hustle and bustle of downtown, though I crave quiet parks on Sundays.", "Tôi thích sự nhộn nhịp của trung tâm, nhưng Chủ nhật vẫn thèm sự yên bình của công viên."],
        ["concrete jungle", "Idiom", "rừng bê tông (đô thị toàn nhà cao tầng thiếu cây xanh)", "Hình ảnh tương phản mạnh khi bàn về môi trường sống.", "Pocket parks soften the harshness of an otherwise unforgiving concrete jungle.", "Những công viên bỏ túi làm dịu bớt vẻ khô cứng của rừng bê tông."],
        ["cost of living", "Expression", "chi phí sinh hoạt", "Cụm thiết yếu khi so sánh các thành phố.", "Skyrocketing rent has pushed the cost of living beyond many young workers' reach.", "Giá thuê nhà tăng vọt đẩy chi phí sinh hoạt vượt tầm với của nhiều người trẻ."],
        ["a stone's throw away", "Idiom", "cách chỉ vài bước chân, rất gần", "Cách miêu tả vị trí cực kỳ tự nhiên, giàu hình ảnh.", "Our apartment is just a stone's throw away from the riverside promenade.", "Căn hộ của chúng tôi chỉ cách lối đi bộ ven sông vài bước chân."],
        ["rush hour", "Expression", "giờ cao điểm giao thông", "Rất thông dụng trong giao tiếp thường ngày.", "Flexible schedules let staff skip the stress of peak rush hour.", "Giờ làm linh hoạt giúp nhân viên tránh áp lực giờ cao điểm."],
        ["priced out of", "Expression", "bị đẩy ra khỏi (khu vực/thị trường) vì giá tăng quá cao", "Cụm C1 cực chính xác cho chủ đề nhà ở đô thị.", "First-time buyers are increasingly priced out of central neighborhoods.", "Người mua nhà lần đầu ngày càng không kham nổi giá tại các quận trung tâm."],
        ["green spaces", "Expression", "không gian xanh công cộng", "Khái niệm cốt lõi trong quy hoạch đô thị đáng sống.", "Accessible green spaces act as the shared living rooms of dense cities.", "Không gian xanh dễ tiếp cận đóng vai trò như phòng khách chung của đô thị đông đúc."],
        ["vibrant nightlife", "Expression", "đời sống về đêm sôi động", "Collocation tự nhiên khi giới thiệu một thành phố.", "The riverside district is famous for its street food and vibrant nightlife.", "Khu ven sông nổi tiếng với ẩm thực đường phố và nhịp sống về đêm sôi động."],
        ["sense of community", "Expression", "tinh thần cộng đồng, sự gắn kết hàng xóm", "Cụm rất hay khi so sánh đời sống phố thị và nông thôn.", "Neighborhood markets keep a warm sense of community alive in big cities.", "Các khu chợ dân sinh gìn giữ tinh thần cộng đồng ấm áp giữa lòng đại đô thị."],
        ["liveable city", "Expression", "thành phố đáng sống", "Thuật ngữ chuẩn mực trong báo chí và IELTS (Mỹ: 'livable').", "Clean air, safe sidewalks, and reliable transit are the hallmarks of a liveable city.", "Không khí sạch, vỉa hè an toàn và giao thông công cộng tốt là dấu ấn của thành phố đáng sống."]
      ],
      speaking: [
        [1, "Căn hộ của tôi chỉ cách công viên và ga tàu điện vài bước chân.", "My apartment is just a stone's throw away from the park and metro station.", "Our flat is a stone's throw from the park and subway.", ["a stone's throw away", "metro"], "Idiom sinh động thay cho 'very close to'."],
        [1, "Tôi thích nhịp sống nhộn nhịp ở trung tâm nhưng cuối tuần lại cần không gian xanh.", "I enjoy the hustle and bustle downtown, but I need green spaces on weekends.", "I like downtown's hustle and bustle, yet I crave green spaces at weekends.", ["hustle and bustle", "green spaces"], "Cặp cụm từ tương phản rất tự nhiên cho Speaking."],
        [2, "Đầu tư vào hạ tầng công cộng là cách hiệu quả nhất để giảm ùn tắc giao thông.", "Investing in public infrastructure is the most effective way to ease traffic congestion.", "Upgrading transit infrastructure is the best way to alleviate congestion.", ["infrastructure", "ease traffic congestion"], "Collocation 'ease / alleviate traffic congestion' chuẩn C1."],
        [2, "Cải tạo các khu công nghiệp cũ thành công viên giúp hồi sinh cả khu dân cư.", "Turning old industrial sites into parks helps revitalize entire neighborhoods.", "Converting abandoned sites into parks can revitalize local districts.", ["revitalize", "neighborhoods"], "Động từ 'revitalize' giàu hình ảnh hơn nhiều so với 'make better'."],
        [3, "Dù quá trình chỉnh trang đô thị mang đến nhiều tiện ích hiện đại, nó cũng dễ khiến người dân lâu năm bị đẩy ra ngoài vì chi phí sinh hoạt tăng vọt.", "While gentrification brings modern amenities, it often leaves long-time residents priced out by the rising cost of living.", "Although gentrification adds new amenities, soaring living costs often price long-term residents out.", ["gentrification", "amenities", "priced out", "cost of living"], "Thể hiện tư duy phân tích đa chiều cực ấn tượng ở trình độ C1."],
        [3, "Quy hoạch đa chức năng và các khu phố dễ đi bộ không chỉ hạn chế đô thị hóa tràn lan mà còn nuôi dưỡng tinh thần cộng đồng bền chặt.", "Mixed-use zoning and walkable neighborhoods not only curb urban sprawl but also nurture a stronger sense of community.", "Walkable streets and mixed-use zoning limit urban sprawl while fostering a real sense of community.", ["zoning", "walkable", "urban sprawl", "sense of community"], "Gói trọn 4 thuật ngữ đô thị C1 trong một câu mạch lạc."]
      ],
      upgrader: [
        ["Converting the old pier into a promenade helped ", "bring fresh life and energy to", " the waterfront.", ["revitalize", "realize", "criticize", "memorize"], 0, "'Revitalize' = hồi sinh sức sống cho một khu vực."],
        ["Unplanned ", "messy outward spreading of cities", " increases commute times dramatically.", ["urban crawl", "urban sprawl", "city spread", "town stretch"], 1, "'Urban sprawl' là thuật ngữ quy hoạch đô thị chuẩn xác."],
        ["Residents value nearby ", "useful local facilities", " like libraries, clinics, and parks.", ["enemies", "amenities", "identities", "quantities"], 1, "'Local amenities' = các tiện ích dân sinh quanh khu ở."],
        ["Better bus lanes can significantly ", "reduce severe traffic jams", ".", ["ease congestion", "soften traffic", "calm cars", "slow jams"], 0, "'Ease / alleviate congestion' là collocation cực chuẩn."],
        ["Rising property values led to rapid ", "upgrading that displaces lower-income locals", " in the historic quarter.", ["certification", "gentrification", "notification", "simplification"], 1, "'Gentrification' = hiện tượng chỉnh trang đô thị làm tăng giá sống."]
      ],
      collocations: [
        ["ease", "traffic congestion", "giảm bớt ùn tắc giao thông", "Dedicated bike lanes help ease traffic congestion."],
        ["urban", "sprawl", "đô thị hóa tràn lan", "Compact transit hubs prevent unchecked urban sprawl."],
        ["hustle", "and bustle", "sự hối hả nhộn nhịp phố thị", "A quiet courtyard shields you from the hustle and bustle."],
        ["a stone's", "throw away", "rất gần, chỉ vài bước chân", "Great bakeries are just a stone's throw away from our office."],
        ["local", "amenities", "tiện ích khu dân cư", "Good local amenities make dense apartment living enjoyable."],
        ["priced", "out of", "không còn kham nổi giá ở đâu", "Many young teachers are priced out of city centers."]
      ],
      cloze: [
        ["infrastructure", "Phát triển đô thị", "Clean water pipes and underground rail form the backbone of urban ", ".", "'Urban infrastructure' = cơ sở hạ tầng đô thị."],
        ["congestion", "Giao thông thành phố", "Severe morning ", " costs city economies millions of lost hours every year.", "'Morning congestion' = tắc đường buổi sáng."],
        ["commute", "Chất lượng sống", "A short bicycle ", " leaves me far more energized than sitting in traffic.", "'Bicycle commute' = quãng đường đạp xe đi làm."],
        ["gentrification", "Xã hội học đô thị", "City councils debate how to encourage renewal without triggering harmful ", ".", "'Gentrification' = sự đô thị hóa đẩy cư dân thu nhập thấp đi nơi khác."],
        ["walkable", "Kiến trúc xanh", "Shaded sidewalks and safe crossings make a neighborhood truly ", ".", "'Walkable neighborhood' = khu phố thân thiện cho người đi bộ."],
        ["density", "Quy hoạch nhà ở", "High population ", " works best when paired with generous parks and transit.", "'Population density' = mật độ dân số."],
        ["amenity", "Bất động sản", "Having a sunlit public library nearby is my favorite neighborhood ", ".", "'Neighborhood amenity' = tiện ích khu phố."],
        ["revitalize", "Cải tạo không gian", "Weekend art markets helped ", " the once-quiet riverfront street.", "'Revitalize' = làm sống dậy một khu phố."],
        ["sprawl", "Môi trường đô thị", "Green belts around the capital were created to contain suburban ", ".", "'Suburban sprawl' = sự lan rộng vùng ven thiếu quy hoạch."],
        ["zoning", "Chính sách đất đai", "Outdated ", " rules often separate apartments far away from shops and cafés.", "'Zoning rules' = quy định phân khu quy hoạch."]
      ],
      scramble: [
        [["Our new flat", "is just", "a stone's throw", "away from", "the riverside park."], "Căn hộ mới của chúng tôi chỉ cách công viên ven sông vài bước chân.", "Giới thiệu nơi ở"],
        [["Accessible green spaces", "act as", "the shared", "living rooms", "of dense cities."], "Không gian xanh dễ tiếp cận giống như phòng khách chung của đô thị đông đúc.", "Ý nghĩa công viên"],
        [["First-time buyers", "are increasingly", "priced out of", "central urban", "neighborhoods."], "Người mua nhà lần đầu ngày càng không kham nổi giá ở khu trung tâm.", "Thị trường nhà ở"],
        [["Clean air", "and safe sidewalks", "are the hallmarks", "of a", "liveable city."], "Không khí sạch và vỉa hè an toàn là dấu ấn của một thành phố đáng sống.", "Tiêu chí đô thị"],
        [["Flexible hours", "let commuters", "skip the stress", "of peak", "rush hour."], "Giờ làm linh hoạt giúp người đi làm tránh áp lực giờ cao điểm.", "Giao thông đô thị"]
      ],
      spot: [
        ["Danh từ không đếm được", ["The", "city", "must", "modernize", "its", "aging", "infrastructures", "soon."], 6, ["infrastructure", "an infrastructure", "many infrastructure", "infrastructural"], "The city must modernize its aging infrastructure soon.", "'Infrastructure' là danh từ không đếm được, không thêm '-s'."],
        ["Cấu trúc Used to", ["This", "quiet", "park", "used", "to", "being", "an", "abandoned", "warehouse."], 5, ["be", "was", "been", "to be"], "This quiet park used to be an abandoned warehouse.", "'Used to + V nguyên mẫu' diễn tả trạng thái từng có trong quá khứ."],
        ["Giới từ với Close", ["Living", "close", "with", "a", "metro", "line", "saves", "hours", "every", "week."], 2, ["to", "from", "at", "by"], "Living close to a metro line saves hours every week.", "Cụm chuẩn là 'close TO something' (gần với cái gì)."],
        ["Cấu trúc There is / There are", ["There", "is", "several", "vibrant", "night", "markets", "near", "the", "river."], 1, ["are", "was", "has been", "exists"], "There are several vibrant night markets near the river.", "'Several vibrant night markets' là số nhiều → dùng 'There are'."],
        ["So sánh kép", ["The", "more", "walkable", "a", "city", "is,", "the", "more healthy", "its", "residents", "become."], 7, ["healthier", "healthiest", "most healthy", "healthy"], "The more walkable a city is, the healthier its residents become.", "Tính từ 2 âm tiết kết thúc bằng '-y' ('healthy') dùng so sánh hơn 'healthier', không dùng 'more healthy'."]
      ]
    },
    {
      day: 18,
      themeVi: "Khoa học, Nghiên cứu & Khám phá",
      themeEn: "Science & Discovery",
      quote: ["Somewhere, something incredible is waiting to be known.", "Carl Sagan", "Ở một nơi nào đó, một điều kỳ diệu vẫn đang chờ được khám phá."],
      vocab: [
        ["hypothesis", "/haɪˈpɒθ.ə.sɪs/", "noun", "C1", "giả thuyết khoa học cần kiểm chứng", "Số nhiều học thuật là 'hypotheses' (/haɪˈpɒθ.ə.siːz/).", "Experiments were designed to test our central hypothesis under controlled conditions.", "Các thí nghiệm được thiết kế để kiểm chứng giả thuyết trung tâm trong điều kiện kiểm soát."],
        ["empirical", "/ɪmˈpɪr.ɪ.kəl/", "adj", "C1", "dựa trên thực nghiệm và quan sát thực tế (chứ không chỉ suy đoán)", "Collocation C1: 'empirical evidence / empirical data'.", "Policy decisions should rest on solid empirical evidence rather than intuition alone.", "Quyết định chính sách nên dựa vào bằng chứng thực nghiệm vững chắc thay vì chỉ cảm tính."],
        ["breakthrough", "/ˈbreɪk.θruː/", "noun", "B2", "bước đột phá mang tính bước ngoặt", "Collocation: 'make a major breakthrough in...'.", "Battery researchers announced a breakthrough that could double electric range.", "Các nhà nghiên cứu pin công bố bước đột phá có thể nhân đôi quãng đường xe điện."],
        ["replicate", "/ˈrep.lɪ.keɪt/", "verb", "C1", "tái lập, lặp lại chính xác (kết quả thí nghiệm để xác thực)", "Tiêu chuẩn vàng của khoa học đáng tin cậy.", "A study isn't fully trusted until independent labs can replicate its results.", "Một nghiên cứu chưa hoàn toàn đáng tin cho đến khi phòng thí nghiệm độc lập tái lập được kết quả."],
        ["anomaly", "/əˈnɒm.ə.li/", "noun", "C1", "hiện tượng bất thường, điểm dị biệt lệch khỏi quy luật", "Rất hữu ích trong cả khoa học lẫn phân tích dữ liệu.", "Astronomers noticed a faint light anomaly that led to discovering a new exoplanet.", "Các nhà thiên văn phát hiện điểm bất thường ánh sáng mờ dẫn tới việc tìm ra ngoại hành tinh mới."],
        ["correlation", "/ˌkɒr.əˈleɪ.ʃən/", "noun", "C1", "mối tương quan giữa hai đại lượng", "Câu kinh điển: 'Correlation does not imply causation' (Tương quan không đồng nghĩa nhân quả).", "The survey revealed a strong correlation between daily reading and vocabulary breadth.", "Khảo sát cho thấy mối tương quan mạnh giữa việc đọc hàng ngày và độ rộng vốn từ."],
        ["methodology", "/ˌmeθ.əˈdɒl.ə.dʒi/", "noun", "C1", "phương pháp luận nghiên cứu", "Dùng khi đánh giá độ chặt chẽ của một nghiên cứu hoặc dự án.", "Reviewers praised the clarity and transparency of the team's research methodology.", "Người phản biện khen ngợi sự rõ ràng và minh bạch trong phương pháp nghiên cứu của nhóm."],
        ["rigorous", "/ˈrɪɡ.ər.əs/", "adj", "C1", "nghiêm ngặt, chặt chẽ, khắt khe chuẩn mực", "Collocation: 'rigorous testing / rigorous peer review'.", "Every new vaccine undergoes rigorous clinical trials before public approval.", "Mọi vắc-xin mới đều trải qua thử nghiệm lâm sàng nghiêm ngặt trước khi cấp phép."],
        ["phenomenon", "/fəˈnɒm.ɪ.nən/", "noun", "B2", "hiện tượng tự nhiên hoặc xã hội đáng chú ý", "Chú ý số ít là 'phenomenon', số nhiều là 'phenomena'!", "Bioluminescent beaches are a breathtaking natural phenomenon.", "Những bãi biển phát quang sinh học là một hiện tượng tự nhiên ngoạn mục."],
        ["catalyst", "/ˈkæt.əl.ɪst/", "noun", "C1", "chất xúc tác; nhân tố thúc đẩy thay đổi nhanh chóng", "Dùng tuyệt đẹp theo nghĩa bóng: 'act as a catalyst for change'.", "Affordable sequencing tools acted as a catalyst for personalized medicine.", "Công cụ giải trình tự giá rẻ đóng vai trò chất xúc tác cho y học cá thể hóa."]
      ],
      expressions: [
        ["correlation does not imply causation", "Expression", "tương quan không đồng nghĩa với quan hệ nhân quả", "Câu kinh điển thể hiện tư duy khoa học sắc bén.", "Ice cream sales and sunburns rise together, proving correlation does not imply causation.", "Doanh số kem và số ca cháy nắng tăng cùng lúc—chứng minh tương quan không phải nhân quả."],
        ["shed light on", "Idiom", "làm sáng tỏ, cung cấp thêm manh mối hiểu rõ điều gì", "Cụm C1 cực đẹp trong báo cáo, nghiên cứu và thảo luận.", "Newly discovered fossils shed light on how early birds evolved flight.", "Những hóa thạch mới tìm thấy làm sáng tỏ cách loài chim sơ khai tiến hóa khả năng bay."],
        ["back to the drawing board", "Idiom", "quay lại vạch xuất phát để thiết kế lại kế hoạch mới", "Dùng nhẹ nhàng khi thí nghiệm hoặc ý tưởng đầu thất bại.", "The first prototype overheated, so it's back to the drawing board for us.", "Bản mẫu đầu bị quá nhiệt, nên chúng tôi phải quay lại thiết kế từ đầu."],
        ["groundbreaking research", "Expression", "nghiên cứu mang tính tiên phong mở đường", "Nâng cấp mạnh cho 'very new and important research'.", "Her groundbreaking research in clean hydrogen earned international acclaim.", "Nghiên cứu tiên phong của bà về hydro sạch nhận được sự ca ngợi quốc tế."],
        ["peer review", "Expression", "bình duyệt khoa học (các chuyên gia độc lập thẩm định)", "Khái niệm nền tảng khi đánh giá độ tin cậy của bài báo khoa học.", "Wait until the preprint passes peer review before treating the claim as settled fact.", "Hãy đợi bản thảo qua bình duyệt khoa học trước khi coi đó là sự thật đã chốt."],
        ["scratch the surface", "Idiom", "mới chỉ chạm vào bề nổi, còn rất nhiều điều sâu xa chưa biết", "Cách nói khiêm tốn, sâu sắc về tri thức nhân loại.", "Even after decades of deep-sea exploration, we've barely scratched the surface.", "Dù đã thám hiểm đáy biển hàng thập kỷ, ta mới chỉ chạm vào bề nổi."],
        ["pave the way for", "Idiom", "mở đường, tạo tiền đề cho bước tiến sau này", "Cụm cực hay trong bài luận khoa học & công nghệ.", "Basic physics discoveries often pave the way for everyday inventions decades later.", "Những phát hiện vật lý cơ bản thường mở đường cho các phát minh đời thường nhiều thập kỷ sau."],
        ["beyond a shadow of a doubt", "Idiom", "chắc chắn không còn chút nghi ngờ nào", "Cách khẳng định mạnh mẽ khi bằng chứng đã quá rõ ràng.", "DNA analysis established the artifact's origin beyond a shadow of a doubt.", "Phân tích DNA đã xác định nguồn gốc cổ vật không còn chút nghi ngờ nào."],
        ["in light of", "Expression", "xét theo, dựa trên thông tin/bằng chứng mới có", "Cụm nối câu học thuật C1 cực kỳ thanh lịch.", "In light of the latest satellite readings, scientists revised their glacier models.", "Dựa trên dữ liệu vệ tinh mới nhất, các nhà khoa học đã điều chỉnh mô hình sông băng."],
        ["quantum leap", "Expression", "bước nhảy vọt khổng lồ", "Ẩn dụ khoa học rất phổ biến trong công nghệ và nghiên cứu.", "Modern telescopes represent a quantum leap in our ability to observe distant galaxies.", "Kính thiên văn hiện đại đánh dấu bước nhảy vọt khổng lồ trong khả năng quan sát thiên hà xa."]
      ],
      speaking: [
        [1, "Những phát hiện mới này giúp làm sáng tỏ một bí ẩn lâu năm.", "These new findings help shed light on a long-standing mystery.", "The new data sheds light on an old mystery.", ["findings", "shed light on"], "Idiom 'shed light on' cực tự nhiên và sang trọng."],
        [1, "Thí nghiệm đầu thất bại nên chúng tôi phải quay lại làm lại từ đầu.", "The first experiment failed, so we're back to the drawing board.", "Since the initial test failed, it's back to the drawing board.", ["back to the drawing board"], "Cách diễn đạt tích cực, chuyên nghiệp khi gặp thất bại thử nghiệm."],
        [2, "Hãy luôn nhớ rằng mối tương quan không đồng nghĩa với quan hệ nhân quả.", "Always remember that correlation does not imply causation.", "Keep in mind that correlation never automatically implies causation.", ["correlation", "causation"], "Câu cửa miệng cực chuẩn của người có tư duy phản biện C1."],
        [2, "Một nghiên cứu chỉ đáng tin khi trải qua kiểm định nghiêm ngặt và tái lập được kết quả.", "A study is only trustworthy after rigorous review and when others can replicate its results.", "Research earns trust through rigorous testing and the ability to replicate findings.", ["rigorous", "replicate"], "Cặp từ khoa học C1 sắc nét: rigorous + replicate."],
        [3, "Dựa trên những bằng chứng thực nghiệm mới, bước đột phá này có thể mở đường cho các nguồn năng lượng sạch rẻ hơn nhiều.", "In light of fresh empirical evidence, this breakthrough could pave the way for far cheaper clean energy.", "Given the new empirical evidence, this breakthrough may pave the way for affordable clean power.", ["In light of", "empirical evidence", "breakthrough", "pave the way for"], "Mở đầu bằng 'In light of' tạo phong thái học thuật đỉnh cao."],
        [3, "Dù công nghệ kính thiên văn đã tạo bước nhảy vọt khổng lồ, chúng ta mới chỉ chạm vào bề nổi của các hiện tượng kỳ diệu trong vũ trụ.", "Although telescope technology has made a quantum leap, we have barely scratched the surface of the universe's remarkable phenomena.", "Despite a quantum leap in telescope design, we've only scratched the surface of cosmic phenomena.", ["quantum leap", "scratched the surface", "phenomena"], "Dùng chuẩn dạng số nhiều học thuật 'phenomena'!"]
      ],
      upgrader: [
        ["The theory still lacks solid ", "proven by real experiments", " support.", ["theoretical", "empirical", "mythical", "numerical"], 1, "'Empirical evidence / support' = bằng chứng dựa trên thực nghiệm."],
        ["Other universities struggled to ", "repeat and get the same", " the original lab's outcome.", ["duplicate of", "replicate", "complicate", "indicate"], 1, "'Replicate results' là động từ chuẩn khoa học cho tái lập kết quả."],
        ["The sensor flagged a tiny temperature ", "unexpected odd reading", " in the data.", ["melody", "anomaly", "monopoly", "economy"], 1, "'Anomaly' = điểm bất thường lệch khỏi quy luật."],
        ["Medical devices must pass ", "extremely strict and thorough", " safety inspections.", ["vigorous", "rigorous", "numerous", "humorous"], 1, "'Rigorous inspections / testing' = kiểm định khắt khe chuẩn mực."],
        ["Open science acted as a powerful ", "spark speeding up change", " for rapid vaccine development.", ["analyst", "catalyst", "specialist", "journalist"], 1, "'Act as a catalyst for' = đóng vai trò chất xúc tác thúc đẩy."]
      ],
      collocations: [
        ["empirical", "evidence", "bằng chứng thực nghiệm", "Strong claims always demand strong empirical evidence."],
        ["shed", "light on", "làm sáng tỏ vấn đề", "Ancient pollen samples shed light on past climates."],
        ["pave", "the way for", "mở đường tạo tiền đề cho", "Open datasets pave the way for faster medical cures."],
        ["rigorous", "peer review", "bình duyệt khoa học nghiêm ngặt", "Reputable journals rely on rigorous peer review."],
        ["act as", "a catalyst for", "đóng vai trò chất xúc tác cho", "Curiosity often acts as a catalyst for innovation."],
        ["barely", "scratch the surface", "mới chỉ chạm vào bề nổi", "One textbook can barely scratch the surface of neuroscience."]
      ],
      cloze: [
        ["hypothesis", "Phương pháp khoa học", "A good ", " must be testable and specific enough to prove wrong.", "'Testable hypothesis' = giả thuyết có thể kiểm chứng."],
        ["empirical", "Nghiên cứu tâm lý", "Rather than guessing, the authors backed their argument with ", " data.", "'Empirical data' = dữ liệu thực nghiệm."],
        ["breakthrough", "Công nghệ y sinh", "Gene-editing tools marked a historic ", " in treating inherited disorders.", "'Historic breakthrough' = bước đột phá lịch sử."],
        ["replicate", "Khoa học mở", "Sharing raw code helps fellow researchers ", " every calculation.", "'Replicate' = tái lập kết quả nghiên cứu."],
        ["anomaly", "Phân tích dữ liệu", "Instead of ignoring the statistical ", ", she investigated and found a hidden pattern.", "'Statistical anomaly' = điểm dữ liệu dị biệt."],
        ["correlation", "Thống kê ứng dụng", "There is a clear ", " between urban tree cover and lower summer temperatures.", "'Clear correlation' = mối tương quan rõ rệt."],
        ["methodology", "Luận văn thạc sĩ", "Chapter three explains our sampling strategy and survey ", " in detail.", "'Survey methodology' = phương pháp luận khảo sát."],
        ["rigorous", "Kiểm định chất lượng", "Aerospace alloys endure ", " stress tests before flying.", "'Rigorous stress tests' = bài kiểm tra sức chịu tải nghiêm ngặt."],
        ["phenomenon", "Khoa học tự nhiên", "A total solar eclipse is an awe-inspiring celestial ", ".", "'Celestial phenomenon' = hiện tượng thiên văn kỳ thú."],
        ["catalyst", "Lịch sử khoa học", "The invention of the microscope served as a ", " for modern biology.", "'Serve as a catalyst for' = làm chất xúc tác thúc đẩy."]
      ],
      scramble: [
        [["Newly discovered", "fossils shed", "fascinating light", "on how", "early birds evolved."], "Những hóa thạch mới phát hiện làm sáng tỏ cách loài chim sơ khai tiến hóa.", "Khám phá khoa học"],
        [["Basic scientific", "discoveries often", "pave the way", "for everyday", "modern inventions."], "Các khám phá khoa học cơ bản thường mở đường cho phát minh đời thường.", "Giá trị nghiên cứu cơ bản"],
        [["In light of", "the latest", "satellite data,", "scientists updated", "their climate models."], "Dựa trên dữ liệu vệ tinh mới nhất, các nhà khoa học đã cập nhật mô hình khí hậu.", "Khoa học khí hậu"],
        [["Even after decades", "of exploration,", "we have barely", "scratched the surface", "of deep oceans."], "Dù đã thám hiểm hàng thập kỷ, ta mới chỉ chạm bề nổi của đại dương sâu.", "Thám hiểm đại dương"],
        [["Remember that", "a strong correlation", "never automatically", "implies", "direct causation."], "Hãy nhớ rằng mối tương quan mạnh không bao giờ tự động đồng nghĩa nhân quả.", "Tư duy thống kê"]
      ],
      spot: [
        ["Số ít / Số nhiều học thuật", ["Northern", "lights", "are", "a", "rare", "phenomena", "near", "the", "equator."], 5, ["phenomenon", "phenomenons", "phenomenas", "phenomenal"], "Northern lights are a rare phenomenon near the equator.", "Sau mạo từ 'a' phải dùng số ít 'phenomenon' ('phenomena' là dạng số nhiều)."],
        ["Cấu trúc Consist / Comprise", ["The", "research", "team", "is", "comprised", "from", "twelve", "marine", "biologists."], 5, ["of", "with", "by", "in"], "The research team is comprised of twelve marine biologists.", "Dùng 'be comprised OF' (hoặc chủ động 'comprises twelve biologists')."],
        ["Giới từ với Result", ["The", "breakthrough", "resulted", "to", "a", "much", "safer", "diagnostic", "scan."], 3, ["in", "at", "for", "with"], "The breakthrough resulted in a much safer diagnostic scan.", "'Result IN + kết quả' (dẫn đến); 'result FROM + nguyên nhân' (bắt nguồn từ)."],
        ["Cấu trúc Prove", ["The", "data", "proved", "that", "the", "early", "hypothesis", "to be", "incomplete."], 7, ["was", "being", "is been", "were"], "The data proved that the early hypothesis was incomplete.", "Khi đã có 'that', theo sau là mệnh đề hoàn chỉnh có động từ chia thì ('was'), không dùng 'to be'."],
        ["Phân biệt Discover / Invent", ["Marie", "Curie", "invented", "two", "radioactive", "elements:", "polonium", "and", "radium."], 2, ["discovered", "created", "designed", "built"], "Marie Curie discovered two radioactive elements: polonium and radium.", "Nguyên tố tồn tại sẵn trong tự nhiên → dùng 'discover' (phát hiện); máy móc do con người chế tạo → dùng 'invent' (phát minh)."]
      ]
    },
    {
      day: 19,
      themeVi: "Y học, Dinh dưỡng & Tuổi thọ",
      themeEn: "Medicine, Nutrition & Longevity",
      quote: ["He who has health has hope; and he who has hope has everything.", "Thomas Carlyle", "Người có sức khỏe là có hy vọng; và người có hy vọng là có tất cả."],
      vocab: [
        ["longevity", "/lɒnˈdʒev.ə.ti/", "noun", "C1", "tuổi thọ cao, sự trường thọ khỏe mạnh", "Từ khóa rất 'hot' trong sức khỏe hiện đại ('healthspan and longevity').", "Strong social connections are linked to longevity just as much as diet and exercise.", "Mối quan hệ xã hội gắn bó liên quan đến tuổi thọ chẳng kém gì ăn uống và tập luyện."],
        ["preventive", "/prɪˈven.tɪv/", "adj", "C1", "mang tính phòng ngừa (bệnh tật trước khi phát sinh)", "Collocation chuẩn: 'preventive care / preventive medicine'.", "Annual check-ups are the cornerstone of effective preventive healthcare.", "Khám sức khỏe định kỳ là nền tảng của y học phòng ngừa hiệu quả."],
        ["metabolism", "/məˈtæb.əl.ɪ.zəm/", "noun", "B2", "quá trình trao đổi chất trong cơ thể", "Dùng rất thường xuyên khi bàn về dinh dưỡng, thể chất.", "Strength training preserves muscle mass and supports a healthy metabolism as we age.", "Tập kháng lực giữ khối cơ và hỗ trợ trao đổi chất khỏe mạnh khi ta lớn tuổi."],
        ["immunity", "/ɪˈmjuː.nə.ti/", "noun", "B2", "khả năng miễn dịch, sức đề kháng", "Cụm: 'boost immunity / herd immunity'.", "Consistent sleep and balanced micronutrients play a huge role in strengthening immunity.", "Ngủ đều giấc và đủ vi chất đóng vai trò lớn trong việc tăng cường miễn dịch."],
        ["chronic", "/ˈkrɒn.ɪk/", "adj", "C1", "mãn tính, kéo dài dai dẳng", "Trái nghĩa với 'acute' (cấp tính). Hay đi với 'pain', 'fatigue', 'stress'.", "Lifestyle adjustments can dramatically ease many chronic inflammatory conditions.", "Điều chỉnh lối sống có thể cải thiện đáng kể nhiều tình trạng viêm mãn tính."],
        ["therapeutic", "/ˌθer.əˈpjuː.tɪk/", "adj", "C1", "có tác dụng trị liệu, chữa lành (thể chất lẫn tinh thần)", "Dùng được cả trong y học lẫn đời thường ('gardening feels therapeutic').", "Many people find tending plants or baking deeply therapeutic after stressful weeks.", "Nhiều người thấy chăm cây hoặc làm bánh có tác dụng xoa dịu tinh thần tuyệt vời."],
        ["deficiency", "/dɪˈfɪʃ.ən.si/", "noun", "C1", "sự thiếu hụt (vitamin, khoáng chất)", "Collocation: 'vitamin D deficiency / iron deficiency'.", "Persistent afternoon fatigue can sometimes point to a simple iron deficiency.", "Mệt mỏi kéo dài buổi chiều đôi khi bắt nguồn từ tình trạng thiếu sắt đơn giản."],
        ["prescribe", "/prɪˈskraɪb/", "verb", "B2", "kê đơn thuốc; chỉ định liệu pháp", "Đừng nhầm với 'proscribe' (cấm đoán) hay 'subscribe' (đăng ký)!", "Doctors increasingly prescribe brisk daily walking alongside medication.", "Bác sĩ ngày càng khuyến nghị đi bộ nhanh hằng ngày song song với thuốc điều trị."],
        ["vitality", "/vaɪˈtæl.ə.ti/", "noun", "C1", "sức sống dồi dào, sinh lực tràn đầy", "Từ C1 giàu năng lượng hơn 'energy'.", "Her vitality at seventy-five inspires everyone at the neighborhood swimming club.", "Sinh lực tràn đầy của bà ở tuổi 75 truyền cảm hứng cho cả câu lạc bộ bơi."],
        ["diagnostic", "/ˌdaɪ.əɡˈnɒs.tɪk/", "adj", "C1", "thuộc về chẩn đoán y khoa", "Collocation: 'diagnostic tools / early diagnostic screening'.", "Portable diagnostic devices are bringing timely screening to remote villages.", "Thiết bị chẩn đoán cầm tay đang đưa tầm soát sớm đến các ngôi làng xa xôi."]
      ],
      expressions: [
        ["an ounce of prevention is worth a pound of cure", "Idiom", "phòng bệnh hơn chữa bệnh", "Thành ngữ y học kinh điển cực kỳ giá trị.", "Regular dental cleanings prove that an ounce of prevention is worth a pound of cure.", "Chăm sóc răng định kỳ chứng minh phòng bệnh luôn hơn chữa bệnh."],
        ["a balanced diet", "Expression", "chế độ ăn uống cân bằng đủ chất", "Cụm nền tảng nhưng nên kết hợp với từ vựng C1 như 'whole foods'.", "No supplement pill can truly replace a balanced diet rich in whole foods.", "Không viên thực phẩm chức năng nào thực sự thay thế được chế độ ăn cân bằng."],
        ["listen to your body", "Expression", "lắng nghe tín hiệu cơ thể bạn", "Lời khuyên sức khỏe rất tự nhiên và chuẩn bản xứ.", "Push yourself gently, yet always listen to your body when soreness signals rest.", "Hãy thử thách bản thân vừa phải, nhưng luôn lắng nghe cơ thể khi đau nhức báo hiệu cần nghỉ."],
        ["in good shape", "Expression", "có thể trạng tốt, dẻo dai khỏe mạnh", "Cụm tự nhiên cho thể lực ('stay in good shape').", "Cycling to work twice a week keeps him in remarkably good shape.", "Đạp xe đi làm hai buổi mỗi tuần giúp anh ấy giữ thể trạng cực tốt."],
        ["on the mend", "Idiom", "đang dần hồi phục khỏe lại sau ốm/chấn thương", "Thành ngữ ấm áp, bản xứ hơn 'getting better'.", "After resting her sprained ankle for ten days, she's finally on the mend.", "Sau mười ngày nghỉ ngơi vì bong gân cổ chân, cô ấy cuối cùng đã hồi phục dần."],
        ["a clean bill of health", "Idiom", "kết quả khám sức khỏe hoàn toàn bình thường khỏe mạnh", "Thành ngữ C1 cực hay sau buổi khám tổng quát.", "He was thrilled when the cardiologist gave him a clean bill of health.", "Anh ấy vui mừng khôn xiết khi bác sĩ tim mạch xác nhận sức khỏe hoàn toàn ổn."],
        ["wear and tear", "Expression", "sự hao mòn tự nhiên theo thời gian", "Dùng được cho cả khớp xương cơ thể lẫn máy móc, nhà cửa.", "Good running shoes cushion your knees against everyday wear and tear.", "Giày chạy tốt giúp giảm chấn cho đầu gối khỏi sự hao mòn hằng ngày."],
        ["build up stamina", "Expression", "rèn luyện tăng sức bền thể chất", "Collocation chuẩn thể thao & sức khỏe.", "Swimming steadily for twenty minutes is a joint-friendly way to build up stamina.", "Bơi đều hai mươi phút là cách rèn sức bền rất thân thiện với khớp."],
        ["watch what you eat", "Expression", "chú ý kiểm soát chế độ ăn uống", "Cách nói thân thiện hơn 'go on a strict diet'.", "Watching what you eat doesn't mean banning joy—it means prioritizing real nourishment.", "Chú ý ăn uống không có nghĩa là cấm đoán mọi niềm vui—mà là ưu tiên dinh dưỡng thật."],
        ["a sound mind in a sound body", "Idiom", "một tinh thần minh mẫn trong một cơ thể khỏe mạnh", "Châm ngôn cổ điển cực hợp chủ đề sức khỏe toàn diện.", "Daily movement embodies the old wisdom of a sound mind in a sound body.", "Vận động mỗi ngày thể hiện trọn vẹn triết lý tinh thần minh mẫn trong cơ thể khỏe mạnh."]
      ],
      speaking: [
        [1, "Phòng bệnh lúc nào cũng tốt hơn chữa bệnh.", "An ounce of prevention is always worth a pound of cure.", "Prevention is always far better than cure.", ["prevention", "worth a pound of cure"], "Thành ngữ cổ điển giúp câu nói ấn tượng ngay lập tức."],
        [1, "Hãy lắng nghe cơ thể bạn và nghỉ ngơi khi cần thiết.", "Listen to your body and take rest whenever you need it.", "Always listen to your body and rest when it tells you to.", ["Listen to your body", "rest"], "Diễn đạt tự nhiên, ấm áp như lời khuyên thật."],
        [2, "Sau hai tuần nghỉ ngơi vì chấn thương, cuối cùng anh ấy đang hồi phục dần.", "After resting for two weeks with an injury, he's finally on the mend.", "Following two weeks of rest after his injury, he is finally on the mend.", ["on the mend", "injury"], "'Be on the mend' chuẩn bản xứ hơn hẳn 'recovering slowly'."],
        [2, "Không có viên thuốc bổ nào thay thế được chế độ ăn cân bằng và giấc ngủ sâu.", "No supplement can replace a balanced diet and deep restorative sleep.", "Supplements can never replace a balanced diet and quality sleep.", ["supplement", "balanced diet"], "Tính từ 'restorative sleep' (giấc ngủ phục hồi) cực kỳ đắt giá."],
        [3, "Y học phòng ngừa và công cụ chẩn đoán sớm giúp phát hiện thiếu hụt vi chất hay bệnh mãn tính trước khi chúng trở nặng.", "Preventive medicine and early diagnostic tools help catch nutrient deficiencies or chronic conditions before they worsen.", "Early diagnostic screening and preventive care catch deficiencies and chronic illnesses before they escalate.", ["Preventive medicine", "diagnostic", "deficiencies", "chronic"], "Dùng chuẩn 4 từ khóa y khoa trình độ C1."],
        [3, "Bí quyết trường thọ và tràn đầy sinh lực không chỉ nằm ở trao đổi chất khỏe mạnh mà còn ở việc nuôi dưỡng các mối quan hệ ấm áp.", "The secret to longevity and lasting vitality lies not only in a healthy metabolism but also in nurturing warm relationships.", "Longevity and vitality depend not just on a strong metabolism, but equally on meaningful social bonds.", ["longevity", "vitality", "lies not only in", "metabolism"], "Cấu trúc 'lies not only in A but also in B' rất tinh tế."]
      ],
      upgrader: [
        ["Early screenings are the heart of ", "stopping illness before it starts", " healthcare.", ["preventive", "primitive", "protective of", "provocative"], 0, "'Preventive healthcare' = chăm sóc sức khỏe phòng ngừa."],
        ["A simple blood test revealed a mild vitamin D ", "harmful shortage", ".", ["efficiency", "deficiency", "proficiency", "sufficiency"], 1, "'Vitamin deficiency' = tình trạng thiếu hụt vitamin."],
        ["Many retirees maintain remarkable ", "lively energy and strength", " through daily walking.", ["mortality", "vitality", "formality", "mentality"], 1, "'Vitality' = sức sống, sinh lực dồi dào."],
        ["Gentle swimming is ", "healing and soothing", " for aching joints.", ["dramatic", "therapeutic", "automatic", "systematic"], 1, "'Therapeutic' = mang tính trị liệu, chữa lành."],
        ["Long-term ", "lasting for months or years", " inflammation raises heart risks.", ["acute", "chronic", "abrupt", "brief"], 1, "'Chronic' (mãn tính) đối lập với 'acute' (cấp tính)."]
      ],
      collocations: [
        ["preventive", "healthcare", "y học chăm sóc phòng ngừa", "Preventive healthcare lowers both suffering and hospital costs."],
        ["a clean bill", "of health", "kết quả khám khỏe mạnh bình thường", "She left the clinic smiling with a clean bill of health."],
        ["vitamin", "deficiency", "sự thiếu hụt vitamin", "Winter sunlight shortages can trigger vitamin D deficiency."],
        ["boost", "natural immunity", "tăng cường miễn dịch tự nhiên", "Colorful vegetables and good sleep boost natural immunity."],
        ["wear", "and tear", "sự hao mòn theo thời gian", "Strength training protects joints from daily wear and tear."],
        ["on", "the mend", "đang dần hồi phục khỏe lại", "Thanks for checking in—my cold is finally on the mend."]
      ],
      cloze: [
        ["longevity", "Nghiên cứu sức khỏe", "Regions known for extraordinary ", " share plant-rich diets and active daily walking.", "'Longevity' = tuổi thọ cao."],
        ["preventive", "Chính sách y tế", "Investing in ", " dental care saves patients from painful procedures later.", "'Preventive care' = chăm sóc phòng ngừa."],
        ["metabolism", "Dinh dưỡng thể hình", "Skipping meals erratically can leave your ", " and energy levels sluggish.", "'Metabolism' = sự trao đổi chất."],
        ["immunity", "Sức khỏe mùa đông", "Chronic stress suppresses ", " and makes minor colds linger longer.", "'Suppress immunity' = làm suy yếu hệ miễn dịch."],
        ["chronic", "Chăm sóc y khoa", "Ergonomic chairs help office workers avoid ", " lower-back stiffness.", "'Chronic stiffness' = tình trạng cứng/đau mãn tính."],
        ["therapeutic", "Thư giãn tinh thần", "Listening to rainfall recordings has a surprisingly ", " effect on anxious minds.", "'Therapeutic effect' = tác dụng xoa dịu trị liệu."],
        ["deficiency", "Xét nghiệm dinh dưỡng", "Leafy greens and legumes help prevent iron ", ".", "'Iron deficiency' = thiếu sắt."],
        ["prescribe", "Phòng khám hiện đại", "A thoughtful physician won't ", " antibiotics for a simple viral cold.", "'Prescribe antibiotics' = kê đơn thuốc kháng sinh."],
        ["vitality", "Lối sống năng động", "Staying curious and physically active preserves your ", " well into older age.", "'Preserve vitality' = giữ gìn sinh lực."],
        ["diagnostic", "Công nghệ y học", "AI assists radiologists by sharpening ", " accuracy on early scans.", "'Diagnostic accuracy' = độ chính xác trong chẩn đoán."]
      ],
      scramble: [
        [["No supplement pill", "can truly replace", "a balanced diet", "rich in", "whole foods."], "Không viên thực phẩm chức năng nào thực sự thay thế được bữa ăn cân bằng.", "Dinh dưỡng chuẩn"],
        [["He was thrilled", "when the doctor", "gave him", "a clean bill", "of health."], "Anh ấy rất vui khi bác sĩ xác nhận sức khỏe hoàn toàn bình thường.", "Khám sức khỏe định kỳ"],
        [["Regular check-ups", "prove that", "an ounce of prevention", "is worth", "a pound of cure."], "Khám định kỳ chứng minh phòng bệnh luôn hơn chữa bệnh.", "Y học phòng ngừa"],
        [["Good running shoes", "protect your knees", "against everyday", "wear and", "tear."], "Giày chạy tốt bảo vệ đầu gối của bạn khỏi sự hao mòn hằng ngày.", "Thể thao an toàn"],
        [["Strong social bonds", "contribute to", "longevity just as", "much as", "daily exercise."], "Các mối quan hệ gắn bó góp phần vào tuổi thọ chẳng kém gì tập luyện hằng ngày.", "Bí quyết sống khỏe"]
      ],
      spot: [
        ["Nhầm lẫn Prescribe / Subscribe", ["The", "doctor", "subscribed", "gentle", "stretching", "and", "rest", "for", "my", "shoulder."], 2, ["prescribed", "described", "inscribed", "transcribed"], "The doctor prescribed gentle stretching and rest for my shoulder.", "'Prescribe' = bác sĩ kê đơn/chỉ định điều trị; 'subscribe' = đăng ký theo dõi kênh/báo."],
        ["Giới từ với Suffer", ["Millions", "of", "adults", "suffer", "of", "chronic", "neck", "pain."], 4, ["from", "with", "by", "at"], "Millions of adults suffer from chronic neck pain.", "Cụm chuẩn là 'suffer FROM + bệnh tật/triệu chứng'."],
        ["Cấu trúc Enough", ["Are", "you", "getting", "sleep enough", "to", "recover", "after", "workouts?"], 3, ["enough sleep", "so much sleep", "sleeps enough", "enough of sleep"], "Are you getting enough sleep to recover after workouts?", "'Enough' đứng TRƯỚC danh từ ('enough sleep') và đứng SAU tính từ ('strong enough')."],
        ["Phân biệt Disease / Illness", ["She", "took", "two", "days", "off", "work", "because", "of", "a", "mild", "ill."], 10, ["illness.", "sick.", "diseaseful.", "illing."], "She took two days off work because of a mild illness.", "Sau tính từ 'mild' cần danh từ 'illness' ('ill' là tính từ)."],
        ["Cấu trúc Had better", ["You", "had", "better", "to see", "a", "specialist", "if", "the", "cough", "persists."], 3, ["see", "seeing", "saw", "for seeing"], "You had better see a specialist if the cough persists.", "'Had better' luôn đi với động từ nguyên mẫu KHÔNG 'to' ('had better see')."]
      ]
    }
  ]);

  // =========================================================================
  // BATCH 3: DAYS 20 – 25
  // =========================================================================
  registerCompactDays([
    {
      day: 20,
      themeVi: "Toàn cầu hóa & Thương mại quốc tế",
      themeEn: "Globalization & International Trade",
      quote: ["No nation was ever ruined by trade.", "Benjamin Franklin", "Chưa từng có quốc gia nào suy tàn vì giao thương cởi mở."],
      vocab: [
        ["tariff", "/ˈtær.ɪf/", "noun", "C1", "thuế quan đánh vào hàng xuất nhập khẩu", "Thuật ngữ kinh tế thương mại quốc tế cực kỳ phổ biến.", "Sudden import tariffs can raise prices for both manufacturers and everyday shoppers.", "Thuế quan nhập khẩu tăng đột ngột có thể đẩy giá lên cho cả nhà sản xuất lẫn người tiêu dùng."],
        ["interdependent", "/ˌɪn.tə.dɪˈpen.dənt/", "adj", "C1", "phụ thuộc lẫn nhau chặt chẽ", "Từ C1 siêu chuẩn cho chuỗi cung ứng và kinh tế toàn cầu.", "Modern economies are so interdependent that a port closure ripples across continents.", "Nền kinh tế hiện đại phụ thuộc lẫn nhau đến mức một cảng đóng cửa ảnh hưởng khắp các châu lục."],
        ["outsourcing", "/ˈaʊtˌsɔː.sɪŋ/", "noun", "B2", "thuê ngoài (dịch vụ hoặc sản xuất ở công ty/quốc gia khác)", "Rất phổ biến trong CNTT và sản xuất toàn cầu.", "Outsourcing routine manufacturing allowed the brand to focus on design and R&D.", "Thuê ngoài khâu sản xuất giúp thương hiệu tập trung vào thiết kế và nghiên cứu phát triển."],
        ["protectionism", "/prəˈtek.ʃən.ɪ.zəm/", "noun", "C1", "chủ nghĩa bảo hộ thương mại nội địa", "Trái nghĩa với 'free trade' (thương mại tự do).", "Economists debate whether trade protectionism shields local jobs or slows innovation.", "Các nhà kinh tế tranh luận liệu bảo hộ thương mại bảo vệ việc làm nội địa hay làm chậm đổi mới."],
        ["multinational", "/ˌmʌl.tiˈnæʃ.ən.əl/", "adj / noun", "B2", "đa quốc gia (tập đoàn hoạt động ở nhiều nước)", "Collocation: 'multinational corporations'.", "Multinational corporations must adapt products thoughtfully to local tastes.", "Các tập đoàn đa quốc gia phải điều chỉnh sản phẩm tinh tế theo thị hiếu bản địa."],
        ["commodity", "/kəˈmɒd.ə.ti/", "noun", "C1", "hàng hóa nguyên liệu thiết yếu (cà phê, dầu mỏ, lúa mì, kim loại)", "Thường dùng trong báo chí tài chính: 'commodity prices'.", "Weather disruptions in Brazil quickly influence global coffee commodity prices.", "Biến động thời tiết ở Brazil nhanh chóng tác động đến giá cà phê toàn cầu."],
        ["geopolitical", "/ˌdʒiː.əʊ.pəˈlɪt.ɪ.kəl/", "adj", "C1", "thuộc địa chính trị", "Cụm thời sự C1: 'geopolitical tensions / shifts'.", "Firms are diversifying factories across regions to reduce geopolitical risk.", "Các doanh nghiệp đa dạng hóa nhà máy khắp khu vực để giảm rủi ro địa chính trị."],
        ["subsidy", "/ˈsʌb.sɪ.di/", "noun", "C1", "khoản trợ cấp (của chính phủ cho một ngành hoặc hàng hóa)", "Số nhiều: 'subsidies'.", "Clean-tech subsidies helped bring solar panel costs down dramatically.", "Trợ cấp công nghệ xanh đã giúp kéo giảm mạnh chi phí pin mặt trời."],
        ["homogenization", "/həˌmɒdʒ.ə.naɪˈzeɪ.ʃən/", "noun", "C1", "sự đồng nhất hóa (khiến văn hóa bản địa mất nét riêng)", "Từ học thuật C1 đắt giá cho mặt trái của toàn cầu hóa.", "Critics fear global chain stores accelerate cultural homogenization on high streets.", "Giới phê bình lo ngại các chuỗi cửa hàng toàn cầu đẩy nhanh sự đồng nhất hóa văn hóa phố thị."],
        ["logistics", "/ləˈdʒɪs.tɪks/", "noun", "B2", "hậu cần, vận chuyển và quản lý chuỗi cung ứng", "Lưu ý: 'logistics' dù có 's' nhưng đi với động từ số ít khi chỉ ngành học/lĩnh vực!", "Smart tracking software has revolutionized maritime shipping logistics.", "Phần mềm theo dõi thông minh đã cách mạng hóa ngành hậu cần vận tải biển."]
      ],
      expressions: [
        ["supply chain", "Expression", "chuỗi cung ứng toàn cầu", "Cụm cốt lõi của thương mại hiện đại.", "Resilient brands maintain backup suppliers to protect their supply chain.", "Thương hiệu vững vàng luôn có nhà cung cấp dự phòng để bảo vệ chuỗi cung ứng."],
        ["global village", "Expression", "ngôi làng toàn cầu (thế giới thu nhỏ nhờ kết nối)", "Ẩn dụ nổi tiếng về toàn cầu hóa.", "High-speed internet and remote teams have turned our workplace into a global village.", "Internet tốc độ cao và nhóm làm việc từ xa biến công sở thành một ngôi làng toàn cầu."],
        ["open up new markets", "Expression", "mở ra những thị trường mới", "Collocation tự nhiên trong kinh doanh quốc tế.", "Free-trade agreements help local exporters open up new markets abroad.", "Hiệp định thương mại tự do giúp nhà xuất khẩu nội địa mở rộng thị trường mới."],
        ["cross-border", "Expression", "xuyên biên giới (thanh toán, thương mại, hợp tác)", "Tính từ ghép cực phổ biến trong tài chính & công nghệ.", "Instant cross-border payments make hiring international freelancers effortless.", "Thanh toán xuyên biên giới tức thì giúp việc thuê nhân sự quốc tế trở nên dễ dàng."],
        ["cultural exchange", "Expression", "giao lưu văn hóa giữa các quốc gia", "Cụm tích cực nổi bật về toàn cầu hóa.", "Cinema, cuisine, and music thrive through continuous cultural exchange.", "Điện ảnh, ẩm thực và âm nhạc phát triển rực rỡ nhờ giao lưu văn hóa liên tục."],
        ["economies of scale", "Expression", "lợi thế kinh tế nhờ quy mô lớn (sản xuất nhiều → giá đơn vị giảm)", "Thuật ngữ kinh tế C1 cực kỳ ấn tượng.", "Economies of scale allow large battery plants to lower EV prices.", "Lợi thế quy mô giúp các nhà máy pin lớn hạ giá thành xe điện."],
        ["a ripple effect", "Expression", "hiệu ứng gợn sóng lan tỏa dây chuyền", "Hình ảnh C1 cực đẹp cho nền kinh tế liên kết.", "A semiconductor shortage creates a ripple effect across cars, laptops, and phones.", "Thiếu hụt chip bán dẫn tạo hiệu ứng dây chuyền sang ô tô, laptop và điện thoại."],
        ["think globally, act locally", "Expression", "tư duy toàn cầu, hành động sát thực tế địa phương", "Châm ngôn vàng trong chiến lược quốc tế.", "Successful regional brands think globally and act locally in every market.", "Thương hiệu khu vực thành công luôn tư duy toàn cầu nhưng hành động sát bản địa."],
        ["on the global stage", "Expression", "trên vũ đài quốc tế", "Cụm sang trọng khi nói về vị thế quốc gia hoặc doanh nghiệp.", "Vietnamese tech engineers are rapidly earning respect on the global stage.", "Kỹ sư công nghệ Việt Nam đang nhanh chóng khẳng định vị thế trên trường quốc tế."],
        ["race to the bottom", "Idiom", "cuộc đua xuống đáy (cạnh tranh hạ chuẩn lương/môi trường để cắt giá)", "Thành ngữ sắc bén khi phản biện mặt trái toàn cầu hóa.", "Strong labor standards prevent global manufacturing from becoming a race to the bottom.", "Tiêu chuẩn lao động vững chắc ngăn sản xuất toàn cầu biến thành cuộc đua xuống đáy."]
      ],
      speaking: [
        [1, "Chuỗi cung ứng toàn cầu ngày nay phụ thuộc lẫn nhau vô cùng chặt chẽ.", "Today's global supply chains are deeply interdependent.", "Modern global supply chains are remarkably interdependent.", ["supply chains", "interdependent"], "Tính từ 'interdependent' súc tích và chuẩn xác hơn 'depend on each other'."],
        [1, "Những thương hiệu thông minh luôn tư duy toàn cầu và hành động sát địa phương.", "Smart brands always think globally and act locally.", "Successful brands think globally while acting locally.", ["think globally", "act locally"], "Châm ngôn thương mại gọn gàng, cực tự nhiên."],
        [2, "Một sự gián đoạn hậu cần nhỏ ở cảng biển có thể tạo hiệu ứng dây chuyền khắp châu lục.", "A minor logistics disruption at a port can trigger a ripple effect across continents.", "Even a small logistics delay at one port causes a ripple effect worldwide.", ["logistics", "ripple effect"], "Kết hợp 'trigger a ripple effect' nghe rất sắc sảo."],
        [2, "Hiệp định thương mại giúp doanh nghiệp mở thị trường mới và tận dụng lợi thế quy mô.", "Trade agreements help firms open up new markets and benefit from economies of scale.", "Free trade lets companies open new markets and achieve economies of scale.", ["open up new markets", "economies of scale"], "Hai thuật ngữ kinh tế chuẩn mực giúp nâng điểm C1."],
        [3, "Dù toàn cầu hóa thúc đẩy giao lưu văn hóa sôi nổi, giới phê bình lo ngại các chuỗi lớn sẽ đẩy nhanh sự đồng nhất hóa văn hóa phố thị.", "Although globalization sparks vibrant cultural exchange, critics worry major chains accelerate urban cultural homogenization.", "While globalization enriches cultural exchange, critics fear global chains drive cultural homogenization.", ["cultural exchange", "homogenization"], "Cấu trúc tương phản sắc bén rất chuẩn cho IELTS Speaking/Writing."],
        [3, "Trước những rủi ro địa chính trị và thuế quan bất ngờ, nhiều tập đoàn đa quốc gia đang đa dạng hóa nhà máy thay vì chỉ dựa vào thuê ngoài tại một nơi.", "Facing geopolitical risks and sudden tariffs, many multinational firms are diversifying factories instead of relying on outsourcing in a single hub.", "Because of geopolitical tensions and abrupt tariffs, multinationals are spreading production rather than outsourcing to one region.", ["geopolitical", "tariffs", "multinational", "outsourcing"], "Phân tích kinh tế vĩ mô trôi chảy bằng 4 từ khóa C1."]
      ],
      upgrader: [
        ["Global markets have grown deeply ", "relying closely on one another", ".", ["independent", "interdependent", "indifferent", "inconsistent"], 1, "'Interdependent' (phụ thuộc lẫn nhau) ≠ 'independent' (độc lập)."],
        ["Government ", "financial support grants", " accelerated electric bus adoption.", ["subsidies", "subtitles", "suburbs", "substances"], 0, "'Government subsidies' = các khoản trợ cấp từ nhà nước."],
        ["Global fast-food chains can lead to cultural ", "making everything look identical", ".", ["organization", "homogenization", "modernization", "specialization"], 1, "'Cultural homogenization' = sự đồng nhất hóa văn hóa."],
        ["A sudden port strike sends a ", "spreading chain reaction", " through retail shelves.", ["ripple effect", "water drop", "wave jump", "flow hit"], 0, "'Send a ripple effect through' là cụm ẩn dụ C1 rất đẹp."],
        ["New import ", "taxes on foreign goods", " immediately affected raw steel prices.", ["barriers of", "tariffs", "tickets", "tolls"], 1, "'Import tariffs' = thuế quan nhập khẩu."]
      ],
      collocations: [
        ["global", "supply chain", "chuỗi cung ứng toàn cầu", "Real-time sensors give visibility across a global supply chain."],
        ["economies", "of scale", "lợi thế kinh tế nhờ quy mô", "Bulk purchasing unlocks strong economies of scale."],
        ["a ripple", "effect", "hiệu ứng dây chuyền lan tỏa", "Interest rate shifts create a ripple effect in housing."],
        ["cultural", "homogenization", "sự đồng nhất hóa văn hóa", "Supporting local artisans counters cultural homogenization."],
        ["on the", "global stage", "trên trường quốc tế", "Local studios are competing boldly on the global stage."],
        ["geopolitical", "tensions", "căng thẳng địa chính trị", "Investors watch geopolitical tensions closely."],
      ],
      cloze: [
        ["tariff", "Chính sách thương mại", "Removing the agricultural ", " lowered grocery costs for millions of families.", "'Agricultural tariff' = thuế quan nông sản."],
        ["interdependent", "Kinh tế thế giới", "Climate and trade remind us how ", " every country on Earth truly is.", "'Interdependent' = gắn kết phụ thuộc lẫn nhau."],
        ["outsourcing", "Quản trị vận hành", "Some firms are reconsidering ", " when quality control matters most.", "'Outsourcing' = hình thức thuê ngoài."],
        ["protectionism", "Tranh luận kinh tế", "Excessive ", " often invites retaliatory taxes from trading partners.", "'Protectionism' = chủ nghĩa bảo hộ thương mại."],
        ["multinational", "Sự nghiệp quốc tế", "Working at a ", " corporation exposes you to diverse management styles.", "'Multinational corporation' = tập đoàn đa quốc gia."],
        ["commodity", "Thị trường hàng hóa", "Crude oil, wheat, and copper are among the most actively traded ", " markets.", "'Commodity markets' = thị trường hàng hóa nguyên liệu."],
        ["geopolitical", "Quản trị rủi ro", "Supply planners now factor ", " stability into every factory decision.", "'Geopolitical stability' = sự ổn định địa chính trị."],
        ["subsidy", "Chính sách xanh", "A direct ", " for rooftop solar helped middle-income households switch quickly.", "'Direct subsidy' = khoản trợ cấp trực tiếp."],
        ["homogenization", "Đô thị & văn hóa", "Independent bookstores resist the ", " of modern shopping districts.", "'Homogenization' = sự đơn điệu đồng nhất hóa."],
        ["logistics", "Thương mại điện tử", "Same-day delivery relies on tightly coordinated warehouse ", ".", "'Warehouse logistics' = hậu cần kho vận."]
      ],
      scramble: [
        [["A semiconductor", "shortage creates", "a ripple effect", "across cars", "and smartphones."], "Thiếu hụt chip bán dẫn tạo hiệu ứng lan tỏa sang ô tô và điện thoại.", "Chuỗi cung ứng"],
        [["Successful regional", "brands always", "think globally", "and act", "locally."], "Thương hiệu khu vực thành công luôn tư duy toàn cầu và hành động bản địa.", "Chiến lược thị trường"],
        [["Instant cross-border", "payments make", "hiring international", "talent effortless."], "Thanh toán xuyên biên giới tức thì giúp tuyển nhân tài quốc tế nhẹ nhàng.", "Làm việc toàn cầu"],
        [["Economies of scale", "allow large", "battery plants", "to lower", "vehicle prices."], "Lợi thế quy mô giúp các nhà máy pin lớn hạ giá thành xe.", "Kinh tế sản xuất"],
        [["Local tech", "engineers are", "rapidly earning", "respect on", "the global stage."], "Kỹ sư công nghệ nội địa đang nhanh chóng được nể trọng trên trường quốc tế.", "Tự hào chuyên môn"]
      ],
      spot: [
        ["Cụm Economics / Logistics số ít", ["Modern", "maritime", "logistics", "are", "a", "fascinating", "field", "to", "study."], 3, ["is", "were", "have been", "being"], "Modern maritime logistics is a fascinating field to study.", "Khi chỉ một ngành học/lĩnh vực ('logistics', 'economics', 'physics'), chia động từ SỐ ÍT ('is')."],
        ["Cấu trúc Despite + N", ["Despite", "the", "tariffs", "increased,", "demand", "for", "specialty", "coffee", "stayed", "strong."], 0, ["Although", "In spite of", "Even", "Because of"], "Although the tariffs increased, demand for specialty coffee stayed strong.", "Trước mệnh đề có chủ-vị ('the tariffs increased') dùng 'Although', không dùng 'Despite'."],
        ["Giới từ với Adapt", ["Global", "brands", "must", "adapt", "their", "menus", "with", "local", "preferences."], 6, ["to", "for", "at", "on"], "Global brands must adapt their menus to local preferences.", "Động từ 'adapt' đi với giới từ 'TO' ('adapt something to something')."],
        ["Phân biệt Abroad / Board", ["Expanding", "into", "abroad", "markets", "requires", "patient", "research."], 2, ["foreign", "oversea", "internationally", "abroads"], "Expanding into foreign markets requires patient research.", "'Abroad' là trạng từ (go/live abroad), không đứng trước danh từ để làm tính từ — hãy dùng 'foreign / overseas markets'."],
        ["Mạo từ trước tên quốc gia", ["Trade", "between", "Vietnam", "and", "United", "States", "has", "grown", "steadily."], 4, ["the United", "an United", "a United", "Uniteds"], "Trade between Vietnam and the United States has grown steadily.", "Tên quốc gia có từ 'States / Kingdom / Republic' phải có mạo từ 'THE' ('the United States')."]
      ]
    },
    {
      day: 21,
      themeVi: "Đạo đức AI & Quyền riêng tư số",
      themeEn: "AI Ethics & Digital Privacy",
      quote: ["Privacy is not something that I'm merely entitled to; it's an absolute prerequisite.", "Marlon Brando", "Quyền riêng tư không chỉ là đặc quyền ta được hưởng; đó là điều kiện tiên quyết."],
      vocab: [
        ["algorithmic", "/ˌæl.ɡəˈrɪð.mɪk/", "adj", "C1", "thuộc về thuật toán", "Collocation thời sự: 'algorithmic bias' (thiên kiến thuật toán).", "Auditors check hiring software carefully to eliminate algorithmic bias.", "Kiểm toán viên rà soát phần mềm tuyển dụng để loại bỏ thiên kiến thuật toán."],
        ["surveillance", "/səˈveɪ.ləns/", "noun", "C1", "sự giám sát chặt chẽ (camera, theo dõi dữ liệu)", "Chú ý chính tả: 'sur-veil-lance' (không đếm được).", "Citizens debate where public safety ends and intrusive digital surveillance begins.", "Người dân tranh luận ranh giới giữa an toàn công cộng và giám sát số xâm phạm."],
        ["consent", "/kənˈsent/", "noun / verb", "C1", "sự đồng thuận có hiểu biết rõ ràng", "Cụm vàng pháp lý & công nghệ: 'informed consent'.", "Apps must obtain clear, informed consent before recording voice data.", "Ứng dụng phải nhận được sự đồng thuận rõ ràng trước khi ghi lại dữ liệu giọng nói."],
        ["deepfake", "/ˈdiːp.feɪk/", "noun", "C1", "video/âm thanh giả mạo chân thật tạo bằng AI", "Từ khóa cực kỳ thời sự về an toàn thông tin.", "Banks are deploying voice-verification upgrades to counter deepfake scams.", "Ngân hàng đang nâng cấp xác thực giọng nói để chống lừa đảo deepfake."],
        ["anonymize", "/əˈnɒn.ɪ.maɪz/", "verb", "C1", "ẩn danh hóa dữ liệu cá nhân trước khi phân tích", "Thuật ngữ chuẩn mực trong bảo mật dữ liệu.", "Hospitals strictly anonymize patient records before sharing them with researchers.", "Bệnh viện ẩn danh hóa nghiêm ngặt hồ sơ bệnh nhân trước khi chia sẻ nghiên cứu."],
        ["oversight", "/ˈəʊ.və.saɪt/", "noun", "C1", "sự giám sát quản lý của con người; (nghĩa 2: sơ suất bỏ sót)", "Collocation AI: 'human oversight' (sự giám sát của con người).", "High-stakes medical AI tools must always operate under trained human oversight.", "Công cụ AI y khoa rủi ro cao phải luôn hoạt động dưới sự giám sát của con người."],
        ["governance", "/ˈɡʌv.ən.əns/", "noun", "C1", "cơ chế quản trị, bộ khung luật lệ điều hành", "Cụm C1: 'AI governance / data governance'.", "International AI governance requires cooperation among engineers, ethicists, and lawmakers.", "Quản trị AI quốc tế đòi hỏi hợp tác giữa kỹ sư, chuyên gia đạo đức và nhà lập pháp."],
        ["biometric", "/ˌbaɪ.əʊˈmet.rɪk/", "adj", "C1", "sinh trắc học (vân tay, khuôn mặt, mống mắt)", "Rất phổ biến trên điện thoại và ngân hàng số.", "Biometric login is convenient, yet leaked fingerprints can never be reset like passwords.", "Đăng nhập sinh trắc học tiện lợi, nhưng dấu vân tay bị lộ không thể đổi lại như mật khẩu."],
        ["copyright", "/ˈkɒp.i.raɪt/", "noun", "B2", "bản quyền sở hữu trí tuệ", "Chủ đề nóng nhất giữa AI tạo sinh và giới nghệ sĩ.", "Illustrators are demanding clearer copyright rules for datasets used to train AI.", "Giới họa sĩ đang yêu cầu luật bản quyền rõ ràng hơn cho dữ liệu huấn luyện AI."],
        ["traceable", "/ˈtreɪ.sə.bəl/", "adj", "C1", "có thể truy xuất nguồn gốc minh bạch", "Cụm: 'traceable origins / digital watermarks'.", "Digital watermarks could make AI-generated media easily traceable.", "Dấu thủy ấn số có thể giúp nội dung tạo bởi AI dễ dàng truy xuất nguồn gốc."]
      ],
      expressions: [
        ["black box", "Expression", "hộp đen (hệ thống phức tạp không rõ cách nó ra quyết định bên trong)", "Ẩn dụ nổi tiếng nhất trong lĩnh vực trí tuệ nhân tạo.", "Patients deserve explanations rather than trusting an opaque black box.", "Bệnh nhân xứng đáng nhận lời giải thích thay vì tin mù quáng vào một hộp đen."],
        ["data breach", "Expression", "vụ rò rỉ dữ liệu nghiêm trọng", "Thuật ngữ an ninh mạng thiết yếu.", "After a major data breach, rebuilding customer trust takes years.", "Sau một vụ rò rỉ dữ liệu lớn, việc lấy lại niềm tin khách hàng mất nhiều năm."],
        ["opt out of", "Phrasal Verb", "chủ động từ chối tham gia (chia sẻ dữ liệu, nhận quảng cáo)", "Rất thực tế khi cài đặt quyền riêng tư trên ứng dụng.", "Privacy-friendly apps let you opt out of ad tracking with a single tap.", "Ứng dụng tôn trọng quyền riêng tư cho phép bạn tắt theo dõi quảng cáo chỉ bằng một chạm."],
        ["red flag", "Idiom", "dấu hiệu cảnh báo nguy hiểm", "Dùng siêu linh hoạt cho cả bảo mật, công việc lẫn quan hệ.", "A free flashlight app asking for your contacts list is an obvious red flag.", "Một ứng dụng đèn pin miễn phí đòi truy cập danh bạ là dấu hiệu cảnh báo rõ ràng."],
        ["terms and conditions", "Expression", "điều khoản và điều kiện sử dụng", "Cụm hằng ngày nhưng rất hay xuất hiện trong chủ đề quyền riêng tư.", "Hardly anyone reads fifty pages of dense legal terms and conditions.", "Hầu như chẳng ai đọc nổi năm mươi trang điều khoản pháp lý dày đặc."],
        ["human in the loop", "Expression", "con người giữ vai trò kiểm soát cuối cùng trong quy trình AI", "Thuật ngữ C1 cực chuẩn trong thiết kế hệ thống AI an toàn.", "Keeping a human in the loop prevents automated errors from hurting real people.", "Giữ con người kiểm soát trong vòng lặp giúp ngăn lỗi tự động làm hại người thật."],
        ["digital footprint", "Expression", "dấu chân số (toàn bộ dữ liệu bạn để lại trên mạng)", "Cụm nền tảng của công dân số hiện đại.", "Reviewing privacy settings yearly helps shrink your unnecessary digital footprint.", "Rà soát cài đặt quyền riêng tư hằng năm giúp thu gọn dấu chân số không cần thiết."],
        ["ethical dilemma", "Expression", "thế tiến thoái lưỡng nan về đạo đức", "Cụm đắt giá cho bài luận và thảo luận AI.", "Self-driving vehicles raise fascinating ethical dilemmas around split-second decisions.", "Xe tự lái đặt ra những bài toán đạo đức thú vị về các quyết định trong tích tắc."],
        ["strike the right chord", "Idiom", "chạm đúng điểm cân bằng/tâm lý mong muốn", "Dùng tốt cho cả chính sách công lẫn truyền thông.", "Practical rules must strike the right chord between innovation and safety.", "Quy định thực tế phải tìm đúng điểm cân bằng giữa đổi mới và an toàn."],
        ["err on the side of caution", "Idiom", "thận trọng còn hơn chủ quan (nghiêng về phía an toàn)", "Thành ngữ C1 cực kỳ thanh lịch cho quản trị rủi ro.", "When handling children's data, platforms should always err on the side of caution.", "Khi xử lý dữ liệu trẻ em, nền tảng luôn cần nghiêng về phía thận trọng tối đa."]
      ],
      speaking: [
        [1, "Một ứng dụng đòi quá nhiều quyền truy cập là dấu hiệu cảnh báo rõ ràng.", "An app asking for too many permissions is a clear red flag.", "Any app demanding unnecessary permissions is an obvious red flag.", ["permissions", "red flag"], "'Red flag' là cách nói hiện đại, ngắn gọn và cực tự nhiên."],
        [1, "Người dùng nên được quyền từ chối theo dõi dữ liệu chỉ bằng một chạm.", "Users should be able to opt out of data tracking with one tap.", "People deserve an easy way to opt out of tracking.", ["opt out of", "tracking"], "Phrasal verb 'opt out of' chuẩn ngôn ngữ công nghệ bản xứ."],
        [2, "Khi xử lý dữ liệu sinh trắc học, các công ty luôn nên nghiêng về phía thận trọng.", "When handling biometric data, companies should always err on the side of caution.", "Firms handling biometric information must err on the side of caution.", ["biometric", "err on the side of caution"], "Thành ngữ C1 cực kỳ tinh tế cho quản trị rủi ro."],
        [2, "Bệnh viện cần ẩn danh hóa hồ sơ và xin sự đồng thuận rõ ràng trước khi huấn luyện AI.", "Hospitals must anonymize records and obtain informed consent before training AI.", "Medical records must be anonymized with informed consent prior to AI training.", ["anonymize", "informed consent"], "Hai cụm thuật ngữ chuẩn mực về quyền riêng tư dữ liệu."],
        [3, "Vì các mô hình hộp đen có thể ẩn chứa thiên kiến thuật toán, việc giữ con người giám sát trong quy trình là điều kiện thiết yếu.", "Because black-box models can hide algorithmic bias, keeping human oversight in the loop is essential.", "Since black boxes may perpetuate algorithmic bias, strong human oversight remains vital.", ["black-box", "algorithmic bias", "human oversight"], "Lập luận đạo đức AI cực kỳ sắc bén ở trình độ C1."],
        [3, "Khung quản trị AI hiệu quả cần bảo vệ bản quyền nghệ sĩ và giúp nội dung deepfake có thể truy xuất nguồn gốc mà không bóp nghẹt đổi mới.", "Effective AI governance should protect artists' copyright and make deepfakes traceable without stifling innovation.", "Smart AI governance must defend copyright and keep deepfakes traceable while still allowing innovation.", ["governance", "copyright", "deepfakes", "traceable"], "Dùng động từ 'stifle innovation' (bóp nghẹt sáng tạo) chuẩn C1+!"]
      ],
      upgrader: [
        ["Researchers must ", "remove all personal identity details from", " survey datasets.", ["memorize", "anonymize", "minimize", "harmonize"], 1, "'Anonymize' = ẩn danh hóa dữ liệu cá nhân."],
        ["Automated loan decisions require strong human ", "supervision and review", ".", ["eyesight", "oversight", "insight", "hindsight"], 1, "Phân biệt bộ 4 từ cực hay: 'oversight' (giám sát), 'insight' (hiểu biết sâu), 'hindsight' (nhìn lại quá khứ), 'foresight' (tầm nhìn xa)."],
        ["Platforms must ask for ", "clear and knowledgeable permission", " before sharing personal metrics.", ["informed consent", "known agree", "clear okay", "smart allow"], 0, "'Informed consent' là thuật ngữ chuẩn quốc tế."],
        ["Widespread facial ", "constant monitoring", " sparked intense privacy debates.", ["allowance", "surveillance", "maintenance", "attendance"], 1, "'Surveillance' = sự giám sát bằng camera/công nghệ."],
        ["Watermarking makes synthetic clips easily ", "able to be tracked to their source", ".", ["portable", "traceable", "payable", "durable"], 1, "'Traceable' = có thể truy xuất nguồn gốc."]
      ],
      collocations: [
        ["algorithmic", "bias", "thiên kiến của thuật toán", "Diverse training data helps minimize algorithmic bias."],
        ["informed", "consent", "sự đồng thuận có đầy đủ thông tin", "Ethics boards strictly require informed consent."],
        ["human", "oversight", "sự giám sát của con người", "Autonomous tools still demand accountable human oversight."],
        ["data", "breach", "sự cố rò rỉ dữ liệu", "Encryption softens the blow if a data breach occurs."],
        ["opt out", "of tracking", "từ chối bị theo dõi dữ liệu", "Check browser settings to opt out of tracking cookies."],
        ["err on the", "side of caution", "ưu tiên sự thận trọng an toàn", "With sensitive records, always err on the side of caution."]
      ],
      cloze: [
        ["algorithmic", "Công bằng số", "Independent audits can detect hidden ", " discrimination in credit scoring.", "'Algorithmic discrimination' = phân biệt đối xử do thuật toán."],
        ["surveillance", "Quyền công dân", "Critics warn that unchecked ", " chills freedom of expression.", "'Unchecked surveillance' = sự giám sát thiếu kiểm soát."],
        ["consent", "Luật dữ liệu", "No platform should sell your location history without explicit ", ".", "'Explicit consent' = sự đồng ý rõ ràng."],
        ["deepfake", "An ninh mạng", "Verify urgent video calls from executives to avoid falling for a ", ".", "'Deepfake' = video giả mạo bằng AI."],
        ["anonymize", "Y tế số", "Engineers built a pipeline to ", " customer logs automatically each night.", "'Anonymize logs' = ẩn danh hóa nhật ký người dùng."],
        ["oversight", "Quản trị rủi ro", "Fully automated grading without teacher ", " can misjudge creative essays.", "'Teacher oversight' = sự giám sát của giáo viên."],
        ["governance", "Chính sách công nghệ", "Global summits are drafting shared principles for ethical AI ", ".", "'AI governance' = quản trị trí tuệ nhân tạo."],
        ["biometric", "Bảo mật di động", "Your phone stores ", " templates locally inside a secure chip.", "'Biometric templates' = dữ liệu mẫu sinh trắc học."],
        ["copyright", "Sở hữu trí tuệ", "Musicians updated ", " agreements to address AI voice cloning.", "'Copyright agreements' = thỏa thuận bản quyền."],
        ["traceable", "Minh bạch số", "Open provenance standards keep edited photos ", " back to the original camera.", "'Traceable back to' = truy xuất ngược lại được nguồn gốc."]
      ],
      scramble: [
        [["Privacy-friendly apps", "let you", "opt out of", "ad tracking", "in seconds."], "Ứng dụng tôn trọng quyền riêng tư cho phép bạn tắt theo dõi quảng cáo trong vài giây.", "Quyền riêng tư số"],
        [["Keeping a human", "in the loop", "prevents automated", "errors from", "causing harm."], "Giữ con người kiểm soát trong vòng lặp giúp ngăn lỗi tự động gây hại.", "AI an toàn"],
        [["When handling", "sensitive records,", "companies should", "always err on", "the side of caution."], "Khi xử lý hồ sơ nhạy cảm, doanh nghiệp luôn nên ưu tiên sự thận trọng tối đa.", "Quản trị dữ liệu"],
        [["After a major", "data breach,", "rebuilding public", "trust takes", "many years."], "Sau một vụ rò rỉ dữ liệu lớn, việc xây dựng lại niềm tin công chúng mất nhiều năm.", "An ninh mạng"],
        [["Reviewing your", "privacy settings", "helps shrink", "your unnecessary", "digital footprint."], "Rà soát cài đặt quyền riêng tư giúp thu gọn dấu chân số không cần thiết.", "Thói quen công dân số"]
      ],
      spot: [
        ["Cấu trúc Without + V-ing", ["Apps", "must", "not", "collect", "audio", "without", "ask", "for", "consent."], 6, ["asking", "to ask", "asked", "asks"], "Apps must not collect audio without asking for consent.", "Sau giới từ ('without', 'before', 'by'), động từ luôn ở dạng V-ing ('asking')."],
        ["Phân biệt Privacy / Private", ["Protecting", "user", "private", "is", "a", "top", "engineering", "priority."], 2, ["privacy", "privately", "privates", "privateness"], "Protecting user privacy is a top engineering priority.", "Vị trí tân ngữ cần danh từ 'privacy' (quyền riêng tư); 'private' là tính từ."],
        ["Giới từ với Protect", ["Encryption", "protects", "personal", "chats", "against of", "unauthorized", "interception."], 4, ["from", "with", "over", "to"], "Encryption protects personal chats from unauthorized interception.", "Dùng 'protect A FROM B' hoặc 'protect A AGAINST B' (không ghép 'against of')."],
        ["Cấu trúc Hardly", ["Hardly", "nobody", "reads", "all", "fifty", "pages", "of", "the", "terms."], 1, ["anyone", "no one", "none", "nothing"], "Hardly anyone reads all fifty pages of the terms.", "'Hardly' đã mang nghĩa phủ định nên tránh phủ định kép với 'nobody' → dùng 'Hardly anyone'."],
        ["Cấu trúc Deserve", ["Every", "citizen", "deserves", "knowing", "how", "their", "data", "is", "used."], 3, ["to know", "know", "known", "for knowing"], "Every citizen deserves to know how their data is used.", "Cụm chuẩn là 'deserve TO DO something' (xứng đáng được làm gì)."]
      ]
    },
    {
      day: 22,
      themeVi: "Quan hệ cá nhân & Trí tuệ cảm xúc",
      themeEn: "Relationships & Emotional Intelligence",
      quote: ["Between stimulus and response there is a space. In that space is our power to choose our response.", "Viktor E. Frankl", "Giữa tác động và phản ứng luôn có một khoảng lặng. Trong khoảng lặng ấy là quyền tự do chọn cách ứng xử của ta."],
      vocab: [
        ["boundary", "/ˈbaʊn.dər.i/", "noun", "B2", "ranh giới lành mạnh (tôn trọng cảm xúc, thời gian của nhau)", "Cụm cực quan trọng: 'set healthy boundaries'.", "Setting clear personal boundaries actually deepens trust rather than pushing people away.", "Thiết lập ranh giới cá nhân rõ ràng thực chất giúp niềm tin sâu sắc hơn thay vì đẩy người khác ra xa."],
        ["vulnerable", "/ˈvʌl.nər.ə.bəl/", "adj", "C1", "dễ tổn thương; dám mở lòng chân thật không phòng vệ", "Trong tâm lý quan hệ, 'being vulnerable' là dấu hiệu của sự dũng cảm tin cậy.", "True intimacy grows when both friends feel safe enough to be vulnerable.", "Sự thân thiết thực sự lớn lên khi cả hai người bạn cảm thấy đủ an toàn để mở lòng."],
        ["validate", "/ˈvæl.ɪ.deɪt/", "verb", "C1", "công nhận, lắng nghe và thấu hiểu cảm xúc của ai đó", "Từ khóa EQ hiện đại: 'validate someone's feelings'.", "Sometimes people don't want instant advice—they simply want you to validate their feelings.", "Đôi khi người ta không cần lời khuyên ngay—họ chỉ muốn bạn lắng nghe và công nhận cảm xúc của họ."],
        ["reciprocate", "/rɪˈsɪp.rə.keɪt/", "verb", "C1", "đáp lại tương xứng (tình cảm, sự tử tế, nỗ lực)", "Từ C1 cực đẹp cho sự cân bằng trong mọi mối quan hệ.", "Healthy friendships thrive when both sides naturally reciprocate kindness and effort.", "Tình bạn lành mạnh bền chặt khi cả hai bên tự nhiên đáp lại sự tử tế và nỗ lực cho nhau."],
        ["resentment", "/rɪˈzent.mənt/", "noun", "C1", "sự oán giận âm ỉ kéo dài (thường do không nói ra)", "Collocation: 'harbor / build up resentment'.", "Saying yes when you mean no quietly breeds resentment over time.", "Cứ gật đầu khi lòng muốn từ chối sẽ âm thầm nuôi dưỡng sự ấm ức theo thời gian."],
        ["compassion", "/kəmˈpæʃ.ən/", "noun", "C1", "lòng trắc ẩn, sự nhân hậu dịu dàng muốn xoa dịu nỗi đau", "Cụm đẹp: 'self-compassion' (lòng bao dung với chính mình).", "Practicing self-compassion after a mistake helps you recover faster than harsh self-criticism.", "Tập bao dung với bản thân sau sai sót giúp bạn hồi phục nhanh hơn nhiều so với tự dằn vặt."],
        ["reassurance", "/ˌriː.əˈʃʊə.rəns/", "noun", "C1", "lời trấn an ấm áp giúp ai đó yên tâm", "Danh từ của 'reassure'.", "A brief text of reassurance before her presentation meant the world to her.", "Một tin nhắn trấn an ngắn trước buổi thuyết trình có ý nghĩa vô cùng lớn với cô ấy."],
        ["estranged", "/ɪˈstreɪndʒd/", "adj", "C1", "xa cách, rạn nứt không còn liên lạc như trước", "Dùng trang trọng cho người thân hoặc bạn cũ lâu ngày xa cách.", "After ten years of silence, the estranged siblings finally reconnected over tea.", "Sau mười năm im lặng, hai anh em từng xa cách cuối cùng đã kết nối lại bên tách trà."],
        ["sincere", "/sɪnˈsɪər/", "adj", "B2", "chân thành, thật lòng", "Collocation: 'a sincere apology / sincere gratitude'.", "A sincere apology owns the mistake without adding defensive excuses.", "Một lời xin lỗi chân thành thẳng thắn nhận lỗi mà không kèm lời bào chữa."],
        ["self-awareness", "/ˌself.əˈweə.nəs/", "noun", "C1", "sự tự nhận thức rõ cảm xúc, điểm mạnh và phản ứng của bản thân", "Trụ cột số 1 của trí tuệ cảm xúc (EQ).", "Emotional intelligence begins with honest self-awareness during stressful moments.", "Trí tuệ cảm xúc bắt đầu từ sự tự nhận thức trung thực trong những lúc căng thẳng."]
      ],
      expressions: [
        ["wear your heart on your sleeve", "Idiom", "bộc lộ cảm xúc chân thật rõ mồn một, không giấu giếm", "Thành ngữ ấm áp tả người sống tình cảm cởi mở.", "You always know where you stand with Leo because he wears his heart on his sleeve.", "Bạn luôn biết Leo nghĩ gì vì anh ấy sống rất thẳng thắn và không giấu cảm xúc."],
        ["bottle things up", "Phrasal Verb", "dồn nén cảm xúc trong lòng không chịu chia sẻ", "Cụm cực tự nhiên trong tâm lý đời sống.", "Bottling your frustrations up usually makes them explode over something trivial later.", "Dồn nén sự bức bối thường khiến nó bùng nổ vì một chuyện cỏn con sau này."],
        ["hit it off", "Idiom", "hợp cạ, thân thiết ăn ý ngay từ lần đầu gặp", "Rất thông dụng khi kể về bạn mới hay đồng nghiệp mới.", "We met at a book club last month and hit it off immediately.", "Chúng tôi gặp nhau ở câu lạc bộ sách tháng trước và hợp cạ ngay lập tức."],
        ["drift apart", "Phrasal Verb", "dần xa cách nhau theo thời gian (không hẳn vì cãi vã)", "Cụm rất giàu cảm xúc khi nói về bạn cũ.", "It's natural for childhood friends to drift apart as life takes them to different cities.", "Bạn thuở nhỏ dần xa nhau khi mỗi người đi một thành phố là điều rất tự nhiên."],
        ["lend a sympathetic ear", "Expression", "chân thành lắng nghe ai đó trút bầu tâm sự", "Cách nói đẹp và trang trọng hơn 'listen to someone's problems'.", "Thank you for lending a sympathetic ear whenever my week gets overwhelming.", "Cảm ơn bạn đã luôn chân thành lắng nghe mỗi khi tuần của tôi quá tải."],
        ["bite your tongue", "Idiom", "kiềm chế không nói ra điều có thể làm tổn thương/hối tiếc", "Thành ngữ cực chuẩn cho kỹ năng kiểm soát cảm xúc EQ.", "I wanted to snap back, but I bit my tongue and waited until I calmed down.", "Tôi suýt nói gay gắt lại, nhưng đã kiềm chế lại và đợi đến khi bình tĩnh hơn."],
        ["keep someone at arm's length", "Idiom", "giữ khoảng cách nhất định, không để quá thân mật", "Dùng khi miêu tả thái độ dè dặt bảo vệ bản thân.", "After being let down once, he tended to keep new acquaintances at arm's length.", "Sau một lần thất vọng, anh ấy có xu hướng giữ khoảng cách với người mới quen."],
        ["meet in the middle", "Expression", "cùng điều chỉnh để dung hòa giữa hai người", "Gần gũi trong gia đình, tình bạn và hợp tác.", "Every lasting partnership requires knowing how to meet in the middle.", "Mọi mối quan hệ bền lâu đều đòi hỏi biết cách dung hòa từ cả hai phía."],
        ["take something personally", "Expression", "để bụng, coi lời góp ý là sự công kích cá nhân", "Cụm thiết yếu cho EQ cao trong công việc lẫn đời tư.", "Try not to take brief emails personally—people are often just rushed.", "Đừng để bụng những email ngắn gọn—mọi người thường chỉ đang vội thôi."],
        ["grow on someone", "Phrasal Verb", "dần trở nên dễ mến, càng tiếp xúc càng thích", "Dùng được cho cả con người, bài hát lẫn thành phố mới.", "She seemed reserved at first, yet her dry humor really grew on everyone.", "Ban đầu cô ấy có vẻ dè dặt, nhưng nét hài hước tinh tế của cô dần khiến ai cũng quý."]
      ],
      speaking: [
        [1, "Đừng dồn nén cảm xúc trong lòng quá lâu nhé.", "Don't bottle your feelings up for too long.", "Try not to bottle things up inside for too long.", ["bottle ... up", "feelings"], "Phrasal verb 'bottle things up' cực kỳ tự nhiên và gần gũi."],
        [1, "Cố đừng để bụng lời góp ý công việc nhé.", "Try not to take work feedback personally.", "Don't take constructive feedback personally.", ["take ... personally", "feedback"], "Cụm giao tiếp EQ cốt lõi."],
        [2, "Thiết lập ranh giới lành mạnh giúp tránh sự ấm ức âm ỉ tích tụ theo thời gian.", "Setting healthy boundaries stops quiet resentment from building up over time.", "Clear boundaries prevent resentment from quietly building up.", ["healthy boundaries", "resentment"], "Kết hợp chuẩn 2 khái niệm tâm lý học quan hệ."],
        [2, "Đôi khi bạn bè không cần lời khuyên ngay mà chỉ cần bạn lắng nghe và công nhận cảm xúc của họ.", "Sometimes friends don't need instant advice—they just need you to validate their feelings.", "Often friends simply want a sympathetic ear to validate their feelings rather than quick advice.", ["validate their feelings", "advice"], "Cách diễn đạt cực tinh tế cho trí tuệ cảm xúc C1."],
        [3, "Trí tuệ cảm xúc bắt đầu từ sự tự nhận thức: biết kiềm chế lời nói lúc nóng giận và bao dung hơn với cả người khác lẫn chính mình.", "Emotional intelligence starts with self-awareness: knowing when to bite your tongue in anger and showing compassion to both others and yourself.", "True EQ begins with self-awareness—biting your tongue when upset and extending compassion to others and yourself.", ["self-awareness", "bite your tongue", "compassion"], "Kết hợp mượt mà danh từ trừu tượng C1 và idiom đời thực."],
        [3, "Một lời xin lỗi chân thành kết hợp với nỗ lực đáp lại từ hai phía có thể hàn gắn ngay cả những tình bạn từng dần xa cách.", "A sincere apology paired with effort reciprocated by both sides can heal even friendships that had started to drift apart.", "Sincere apologies and reciprocated effort can mend friendships that had begun to drift apart.", ["sincere apology", "reciprocated", "drift apart"], "Sử dụng thì Quá khứ hoàn thành ('had started to drift apart') rất chuẩn ngữ pháp C1."]
      ],
      upgrader: [
        ["Quietly agreeing when you feel overworked breeds ", "deep hidden bitterness", ".", ["contentment", "resentment", "commitment", "amusement"], 1, "'Breed resentment' = âm thầm nuôi dưỡng sự oán giận/ấm ức."],
        ["True friendship works best when both sides ", "return equally in kind", " care and time.", ["participate", "reciprocate", "anticipate", "hesitate"], 1, "'Reciprocate' = đáp lại tương xứng tình cảm/nỗ lực."],
        ["Before offering solutions, ", "acknowledge as real and understandable", " how your friend feels.", ["violate", "validate", "hesitate", "isolate"], 1, "'Validate someone's feelings' = lắng nghe và công nhận cảm xúc."],
        ["Emotional maturity requires deep ", "honest understanding of your own feelings", ".", ["self-awareness", "self-interest", "self-defense", "self-service"], 0, "'Self-awareness' = năng lực tự nhận thức bản thân."],
        ["Kind words of ", "comfort that removes worry", " calmed his nerves before surgery.", ["insurance", "reassurance", "endurance", "appearance"], 1, "'Reassurance' (lời trấn an) ≠ 'insurance' (bảo hiểm)."]
      ],
      collocations: [
        ["set", "healthy boundaries", "thiết lập ranh giới lành mạnh", "Learning to set healthy boundaries protects your peace."],
        ["validate", "someone's feelings", "công nhận và thấu hiểu cảm xúc của ai", "Start difficult talks by trying to validate someone's feelings."],
        ["bottle", "things up", "dồn nén cảm xúc trong lòng", "Journaling helps if you tend to bottle things up."],
        ["lend", "a sympathetic ear", "chân thành lắng nghe tâm sự", "Good mentors always lend a sympathetic ear."],
        ["hit", "it off", "hợp cạ thân thiết ngay lần đầu", "The two new roommates hit it off over shared music tastes."],
        ["a sincere", "apology", "lời xin lỗi chân thành", "A sincere apology repairs trust far faster than excuses."]
      ],
      cloze: [
        ["boundary", "Tâm lý lành mạnh", "Not answering non-urgent work texts on Sunday is a healthy ", ".", "'Healthy boundary' = ranh giới lành mạnh."],
        ["vulnerable", "Tình bạn sâu sắc", "Admitting you're struggling takes courage because it feels ", ".", "'Feel vulnerable' = cảm thấy dễ tổn thương khi mở lòng."],
        ["validate", "Lắng nghe thấu cảm", "Saying 'That sounds exhausting' is a simple way to ", " someone's stress.", "'Validate someone's stress/feelings' = công nhận cảm xúc của ai."],
        ["reciprocate", "Quan hệ hai chiều", "She invited him to dinner to ", " his kindness during her move.", "'Reciprocate kindness' = đáp lại sự tử tế."],
        ["resentment", "Giao tiếp gia đình", "Unspoken expectations often turn into silent ", ".", "'Silent resentment' = sự ấm ức âm ỉ."],
        ["compassion", "Trí tuệ cảm xúc", "Treat your past mistakes with ", "—you did the best you knew back then.", "'Self-compassion / treat with compassion' = đối xử bằng lòng bao dung."],
        ["reassurance", "Động viên tinh thần", "New parents often appreciate gentle ", " more than unsolicited lectures.", "'Gentle reassurance' = sự trấn an nhẹ nhàng."],
        ["estranged", "Hàn gắn gia đình", "Writing a thoughtful letter helped reconnect the ", " cousins.", "'Estranged' = từng xa cách, mất liên lạc."],
        ["sincere", "Ứng xử văn minh", "Even a tiny compliment lands warmly when it is completely ", ".", "'Completely sincere' = hoàn toàn chân thành."],
        ["self-awareness", "Phát triển EQ", "Pausing to name what you feel builds everyday ", ".", "'Build self-awareness' = rèn luyện khả năng tự nhận thức."]
      ],
      scramble: [
        [["Setting clear", "personal boundaries", "actually deepens", "long-term trust."], "Thiết lập ranh giới cá nhân rõ ràng thực chất giúp niềm tin sâu sắc hơn.", "Quan hệ lành mạnh"],
        [["Thank you for", "always lending", "a sympathetic ear", "when my week", "gets overwhelming."], "Cảm ơn bạn đã luôn chân thành lắng nghe khi tuần của tôi quá tải.", "Lời cảm ơn ấm áp"],
        [["I wanted to", "snap back,", "but I bit", "my tongue", "until I calmed down."], "Tôi định đáp trả gay gắt, nhưng đã kiềm chế lại đến khi bình tĩnh.", "Kiểm soát cảm xúc"],
        [["Try not to", "take brief", "work emails", "too personally."], "Đừng để bụng quá mức những email công việc ngắn gọn.", "Tư duy EQ công sở"],
        [["We met at", "a weekend workshop", "and hit it off", "almost", "immediately."], "Chúng tôi gặp nhau ở buổi workshop cuối tuần và hợp cạ gần như ngay lập tức.", "Kể về tình bạn mới"]
      ],
      spot: [
        ["Giới từ với Apologize", ["He", "called", "to", "apologize", "about", "losing", "his", "temper", "yesterday."], 4, ["for", "with", "at", "of"], "He called to apologize for losing his temper yesterday.", "Cấu trúc chuẩn là 'apologize (to someone) FOR something/doing something'."],
        ["Phân biệt Sensible / Sensitive", ["Be", "tactful", "because", "she", "is", "quite", "sensible", "to", "harsh", "criticism."], 6, ["sensitive", "sensibly", "sensation", "sense"], "Be tactful because she is quite sensitive to harsh criticism.", "'Sensitive to' = nhạy cảm dễ tổn thương; 'sensible' = chín chắn, sáng suốt hợp lý!"],
        ["Cấu trúc Sympathy / Empathy", ["I", "completely", "empathy", "with", "how", "overwhelmed", "you", "must", "feel."], 2, ["empathize", "empathetic", "sympathy", "empathized to"], "I completely empathize with how overwhelmed you must feel.", "Vị trí động từ phải dùng 'empathize with' ('empathy' là danh từ)."],
        ["Phân biệt Remember V-ing vs To V", ["Remember", "checking", "in", "on", "your", "close", "friends", "this", "weekend."], 1, ["to check", "check", "checked", "for checking"], "Remember to check in on your close friends this weekend.", "'Remember TO DO' = nhớ phải làm việc sắp tới; 'remember V-ing' = nhớ lại chuyện đã làm trong quá khứ."],
        ["Tính từ với Feel", ["After", "clearing", "the", "air,", "both", "friends", "felt", "deeply", "relieving."], 8, ["relieved.", "relief.", "relieve.", "relievedly."], "After clearing the air, both friends felt deeply relieved.", "Diễn tả cảm giác nhẹ nhõm của con người dùng tính từ '-ed' ('relieved')."]
      ]
    },
    {
      day: 23,
      themeVi: "Thuyết trình & Nói trước công chúng",
      themeEn: "Public Speaking & Storytelling",
      quote: ["People will forget what you said, but people will never forget how you made them feel.", "Maya Angelou", "Người nghe có thể quên từng lời bạn nói, nhưng họ sẽ mãi nhớ cảm xúc bạn mang lại."],
      vocab: [
        ["captivate", "/ˈkæp.tɪ.veɪt/", "verb", "C1", "mê hoặc, cuốn hút trọn vẹn sự chú ý của khán giả", "Nâng cấp đắt giá cho 'keep everyone very interested'.", "She opened with a vivid story that instantly captivated the entire auditorium.", "Cô ấy mở đầu bằng câu chuyện sống động lập tức cuốn hút cả khán phòng."],
        ["anecdote", "/ˈæn.ɪk.dəʊt/", "noun", "C1", "giai thoại, câu chuyện ngắn có thật mang tính minh họa", "Vũ khí mở màn thuyết trình hàng đầu của diễn giả TED.", "A relatable personal anecdote makes dry statistics come alive.", "Một mẩu chuyện cá nhân gần gũi khiến những con số khô khan trở nên sống động."],
        ["pacing", "/ˈpeɪ.sɪŋ/", "noun", "C1", "nhịp độ nói/dẫn dắt (nhanh chậm hợp lý)", "Quan trọng ngang nội dung khi thuyết trình hay kể chuyện.", "Slowing down your pacing before a key takeaway adds effortless authority.", "Chậm nhịp lại trước thông điệp chính tạo nên phong thái đầy uy lực tự nhiên."],
        ["intonation", "/ˌɪn.təˈneɪ.ʃən/", "noun", "B2", "ngữ điệu lên xuống giọng nói", "Yếu tố phân biệt rõ giọng nói tự nhiên C1 với giọng đọc đều đều.", "Varied intonation keeps listeners engaged even during technical briefings.", "Ngữ điệu lên xuống linh hoạt giữ người nghe tập trung ngay cả trong buổi báo cáo kỹ thuật."],
        ["rhetorical", "/rɪˈtɒr.ɪ.kəl/", "adj", "C1", "tu từ (ví dụ: câu hỏi tu từ gợi suy ngẫm)", "Collocation: 'a rhetorical question'.", "Opening with a sharp rhetorical question invites the audience to think alongside you.", "Mở đầu bằng câu hỏi tu từ sắc sảo mời gọi khán giả cùng suy nghĩ với bạn."],
        ["poise", "/pɔɪz/", "noun", "C1", "phong thái đĩnh đạc, điềm tĩnh tự tin trước đám đông", "Từ C1 cực sang cho tác phong diễn giả.", "Even when the projector flickered out, he handled the glitch with remarkable poise.", "Ngay cả khi máy chiếu tắt phụt, anh ấy vẫn xử lý sự cố với phong thái vô cùng điềm tĩnh."],
        ["reiterate", "/riˈɪt.ər.eɪt/", "verb", "C1", "nhấn mạnh nhắc lại điểm cốt lõi cho rõ ràng", "Trang trọng hơn hẳn 'say again'.", "Let me briefly reiterate our three core takeaways before we open for Q&A.", "Cho phép tôi nhấn mạnh lại ba điểm cốt lõi trước khi sang phần hỏi đáp."],
        ["charisma", "/kəˈrɪz.mə/", "noun", "C1", "sức hút cá nhân, thần thái lôi cuốn tự nhiên", "Lưu ý phát âm 'ch' là /k/ (/kəˈrɪz.mə/).", "Genuine warmth and curiosity contribute far more to charisma than loud volume.", "Sự ấm áp chân thành và tò mò tạo nên sức hút hơn nhiều so với việc nói thật to."],
        ["succinct", "/səkˈsɪŋkt/", "adj", "C1", "ngắn gọn, gãy gọn đi thẳng trọng tâm", "Đồng nghĩa sang trọng của 'concise'.", "Her succinct two-minute pitch answered every investor concern cleanly.", "Bài trình bày súc tích hai phút của cô ấy giải đáp gọn gàng mọi băn khoăn của nhà đầu tư."],
        ["improvise", "/ˈɪm.prə.vaɪz/", "verb", "C1", "ứng biến linh hoạt ngay tại chỗ không cần kịch bản sẵn", "Kỹ năng vàng khi gặp câu hỏi bất ngờ lúc Q&A.", "Knowing your subject deeply gives you the confidence to improvise gracefully.", "Am hiểu sâu chủ đề giúp bạn đủ tự tin ứng biến mượt mà."]
      ],
      expressions: [
        ["break the ice", "Idiom", "phá băng không khí ngượng ngùng lúc mở đầu", "Thành ngữ số 1 cho mở đầu hội thảo, thuyết trình, làm quen.", "A light self-deprecating joke is an easy way to break the ice.", "Một câu đùa nhẹ nhàng tự trào là cách dễ nhất để phá tan không khí ngại ngùng."],
        ["hold the floor", "Idiom", "làm chủ sân khấu/diễn đàn, thu hút trọn sự chú ý khi nói", "Cụm C1 cực ấn tượng cho khả năng thuyết trình.", "Despite being the youngest speaker, she held the floor with calm assurance.", "Dù là diễn giả trẻ nhất, cô ấy làm chủ diễn đàn với sự tự tin điềm đạm."],
        ["off the top of my head", "Idiom", "theo trí nhớ tức thì (chưa kịp tra số liệu chính xác)", "Câu 'cứu nguy' cực kỳ tự nhiên khi trả lời Q&A.", "Off the top of my head, retention rose roughly twelve percent, though I'll confirm the exact figure.", "Theo trí nhớ nhanh thì tỷ lệ giữ chân tăng khoảng 12%, nhưng tôi sẽ xác nhận lại con số chính xác."],
        ["think on your feet", "Idiom", "ứng biến nhanh nhạy, phản ứng sắc bén ngay tức thì", "Cực chuẩn khi nói về kỹ năng trả lời câu hỏi khó.", "Live Q&A sessions are the ultimate test of your ability to think on your feet.", "Phần hỏi đáp trực tiếp là bài kiểm tra đỉnh cao cho khả năng ứng biến nhanh."],
        ["lose your train of thought", "Expression", "bị đứt mạch suy nghĩ, quên mất ý đang định nói", "Cách nói cực kỳ bản xứ khi lỡ khựng lại lúc nói.", "If you lose your train of thought, pause for two seconds and sip water calmly.", "Nếu lỡ đứt mạch suy nghĩ, hãy dừng hai giây và uống một ngụm nước thật bình tĩnh."],
        ["drive a point home", "Idiom", "nhấn mạnh khắc sâu thông điệp vào tâm trí người nghe", "Collocation C1 mạnh mẽ cho kỹ thuật thuyết phục.", "Showing one real customer story drove the point home better than twenty charts.", "Kể một câu chuyện khách hàng thật giúp khắc sâu thông điệp hơn hai mươi biểu đồ."],
        ["keep the audience hooked", "Expression", "giữ khán giả bị cuốn theo từ đầu tới cuối", "Rất tự nhiên khi nói về nghệ thuật kể chuyện.", "Strong transitions and vivid examples keep the audience hooked from start to finish.", "Chuyển ý mượt mà và ví dụ sống động giữ người nghe cuốn hút từ đầu đến cuối."],
        ["stage fright", "Expression", "chứng hồi hộp, run sợ khi đứng trước đám đông", "Cụm quen thuộc mà ai luyện thuyết trình cũng biết.", "Even seasoned performers admit to feeling mild stage fright before walking out.", "Ngay cả nghệ sĩ kỳ cựu cũng thừa nhận hơi run trước khi bước ra sân khấu."],
        ["wrap up on a high note", "Expression", "kết thúc bài nói/sự kiện đầy ấn tượng và truyền cảm hứng", "Cụm đẹp cho phần kết thuyết trình.", "End with a clear call to action so you wrap up on a high note.", "Hãy kết bằng một lời kêu gọi rõ ràng để khép lại thật ấn tượng."],
        ["speak volumes", "Idiom", "tự thân nói lên rất nhiều điều", "Rất tinh tế khi khen phong thái và ngôn ngữ cơ thể.", "Calm eye contact and open posture speak volumes before you utter a single word.", "Ánh mắt điềm tĩnh và tư thế cởi mở đã tạo ấn tượng mạnh trước cả khi bạn cất lời."]
      ],
      speaking: [
        [1, "Một câu đùa nhẹ nhàng là cách tuyệt vời để phá băng lúc mở đầu.", "A light joke is a great way to break the ice at the start.", "Sharing a light joke helps break the ice right away.", ["light joke", "break the ice"], "Mở đầu tự nhiên, đúng phong cách thuyết trình quốc tế."],
        [1, "Theo trí nhớ nhanh thì tôi không có con số chính xác, nhưng tôi sẽ gửi lại sau nhé.", "Off the top of my head, I don't have the exact number, but I'll follow up later.", "I don't have the exact figure off the top of my head, so I'll email it to you.", ["Off the top of my head", "exact"], "Mẫu câu xử lý Q&A chuyên nghiệp số 1 ở môi trường quốc tế!"],
        [2, "Một mẩu chuyện cá nhân gần gũi có thể cuốn hút khán giả ngay từ phút đầu.", "A relatable personal anecdote can captivate the audience from the very first minute.", "Opening with a personal anecdote immediately captivates listeners.", ["anecdote", "captivate"], "Cặp từ thuyết trình C1 đỉnh cao: anecdote + captivate."],
        [2, "Nếu lỡ đứt mạch suy nghĩ trên sân khấu, hãy giữ phong thái bình tĩnh và hít sâu.", "If you lose your train of thought on stage, keep your poise and take a calm breath.", "Should you lose your train of thought, maintain your poise and pause calmly.", ["lose your train of thought", "poise"], "'Keep / maintain your poise' sang trọng hơn nhiều so với 'stay calm'."],
        [3, "Thay vì đọc slide dài dòng, hãy giữ bài trình bày súc tích, điều chỉnh nhịp độ và ngữ điệu để khắc sâu thông điệp chính.", "Rather than reading crowded slides, keep your talk succinct and vary your pacing and intonation to drive your point home.", "Keep your presentation succinct and use pacing and intonation to drive the key message home.", ["succinct", "pacing", "intonation", "drive ... point home"], "Liệt kê mượt mà các kỹ thuật thuyết trình chuẩn C1."],
        [3, "Am hiểu sâu chủ đề giúp bạn ứng biến nhanh nhạy trước câu hỏi khó và khép lại buổi thuyết trình thật ấn tượng.", "Knowing your topic deeply lets you think on your feet during tough questions and wrap up on a high note.", "Deep mastery of your subject empowers you to improvise on your feet and wrap up on a high note.", ["think on your feet", "wrap up on a high note"], "Hai thành ngữ tạo sức bật rất tự nhiên cho bài nói."]
      ],
      upgrader: [
        ["Her vivid storytelling managed to ", "completely fascinate and hold", " three hundred listeners.", ["capture of", "captivate", "cultivate", "calculate"], 1, "'Captivate an audience' = cuốn hút trọn vẹn khán giả."],
        ["He delivered a ", "brief, clear, and sharply focused", " summary of the entire study.", ["distinct", "succinct", "extinct", "instinct"], 1, "'Succinct' = ngắn gọn, hàm súc, chuẩn xác."],
        ["Allow me to ", "state clearly one more time", " our primary goal for next quarter.", ["reiterate", "hesitate", "imitate", "decorate"], 0, "'Reiterate' là động từ C1 trang trọng thay cho 'repeat again'."],
        ["She opened with a humorous ", "short real-life story", " from her first job.", ["antidote", "anecdote", "footnote", "keynote"], 1, "Cẩn thận: 'anecdote' (mẩu chuyện kể) ≠ 'antidote' (thuốc giải độc)."],
        ["When the microphone failed, he kept his ", "calm, graceful composure", " without panicking.", ["noise", "poise", "choice", "voice"], 1, "'Keep one's poise' = giữ phong thái đĩnh đạc tự tin."]
      ],
      collocations: [
        ["captivate", "the audience", "cuốn hút trọn vẹn khán giả", "Strong opening hooks instantly captivate the audience."],
        ["think", "on your feet", "ứng biến nhanh nhạy tại chỗ", "Live interviews train you to think on your feet."],
        ["drive", "a point home", "khắc sâu thông điệp cốt lõi", "A real demo drives a point home faster than bullet points."],
        ["rhetorical", "question", "câu hỏi tu từ gợi mở", "Use a rhetorical question to shift the audience's focus."],
        ["lose your", "train of thought", "bị đứt mạch suy nghĩ", "Bullet notes help if you briefly lose your train of thought."],
        ["break", "the ice", "phá băng không khí mở đầu", "Ask a quick show-of-hands question to break the ice."]
      ],
      cloze: [
        ["captivate", "Nghệ thuật kể chuyện", "A surprising opening statistic can ", " even a tired afternoon crowd.", "'Captivate a crowd' = thu hút trọn sự chú ý."],
        ["anecdote", "Mẹo thuyết trình", "She began her keynote with a charming ", " about her grandmother's bakery.", "'Charming anecdote' = mẩu chuyện nhỏ duyên dáng."],
        ["pacing", "Kỹ năng giọng nói", "Nervous speakers often rush; mindful ", " gives every idea room to land.", "'Mindful pacing' = kiểm soát tốc độ nói hợp lý."],
        ["intonation", "Phát âm tự nhiên", "Practicing shadowing improves both sentence rhythm and natural ", ".", "'Natural intonation' = ngữ điệu tự nhiên."],
        ["rhetorical", "Hùng biện", "'Who hasn't felt nervous before a big talk?' is a classic ", " question.", "'Rhetorical question' = câu hỏi tu từ."],
        ["poise", "Phong thái sân khấu", "Answering tough critics with ", " wins instant respect from listeners.", "'With poise' = với phong thái đĩnh đạc."],
        ["reiterate", "Chốt bài nói", "Before finishing, ", " the single action you want the audience to take.", "'Reiterate' = nhấn mạnh nhắc lại."],
        ["charisma", "Sức hút cá nhân", "Real ", " comes from making the audience feel seen, not showing off.", "'Real charisma' = thần thái lôi cuốn chân thật."],
        ["succinct", "Viết & nói C1", "Aim for ", " answers during interviews—two strong minutes beat ten rambling ones.", "'Succinct answers' = câu trả lời súc tích."],
        ["improvise", "Xử lý sự cố", "When slides refuse to load, great speakers smile and ", " seamlessly.", "'Improvise seamlessly' = ứng biến mượt mà."]
      ],
      scramble: [
        [["A relatable", "personal anecdote", "makes dry", "statistics", "come alive."], "Một mẩu chuyện cá nhân gần gũi khiến các con số khô khan trở nên sống động.", "Bí quyết kể chuyện"],
        [["Live Q&A sessions", "are the ultimate", "test of thinking", "on your", "feet."], "Phần hỏi đáp trực tiếp là bài kiểm tra đỉnh cao cho khả năng ứng biến nhanh.", "Kỹ năng Q&A"],
        [["Showing one", "real customer story", "drove the point", "home far", "better."], "Chia sẻ một câu chuyện khách hàng thật giúp khắc sâu thông điệp tốt hơn nhiều.", "Thuyết trình kinh doanh"],
        [["If you lose", "your train of thought,", "pause calmly", "and take", "a deep breath."], "Nếu lỡ đứt mạch suy nghĩ, hãy dừng bình tĩnh và hít một hơi thật sâu.", "Vượt qua sự run sân khấu"],
        [["End with a", "clear takeaway", "so you wrap up", "on a", "high note."], "Kết thúc bằng một thông điệp rõ ràng để khép lại thật ấn tượng.", "Cấu trúc bài nói"]
      ],
      spot: [
        ["Cụm từ thừa với Repeat / Reiterate", ["Allow", "me", "to", "reiterate", "again", "our", "core", "proposal."], 4, ["(bỏ 'again') our", "back our", "more our", "over our"], "Allow me to reiterate our core proposal.", "Cả 'repeat' và 'reiterate' bản thân đã mang nghĩa 'lại' rồi — KHÔNG thêm 'again' sau chúng!"],
        ["Nhầm lẫn Anecdote / Antidote", ["He", "shared", "a", "funny", "antidote", "about", "his", "first", "interview."], 4, ["anecdote", "episode of cure", "antidotes", "antidotal"], "He shared a funny anecdote about his first interview.", "'Anecdote' = mẩu chuyện/giai thoại kể vui; 'antidote' = thuốc giải độc."],
        ["Cấu trúc Remind", ["That", "slide", "reminded", "me", "about", "check", "our", "Q4", "numbers."], 4, ["to", "of", "for", "at"], "That slide reminded me to check our Q4 numbers.", "'Remind somebody TO DO something' (nhắc ai làm gì); 'remind somebody OF something' (gợi nhớ đến điều gì)."],
        ["Giới từ với Nervous", ["Many", "learners", "feel", "nervous", "for", "speaking", "in", "front", "of", "groups."], 4, ["about", "to", "on", "with"], "Many learners feel nervous about speaking in front of groups.", "Tính từ 'nervous' đi với giới từ 'ABOUT' ('nervous about V-ing')."],
        ["Trật tự từ trong câu hỏi gián tiếp", ["Could", "you", "tell", "me", "how", "long", "is", "the", "keynote?"], 6, ["the keynote is?", "does the keynote?", "be the keynote?", "the keynote be?"], "Could you tell me how long the keynote is?", "Trong câu hỏi gián tiếp ('Could you tell me...'), KHÔNG đảo động từ lên trước chủ ngữ → dùng 'how long the keynote is?'."]
      ]
    },
    {
      day: 24,
      themeVi: "Luật pháp, Công lý & Trách nhiệm công dân",
      themeEn: "Law, Justice & Civic Duty",
      quote: ["Justice consists not in being neutral between right and wrong, but in finding out the right and upholding it.", "Theodore Roosevelt", "Công lý không phải là trung lập giữa đúng và sai, mà là tìm ra lẽ phải và bảo vệ nó."],
      vocab: [
        ["legislation", "/ˌledʒ.ɪˈsleɪ.ʃən/", "noun", "C1", "hệ thống luật pháp, đạo luật ban hành", "Danh từ không đếm được — không nói 'a legislation', dùng 'a piece of legislation'.", "New consumer protection legislation took effect across all online marketplaces.", "Luật bảo vệ người tiêu dùng mới đã có hiệu lực trên mọi sàn thương mại điện tử."],
        ["precedent", "/ˈpres.ɪ.dənt/", "noun", "C1", "tiền lệ (án lệ hoặc ví dụ trước đó làm chuẩn sau này)", "Collocation C1: 'set a precedent' (tạo ra tiền lệ).", "The court's landmark ruling set an important precedent for remote workers' rights.", "Phán quyết mang tính bước ngoặt của tòa đã lập nên tiền lệ quan trọng cho quyền lao động từ xa."],
        ["litigation", "/ˌlɪt.ɪˈɡeɪ.ʃən/", "noun", "C1", "quá trình kiện tụng ra tòa", "Trang trọng hơn hẳn 'suing each other'.", "Mediation often resolves commercial disputes far faster than costly litigation.", "Hòa giải thường giải quyết tranh chấp thương mại nhanh hơn nhiều so với kiện tụng tốn kém."],
        ["verdict", "/ˈvɜː.dɪkt/", "noun", "B2", "phán quyết của tòa án; (bóng) kết luận đánh giá cuối cùng", "Collocation: 'reach a verdict / final verdict'.", "After two days of deliberation, the jury delivered a unanimous verdict.", "Sau hai ngày nghị án, bồi thẩm đoàn đã đưa ra phán quyết nhất trí."],
        ["enforce", "/ɪnˈfɔːs/", "verb", "B2", "thực thi, đảm bảo luật lệ được tuân thủ nghiêm minh", "Collocation: 'strictly enforce traffic laws'.", "Passing smart regulations means little unless authorities enforce them fairly.", "Ban hành quy định hay chẳng có nhiều ý nghĩa nếu không được thực thi công bằng."],
        ["jurisdiction", "/ˌdʒʊə.rɪsˈdɪk.ʃən/", "noun", "C1", "thẩm quyền pháp lý (trong phạm vi địa lý hoặc lĩnh vực)", "Thuật ngữ luật rất hữu ích trong thế giới số xuyên biên giới.", "Cross-border cybercrime often spans multiple national jurisdictions.", "Tội phạm mạng xuyên biên giới thường trải qua nhiều phạm vi thẩm quyền pháp lý khác nhau."],
        ["rehabilitate", "/ˌriː.həˈbɪl.ɪ.teɪt/", "verb", "C1", "cải tạo tái hòa nhập xã hội; phục hồi chức năng", "Từ khóa chủ lực trong tranh luận hệ thống tư pháp (phục hồi vs trừng phạt).", "Vocational training programs help rehabilitate offenders and lower reoffending rates.", "Các chương trình dạy nghề giúp tái hòa nhập người lầm lỗi và giảm tỷ lệ tái phạm."],
        ["deterrent", "/dɪˈter.ənt/", "noun", "C1", "biện pháp răn đe ngăn ngừa vi phạm", "Collocation: 'act as a strong deterrent to crime'.", "Steep fines for illegal dumping act as an effective deterrent.", "Mức phạt nặng đối với hành vi đổ rác trái phép đóng vai trò răn đe hiệu quả."],
        ["civic", "/ˈsɪv.ɪk/", "adj", "C1", "thuộc về công dân, trách nhiệm cộng đồng", "Collocation: 'civic duty / civic engagement'.", "Voting and attending local town halls are vital forms of civic engagement.", "Bỏ phiếu và tham gia họp cộng đồng địa phương là hình thức trách nhiệm công dân thiết yếu."],
        ["amendment", "/əˈmend.mənt/", "noun", "C1", "điều khoản sửa đổi, bổ sung (vào luật hoặc hợp đồng)", "Danh từ của 'amend' (chỉnh sửa chính thức).", "Parliament approved an amendment strengthening clean-air standards.", "Quốc hội đã thông qua điều khoản sửa đổi nhằm siết chặt tiêu chuẩn không khí sạch."]
      ],
      expressions: [
        ["set a precedent", "Expression", "tạo ra tiền lệ (tốt hoặc xấu) cho tương lai", "Cụm cực đắt giá trong cả pháp lý lẫn quản trị công ty.", "Granting transparent parental leave set a positive precedent across the industry.", "Áp dụng chế độ nghỉ thai sản minh bạch đã tạo tiền lệ tích cực cho cả ngành."],
        ["abide by the law", "Expression", "tuân thủ nghiêm chỉnh pháp luật/quy tắc", "Trang trọng và chuẩn C1 hơn 'follow the law'.", "Every platform operating locally must abide by consumer privacy laws.", "Mọi nền tảng hoạt động trong nước đều phải tuân thủ luật bảo vệ quyền riêng tư."],
        ["the letter vs. the spirit of the law", "Expression", "câu chữ cứng nhắc vs. tinh thần cốt lõi của pháp luật", "Cụm siêu trí tuệ ở trình độ C1+ khi bàn về đạo đức và luật.", "Ethical businesses honor the spirit of the law, not merely its technical letter.", "Doanh nghiệp có đạo đức tôn trọng tinh thần của luật chứ không chỉ lách câu chữ."],
        ["a legal loophole", "Expression", "kẽ hở pháp lý", "Rất hay xuất hiện trong báo chí tài chính và thời sự.", "Lawmakers moved quickly to close a legal loophole in tax reporting.", "Các nhà lập pháp nhanh chóng bịt kẽ hở pháp lý trong kê khai thuế."],
        ["innocent until proven guilty", "Expression", "suy đoán vô tội cho đến khi có chứng cứ buộc tội", "Nguyên tắc nền tảng của tư pháp hiện đại.", "Fair journalism respects the principle of innocent until proven guilty.", "Báo chí công bằng tôn trọng nguyên tắc suy đoán vô tội."],
        ["take the law into your own hands", "Idiom", "tự ý xử lý thay cơ quan pháp luật", "Thành ngữ mạnh trong tranh luận về trật tự xã hội.", "Citizens should report fraud rather than taking the law into their own hands.", "Người dân nên trình báo gian lận thay vì tự ý hành xử vượt luật."],
        ["red tape", "Idiom", "thủ tục hành chính rườm rà quan liêu", "Idiom C1 cực phổ biến về quản trị công và doanh nghiệp.", "Digital portals have cut hours of frustrating red tape for small-business permits.", "Cổng dịch vụ số đã cắt giảm hàng giờ thủ tục rườm rà cho giấy phép kinh doanh nhỏ."],
        ["above board", "Idiom", "minh bạch, hợp pháp và ngay thẳng rõ ràng", "Cách nói rất tự nhiên khi xác nhận giao dịch trong sạch.", "Independent audits confirmed that every charitable donation was completely above board.", "Kiểm toán độc lập xác nhận mọi khoản quyên góp từ thiện đều hoàn toàn minh bạch."],
        ["by the book", "Idiom", "làm đúng răm rắp theo quy định/quy trình chuẩn", "Thân thuộc trong công việc và pháp lý.", "Safety inspectors do every check strictly by the book.", "Thanh tra an toàn thực hiện từng bước kiểm tra đúng chuẩn quy định."],
        ["turn a blind eye to", "Idiom", "làm ngơ, nhắm mắt bỏ qua sai phạm", "Cụm giàu sắc thái phê phán trong bài luận C1.", "Regulators can no longer turn a blind eye to misleading online ads.", "Cơ quan quản lý không thể tiếp tục làm ngơ trước quảng cáo trực tuyến sai sự thật."]
      ],
      speaking: [
        [1, "Mọi doanh nghiệp hoạt động tại đây đều phải tuân thủ pháp luật.", "Every business operating here must abide by the law.", "All companies operating locally have to abide by the law.", ["operating", "abide by the law"], "'Abide by the law' nâng cấp mạnh từ 'obey / follow the law'."],
        [1, "Chính phủ số đã giúp cắt giảm rất nhiều thủ tục hành chính rườm rà.", "Digital government services have cut a great deal of red tape.", "Online public portals have significantly reduced red tape.", ["Digital", "red tape"], "Idiom 'cut red tape' là cụm báo chí siêu chuẩn."],
        [2, "Phán quyết đó đã tạo ra một tiền lệ quan trọng cho quyền lợi của người làm việc tự do.", "That ruling set an important precedent for freelancers' rights.", "The verdict set a major precedent protecting freelance workers.", ["set an important precedent", "rights"], "Collocation 'set a precedent' cực kỳ chuyên nghiệp."],
        [2, "Cơ quan quản lý không thể tiếp tục làm ngơ trước những kẽ hở pháp lý trong quảng cáo.", "Regulators cannot keep turning a blind eye to legal loopholes in advertising.", "Authorities must stop turning a blind eye to legal loopholes.", ["turning a blind eye to", "legal loopholes"], "Kết hợp 2 cụm C1 sắc sảo trong một câu."],
        [3, "Ban hành luật mới sẽ ít tác dụng răn đe trừ khi được thực thi công bằng và mọi giao dịch đều minh bạch rõ ràng.", "Passing new legislation acts as a weak deterrent unless it is enforced fairly and every deal stays above board.", "New legislation provides little deterrent unless authorities enforce it fairly and keep practices above board.", ["legislation", "deterrent", "enforced", "above board"], "Sử dụng cấu trúc 'unless' kèm 4 từ vựng chủ đề pháp lý."],
        [3, "Thay vì chỉ trừng phạt, nhiều chuyên gia cho rằng chương trình dạy nghề tái hòa nhập và trách nhiệm công dân giúp giảm tỷ lệ tái phạm bền vững hơn.", "Rather than focusing solely on punishment, many experts argue that programs to rehabilitate offenders and foster civic engagement cut reoffending more sustainably.", "Instead of punishment alone, experts contend that rehabilitating offenders and encouraging civic duty lower reoffending rates.", ["rehabilitate", "civic engagement", "reoffending"], "Lập luận xã hội chuẩn IELTS Band 8.0!"]
      ],
      upgrader: [
        ["Heavy penalties serve as a powerful ", "warning that stops bad behavior", " against drunk driving.", ["detergent", "deterrent", "dependent", "deferment"], 1, "'Act/serve as a deterrent' = có tác dụng răn đe (đừng nhầm 'detergent' là bột giặt!)."],
        ["New e-government apps eliminated piles of ", "unnecessary official paperwork", ".", ["red tape", "blue tape", "white paper", "black ink"], 0, "'Red tape' = thủ tục hành chính rườm rà."],
        ["This case will ", "create a guiding example for future cases", " in digital copyright law.", ["set a precedent", "make a president", "build a present", "draw a prefix"], 0, "Cẩn thận phát âm & chính tả: 'precedent' (tiền lệ) ≠ 'president' (tổng thống)."],
        ["Both parties chose mediation to avoid expensive ", "court lawsuits", ".", ["navigation", "litigation", "mitigation", "irrigation"], 1, "'Litigation' = quá trình kiện tụng pháp lý."],
        ["Companies must ", "strictly follow", " safety standards in every factory.", ["abide by", "stand by", "pass by", "drop by"], 0, "'Abide by rules/laws' = tuân thủ nghiêm quy định."]
      ],
      collocations: [
        ["set", "a legal precedent", "tạo ra tiền lệ pháp lý", "The landmark verdict set a legal precedent nationwide."],
        ["abide by", "the regulations", "tuân thủ quy định pháp luật", "Every licensed vendor must abide by the regulations."],
        ["cut", "red tape", "cắt giảm thủ tục rườm rà", "Online renewals helped cut red tape for startups."],
        ["turn a", "blind eye to", "nhắm mắt làm ngơ trước", "Auditors refused to turn a blind eye to hidden fees."],
        ["act as", "a strong deterrent", "đóng vai trò răn đe mạnh mẽ", "Consistent enforcement acts as a strong deterrent."],
        ["close", "a legal loophole", "bịt kẽ hở pháp lý", "The amendment was drafted to close a legal loophole."]
      ],
      cloze: [
        ["legislation", "Cải cách pháp lý", "Environmental groups welcomed the new ", " banning toxic river discharge.", "'New legislation' = đạo luật mới."],
        ["precedent", "Án lệ quan trọng", "Allowing remote testimony set a practical ", " for future civil cases.", "'Set a precedent' = lập tiền lệ."],
        ["litigation", "Kinh doanh an toàn", "Clear written contracts spare partners from stressful ", " later.", "'Spare from litigation' = tránh khỏi kiện tụng."],
        ["verdict", "Phiên tòa", "Reporters waited outside the courthouse to hear the final ", ".", "'Final verdict' = phán quyết cuối cùng."],
        ["enforce", "Trật tự đô thị", "Cameras help traffic police ", " speed limits consistently near schools.", "'Enforce speed limits' = thực thi quy định tốc độ."],
        ["jurisdiction", "Luật quốc tế", "Determining legal ", " becomes complex when servers sit in three countries.", "'Legal jurisdiction' = thẩm quyền tài phán."],
        ["rehabilitate", "Tư pháp nhân văn", "Education inside prisons aims to ", " inmates for honest careers after release.", "'Rehabilitate' = giáo dục tái hòa nhập."],
        ["deterrent", "An toàn giao thông", "Visible patrols are often a stronger ", " than hidden fines.", "'Stronger deterrent' = biện pháp răn đe mạnh hơn."],
        ["civic", "Cộng đồng văn minh", "Volunteering for neighborhood cleanups reflects genuine ", " pride.", "'Civic pride / duty' = tinh thần trách nhiệm công dân."],
        ["amendment", "Soạn thảo luật", "The committee proposed one small ", " to clarify refund deadlines.", "'Propose an amendment' = đề xuất sửa đổi điều khoản."]
      ],
      scramble: [
        [["Digital portals", "have cut", "hours of", "frustrating red tape", "for small businesses."], "Cổng dịch vụ số đã cắt giảm hàng giờ thủ tục rườm rà cho doanh nghiệp nhỏ.", "Cải cách hành chính"],
        [["Ethical companies", "honor the spirit", "of the law,", "not just", "its letter."], "Doanh nghiệp có đạo đức tôn trọng tinh thần của luật chứ không chỉ câu chữ.", "Đạo đức kinh doanh"],
        [["Regulators can", "no longer", "turn a blind eye", "to misleading", "online ads."], "Cơ quan quản lý không thể tiếp tục làm ngơ trước quảng cáo sai sự thật.", "Bảo vệ người tiêu dùng"],
        [["Lawmakers moved", "quickly to close", "a major", "legal loophole", "in tax rules."], "Các nhà lập pháp hành động nhanh để bịt một kẽ hở pháp lý lớn về thuế.", "Tin tức pháp luật"],
        [["Independent audits", "confirmed that", "every donation", "was completely", "above board."], "Kiểm toán độc lập xác nhận mọi khoản quyên góp đều hoàn toàn minh bạch.", "Minh bạch tài chính"]
      ],
      spot: [
        ["Danh từ không đếm được", ["Parliament", "passed", "a", "new", "legislation", "protecting", "gig", "workers."], 2, ["(bỏ 'a') new", "an new", "many new", "these new"], "Parliament passed new legislation protecting gig workers.", "'Legislation' là danh từ không đếm được — không dùng mạo từ 'a' (hoặc nói 'a new piece of legislation')."],
        ["Giới từ với Abide", ["All", "registered", "drivers", "must", "abide", "with", "local", "safety", "rules."], 5, ["by", "to", "on", "for"], "All registered drivers must abide by local safety rules.", "Cụm động từ cố định là 'abide BY' (tuân thủ theo)."],
        ["Nhầm lẫn Precedent / President", ["That", "landmark", "court", "case", "set", "a", "lasting", "president."], 7, ["precedent.", "presidency.", "precede.", "present."], "That landmark court case set a lasting precedent.", "'Precedent' = tiền lệ; 'president' = tổng thống / chủ tịch."],
        ["Giới từ với Guilty", ["The", "firm", "was", "found", "guilty", "for", "violating", "clean-water", "standards."], 5, ["of", "about", "with", "at"], "The firm was found guilty of violating clean-water standards.", "Cụm chuẩn pháp lý là 'be found guilty OF something/doing something'."],
        ["Cấu trúc Unless", ["Regulations", "fail", "unless", "authorities", "don't", "enforce", "them", "fairly."], 4, ["(bỏ 'don't') enforce", "didn't enforce", "won't enforce", "not enforce"], "Regulations fail unless authorities enforce them fairly.", "'Unless' đã mang nghĩa 'trừ khi / nếu không', nên mệnh đề sau nó dùng thể KHẲNG ĐỊNH ('unless authorities enforce...')."]
      ]
    },
    {
      day: 25,
      themeVi: "Tiêu dùng thông minh & Lối sống tối giản",
      themeEn: "Mindful Consumption & Minimalism",
      quote: ["The things you own end up owning you.", "Chuck Palahniuk", "Những món đồ bạn sở hữu đôi khi lại quay sang làm chủ chính bạn."],
      vocab: [
        ["declutter", "/ˌdiːˈklʌt.ər/", "verb", "C1", "dọn gọn bỏ bớt đồ đạc thừa thãi gây rối mắt", "Động từ cực phổ biến của lối sống tối giản hiện đại.", "Taking one afternoon to declutter my workspace instantly cleared my mind.", "Dành một buổi chiều dọn gọn góc làm việc lập tức khiến đầu óc tôi nhẹ nhõm."],
        ["durable", "/ˈdʒʊə.rə.bəl/", "adj", "B2", "bền bỉ, chịu được sử dụng lâu dài không nhanh hỏng", "Collocation: 'durable goods / durable fabrics'.", "Paying slightly more for a durable backpack saves money over five years.", "Trả thêm chút tiền cho một chiếc ba lô bền giúp tiết kiệm suốt năm năm."],
        ["overconsumption", "/ˌəʊ.və.kənˈsʌmp.ʃən/", "noun", "C1", "sự tiêu dùng quá mức cần thiết", "Từ khóa lớn khi nói về thời trang nhanh và môi trường.", "Fast fashion fuels overconsumption by turning clothing into disposable items.", "Thời trang nhanh thúc đẩy tiêu dùng quá mức khi biến quần áo thành đồ dùng một lần."],
        ["secondhand", "/ˌsek.əndˈhænd/", "adj / adv", "B2", "đồ đã qua sử dụng, đồ cũ tuyển chọn", "Xu hướng xanh toàn cầu: 'buying secondhand'.", "Buying secondhand books and furniture adds character while cutting waste.", "Mua sách và nội thất cũ vừa tạo nét riêng vừa giảm rác thải."],
        ["intentional", "/ɪnˈten.ʃən.əl/", "adj", "C1", "có chủ đích rõ ràng, suy tính kỹ lưỡng (không tùy tiện)", "Từ C1 cực đẹp cho lối sống tỉnh thức: 'intentional living / spending'.", "Minimalism isn't about owning nothing—it's about being intentional with every choice.", "Tối giản không phải là không sở hữu gì—mà là có chủ đích rõ ràng trong từng lựa chọn."],
        ["extravagant", "/ɪkˈstræv.ə.ɡənt/", "adj", "C1", "xa hoa, tiêu xài phung phí quá mức", "Trái nghĩa trực tiếp với 'frugal' (tiết kiệm khôn ngoan).", "They skipped an extravagant wedding banquet in favor of an intimate dinner.", "Họ bỏ qua tiệc cưới xa hoa để chọn bữa tối ấm cúng thân mật."],
        ["obsolescence", "/ˌɒb.səlˈes.əns/", "noun", "C1", "sự lỗi thời (đặc biệt: 'planned obsolescence' — cố tình làm nhanh hỏng)", "Thuật ngữ C1 cực sắc bén về tiêu dùng công nghệ.", "Right-to-repair laws push back against planned obsolescence in electronics.", "Luật quyền tự sửa chữa chống lại tình trạng cố tình làm thiết bị điện tử mau lỗi thời."],
        ["thrifty", "/ˈθrɪf.ti/", "adj", "C1", "tiết kiệm khéo léo, biết chắt chiu hợp lý", "Sắc thái tích cực, gần nghĩa với 'frugal'.", "My grandmother's thrifty cooking habits turned leftover vegetables into delicious soups.", "Thói quen nấu nướng tiết kiệm khéo léo của bà biến rau thừa thành món súp tuyệt ngon."],
        ["repurpose", "/ˌriːˈpɜː.pəs/", "verb", "C1", "tái sử dụng cho một mục đích mới sáng tạo", "Động từ xanh siêu thực tế.", "We repurposed old glass coffee jars into airtight spice containers.", "Chúng tôi tận dụng lọ cà phê thủy tinh cũ làm hũ đựng gia vị kín hơi."],
        ["materialism", "/məˈtɪə.ri.ə.lɪ.zəm/", "noun", "C1", "chủ nghĩa vật chất (coi trọng của cải vật chất hơn giá trị tinh thần)", "Khái niệm thường gặp trong bài luận xã hội B2–C1.", "Constant targeted ads subtly encourage materialism from a young age.", "Quảng cáo nhắm mục tiêu liên tục âm thầm khuyến khích chủ nghĩa vật chất từ nhỏ."]
      ],
      expressions: [
        ["quality over quantity", "Expression", "chất lượng hơn số lượng", "Châm ngôn số 1 của tiêu dùng thông minh và học tập.", "Applying quality over quantity to your wardrobe makes getting dressed effortless.", "Áp dụng nguyên tắc chất lượng hơn số lượng cho tủ đồ giúp việc chọn đồ mỗi sáng nhẹ tênh."],
        ["retail therapy", "Expression", "mua sắm để giải tỏa tâm trạng buồn/căng thẳng", "Cụm cực tự nhiên trong tâm lý tiêu dùng hiện đại.", "Retail therapy offers a brief rush, yet the regret often arrives with the bill.", "Mua sắm giải sầu mang lại niềm vui thoáng qua, nhưng sự hối tiếc thường đến cùng hóa đơn."],
        ["bang for your buck", "Idiom", "đáng đồng tiền bát gạo (giá trị nhận lại cao so với tiền bỏ ra)", "Idiom cực phổ biến trong đánh giá sản phẩm.", "A sturdy cast-iron skillet gives you incredible bang for your buck.", "Một chiếc chảo gang chắc chắn mang lại giá trị cực kỳ đáng đồng tiền bát gạo."],
        ["buyer's remorse", "Expression", "cảm giác hối hận ngay sau khi lỡ mua món đồ đắt/không cần", "Cụm tâm lý tiêu dùng cực chuẩn bản xứ.", "Pausing for 48 hours before big purchases prevents most buyer's remorse.", "Dừng lại 48 giờ trước các khoản mua lớn giúp tránh phần lớn cảm giác hối tiếc sau mua."],
        ["make do with", "Phrasal Verb", "xoay xở dùng tạm những gì sẵn có (không cần mua mới)", "Gần gũi và rất tự nhiên.", "Instead of buying another gadget, I realized I could easily make do with what I had.", "Thay vì mua thêm thiết bị mới, tôi nhận ra mình hoàn toàn dùng tốt thứ đang có."],
        ["splurge on something", "Phrasal Verb", "mạnh tay chi tiền tự thưởng cho một món thật xứng đáng", "Từ sắc thái vui vẻ, khác với 'waste money'.", "I keep daily spending modest so I can splurge on good books and travel.", "Tôi giữ chi tiêu hằng ngày gọn gàng để có thể chi mạnh tay cho sách hay và du lịch."],
        ["value for money", "Expression", "xứng đáng với giá tiền", "Collocation cực kỳ quen thuộc khi nhận xét dịch vụ/sản phẩm.", "The neighborhood bistro offers unbeatable value for money.", "Quán ăn nhỏ trong khu phố mang lại chất lượng cực kỳ xứng đáng với giá tiền."],
        ["planned obsolescence", "Expression", "lỗi thời có chủ đích (hãng sản xuất thiết kế để sản phẩm nhanh phải thay mới)", "Cụm C1 siêu đắt giá cho bài nói về công nghệ & tiêu dùng.", "Glued-in batteries are often criticized as an example of planned obsolescence.", "Pin dán keo cứng thường bị chỉ trích là ví dụ điển hình của lỗi thời có chủ đích."],
        ["keep up with the Joneses", "Idiom", "chạy đua khoe mẽ vật chất cho bằng bạn bằng bè", "Thành ngữ kinh điển về áp lực xã hội và tiêu dùng.", "Peace of mind starts the day you stop trying to keep up with the Joneses.", "Sự bình an bắt đầu từ ngày bạn ngừng cố chạy đua vật chất cho bằng hàng xóm."],
        ["less clutter, more clarity", "Expression", "bớt bừa bộn đồ đạc, thêm sáng suốt tâm trí", "Câu tổng kết cực gọn đẹp cho phong cách sống tối giản.", "Living by 'less clutter, more clarity' freed up both my desk and my schedule.", "Sống theo phương châm bớt bừa bộn thêm sáng suốt đã giải phóng cả bàn làm việc lẫn lịch trình của tôi."]
      ],
      speaking: [
        [1, "Tôi luôn ưu tiên chất lượng hơn số lượng khi mua quần áo.", "I always prioritize quality over quantity when buying clothes.", "When it comes to clothes, I choose quality over quantity.", ["quality over quantity", "clothes"], "Châm ngôn tiêu dùng ngắn gọn và chuẩn xác."],
        [1, "Chờ hai ngày trước khi mua đồ lớn giúp tránh cảm giác hối hận sau khi mua.", "Waiting two days before big purchases prevents buyer's remorse.", "Pausing for forty-eight hours helps you avoid buyer's remorse.", ["big purchases", "buyer's remorse"], "'Buyer's remorse' là cụm tâm lý tiêu dùng cực bản xứ."],
        [2, "Dọn gọn bàn làm việc giúp tâm trí sáng suốt hơn và giảm bớt thói quen mua sắm giải sầu.", "Decluttering your desk brings mental clarity and curbs the urge for retail therapy.", "Taking time to declutter clears your mind and reduces retail therapy.", ["Decluttering", "retail therapy"], "Ghép 2 cụm hiện đại rất mượt mà."],
        [2, "Chọn mua đồ bền và đáng đồng tiền bát gạo giúp giảm thiểu tiêu dùng quá mức.", "Choosing durable items that give good bang for your buck helps curb overconsumption.", "Buying durable products with real value for money reduces overconsumption.", ["durable", "bang for your buck", "overconsumption"], "Diễn đạt thông minh, vừa gần gũi vừa có từ khóa C1."],
        [3, "Tối giản không phải là sống kham khổ mà là tiêu dùng có chủ đích, tái sử dụng đồ cũ và ngừng chạy đua vật chất cho bằng người khác.", "Minimalism isn't about deprivation—it's about intentional spending, repurposing what you own, and refusing to keep up with the Joneses.", "True minimalism means intentional consumption, repurposing items, and stopping the race to keep up with the Joneses.", ["intentional", "repurposing", "keep up with the Joneses"], "Định nghĩa lối sống tối giản đầy chiều sâu ở trình độ C1."],
        [3, "Nhiều người tiêu dùng đang ủng hộ luật quyền tự sửa chữa để chống lại tình trạng lỗi thời có chủ đích và chủ nghĩa vật chất lãng phí.", "More consumers are backing right-to-repair laws to push back against planned obsolescence and wasteful materialism.", "Consumers increasingly support right-to-repair rules to fight planned obsolescence and materialism.", ["planned obsolescence", "materialism"], "Nêu vấn đề xã hội hiện đại chuẩn sắc thái báo chí quốc tế."]
      ],
      upgrader: [
        ["Spending an hour to ", "clear away unnecessary messy items from", " your closet feels liberating.", ["declutter", "dehydrate", "decode", "decrease"], 0, "'Declutter' = dọn gọn loại bỏ đồ đạc thừa thãi."],
        ["A ", "long-lasting and sturdy", " leather wallet can serve you for over a decade.", ["curable", "durable", "edible", "capable"], 1, "'Durable' = bền bỉ chịu dùng lâu."],
        ["They avoided an ", "excessively expensive and flashy", " party and donated to charity instead.", ["relevant", "extravagant", "tolerant", "fragrant"], 1, "'Extravagant' = xa hoa phung phí."],
        ["Minimalism encourages ", "thoughtful and purposeful", " choices rather than impulse habits.", ["accidental", "intentional", "occasional", "optional"], 1, "'Intentional choices / living' = lựa chọn có chủ đích rõ ràng."],
        ["Creative makers ", "adapt for a brand-new use", " discarded wooden crates into bookshelves.", ["repurpose", "repulse", "rehearse", "reimburse"], 0, "'Repurpose' = tái sử dụng vào công năng mới."]
      ],
      collocations: [
        ["quality", "over quantity", "chất lượng hơn số lượng", "Choosing quality over quantity saves both space and money."],
        ["buyer's", "remorse", "hối hận ngay sau khi mua", "Sleeping on a decision eliminates most buyer's remorse."],
        ["planned", "obsolescence", "thiết kế mau lỗi thời có chủ đích", "Modular laptops challenge the habit of planned obsolescence."],
        ["bang for", "your buck", "đáng đồng tiền bát gạo", "Public libraries deliver unmatched bang for your buck."],
        ["keep up with", "the Joneses", "chạy đua vật chất bằng bạn bằng bè", "Financial freedom starts when you stop keeping up with the Joneses."],
        ["retail", "therapy", "mua sắm để xả stress", "A long walk works better and costs less than retail therapy."]
      ],
      cloze: [
        ["declutter", "Lối sống tối giản", "Before moving apartments, donate unused clothes to ", " your closets.", "'Declutter closets' = dọn gọn tủ đồ."],
        ["durable", "Mua sắm thông minh", "Solid steel kitchen tools are far more ", " than flimsy plastic gadgets.", "'Durable' = bền chắc theo thời gian."],
        ["overconsumption", "Môi trường & xã hội", "Endless flash sales encourage ", " of items people barely wear twice.", "'Overconsumption' = tiêu dùng quá độ."],
        ["secondhand", "Kinh tế tuần hoàn", "Thrifting ", " coats lets you find wool quality at half the price.", "'Secondhand coats' = áo khoác đã qua sử dụng."],
        ["intentional", "Tài chính cá nhân", "Being ", " with subscriptions saved me hundreds of dollars a year.", "'Be intentional with' = chủ động cân nhắc kỹ với."],
        ["extravagant", "Quản lý chi tiêu", "An ", " lifestyle built on credit cards quickly creates financial anxiety.", "'Extravagant lifestyle' = lối sống xa hoa."],
        ["obsolescence", "Công nghệ bền vững", "Software updates that slow down older phones fuel debates over planned ", ".", "'Planned obsolescence' = lỗi thời có chủ đích."],
        ["thrifty", "Tiết kiệm thông minh", "Growing up with ", " parents taught me how to repair rather than discard.", "'Thrifty' = tiết kiệm khéo léo."],
        ["repurpose", "Sáng tạo xanh", "You can ", " worn cotton T-shirts into soft cleaning cloths.", "'Repurpose A into B' = tái chế công dụng A thành B."],
        ["materialism", "Giá trị sống", "Studies show meaningful experiences bring deeper joy than ", ".", "'Materialism' = lối sống chạy theo vật chất."]
      ],
      scramble: [
        [["Pausing for", "forty-eight hours", "before big purchases", "prevents most", "buyer's remorse."], "Dừng lại 48 giờ trước khi mua đồ lớn giúp tránh hầu hết sự hối hận sau mua.", "Mẹo chi tiêu thông minh"],
        [["Peace of mind", "starts when you", "stop trying to", "keep up with", "the Joneses."], "Sự bình an bắt đầu khi bạn ngừng chạy đua vật chất cho bằng người khác.", "Triết lý tối giản"],
        [["Minimalism is", "about being", "more intentional", "with every", "choice you make."], "Tối giản là sống có chủ đích rõ ràng hơn trong mọi lựa chọn của bạn.", "Lối sống tỉnh thức"],
        [["I keep daily", "spending modest", "so I can splurge", "on travel", "and good books."], "Tôi giữ chi tiêu hằng ngày gọn gàng để mạnh tay đầu tư cho du lịch và sách hay.", "Tài chính cá nhân"],
        [["Buying durable", "everyday goods", "gives you far", "more bang", "for your buck."], "Mua đồ dùng hằng ngày bền bỉ mang lại giá trị xứng đáng đồng tiền hơn nhiều.", "Tiêu dùng bền vững"]
      ],
      spot: [
        ["Phân biệt Worth / Deserve", ["A", "well-made", "winter", "coat", "is", "well", "worth", "to buy."], 7, ["buying.", "buy.", "bought.", "for buying."], "A well-made winter coat is well worth buying.", "Cụm chuẩn là 'be worth + V-ing' ('well worth buying')."],
        ["Cấu trúc Rather than", ["They", "chose", "to", "repair", "the", "chair", "rather", "than", "bought", "a", "new", "one."], 8, ["buying", "to buying", "buys", "had bought"], "They chose to repair the chair rather than buying a new one.", "Sau 'rather than' dùng V-ing ('buying') hoặc V nguyên mẫu song song ('buy'), không dùng quá khứ đơn 'bought'."],
        ["Danh từ không đếm được", ["We", "sold", "several", "old", "furnitures", "before", "downsizing", "our", "home."], 4, ["pieces of furniture", "furniture items of", "a furniture", "furnituring"], "We sold several old pieces of furniture before downsizing our home.", "'Furniture' là danh từ không đếm được — không thêm '-s'; dùng 'pieces of furniture'."],
        ["Giới từ với Spend", ["Many", "people", "spend", "far", "too", "much", "money", "in", "impulse", "purchases."], 7, ["on", "at", "for", "with"], "Many people spend far too much money on impulse purchases.", "Động từ 'spend money/time' luôn đi với giới từ 'ON' ('spend money on something')."],
        ["Cấu trúc Instead of", ["Instead of", "buy", "bottled", "water,", "carry", "a", "durable", "steel", "flask."], 1, ["buying", "to buy", "bought", "buys"], "Instead of buying bottled water, carry a durable steel flask.", "Sau giới từ ghép 'Instead of', động từ luôn chia dạng V-ing ('buying')."]
      ]
    }
  ]);

  // =========================================================================
  // BATCH 4: DAYS 26 – 30 (COMPLETES FULL 30-DAY CURRICULUM)
  // =========================================================================
  registerCompactDays([
    {
      day: 26,
      themeVi: "Thể thao, Kỷ luật & Tinh thần vượt giới hạn",
      themeEn: "Sports, Grit & Resilience",
      quote: ["Champions keep playing until they get it right.", "Billie Jean King", "Nhà vô địch không bỏ cuộc—họ tiếp tục tập luyện cho đến khi làm chuẩn xác."],
      vocab: [
        ["endurance", "/ɪnˈdʒʊə.rəns/", "noun", "B2", "sức bền bỉ chịu đựng kéo dài (thể lực & tinh thần)", "Collocation: 'push your endurance to the limit'.", "Running a half-marathon tests mental endurance just as much as leg strength.", "Chạy bán marathon thử thách sức bền tinh thần chẳng kém gì sức mạnh đôi chân."],
        ["stamina", "/ˈstæm.ɪ.nə/", "noun", "B2", "thể lực dẻo dai, sức chịu đựng bền bỉ", "Gần nghĩa 'endurance', thường dùng với 'build stamina'.", "Consistent aerobic workouts steadily build stamina without risking injury.", "Tập cardio đều đặn giúp tăng sức bền ổn định mà ít rủi ro chấn thương."],
        ["discipline", "/ˈdɪs.ə.plɪn/", "noun", "B2", "tính kỷ luật tự giác", "Câu hay: 'Motivation gets you started; discipline keeps you going.'", "Showing up on rainy mornings is what separates casual wishers from true discipline.", "Có mặt tập luyện vào những sáng mưa mới là thước đo của kỷ luật thật sự."],
        ["setback", "/ˈset.bæk/", "noun", "B2", "bước lùi, trở ngại tạm thời", "Collocation C1: 'bounce back from a setback'.", "Every elite athlete treats an unexpected setback as data for the next comeback.", "Mọi vận động viên đỉnh cao đều coi bước lùi bất ngờ là dữ liệu cho màn trở lại tiếp theo."],
        ["grit", "/ɡrɪt/", "noun", "C1", "bản lĩnh lì lợm, kiên trì bền bỉ theo đuổi mục tiêu dài hạn", "Khái niệm nổi tiếng trong tâm lý học thành công của Angela Duckworth.", "Talent opens doors, yet grit determines who actually finishes the marathon.", "Tài năng mở cánh cửa, nhưng bản lĩnh bền bỉ mới quyết định ai cán đích."],
        ["composure", "/kəmˈpəʊ.ʒər/", "noun", "C1", "sự điềm tĩnh vững vàng dưới áp lực cao", "Collocation: 'keep / maintain composure under pressure'.", "Even two goals down, the captain maintained remarkable composure.", "Dù bị dẫn trước hai bàn, đội trưởng vẫn giữ được sự điềm tĩnh đáng nể."],
        ["adversity", "/ədˈvɜː.sə.ti/", "noun", "C1", "nghịch cảnh, hoàn cảnh khó khăn thử thách", "Cụm đẹp: 'triumph over adversity'.", "Character reveals itself most clearly in how we respond to adversity.", "Bản lĩnh con người bộc lộ rõ nhất qua cách ta đối mặt nghịch cảnh."],
        ["tenacious", "/təˈneɪ.ʃəs/", "adj", "C1", "ngoan cường, bám trụ quyết tâm không buông xuôi", "Nâng cấp mạnh từ 'very determined'.", "Her tenacious defense frustrated opponents twice her height.", "Lối phòng thủ ngoan cường của cô ấy khiến đối thủ cao gấp đôi phải nản lòng."],
        ["formidable", "/ˈfɔː.mɪ.də.bəl/", "adj", "C1", "đáng gờm, đầy uy lực khiến đối thủ phải nể sợ", "Collocation: 'a formidable opponent / formidable challenge'.", "Facing a formidable rival pushed the young swimmer to break her personal record.", "Đối đầu đối thủ đáng gờm đã thúc đẩy kình ngư trẻ phá kỷ lục cá nhân."],
        ["underdog", "/ˈʌn.də.dɒɡ/", "noun", "C1", "kẻ cửa dưới (đội/người bị đánh giá yếu hơn nhưng có thể tạo bất ngờ)", "Từ siêu sống động trong cả thể thao lẫn kinh doanh.", "Everyone in the stadium cheered loudly as the underdog team forced overtime.", "Cả sân vận động hò reo vang dội khi đội cửa dưới kéo trận đấu vào hiệp phụ."]
      ],
      expressions: [
        ["bounce back", "Phrasal Verb", "bật dậy phục hồi mạnh mẽ sau thất bại/chấn thương", "Cụm động từ giàu năng lượng tích cực nhất.", "True champions aren't undefeated—they simply bounce back faster.", "Nhà vô địch thật sự không phải người chưa từng thua—họ chỉ bật dậy nhanh hơn."],
        ["push past your limits", "Expression", "vượt qua giới hạn bản thân", "Cụm truyền cảm hứng trong thể thao và học tập.", "Having a training partner encourages you to safely push past your limits.", "Có bạn tập cùng khích lệ bạn vượt qua giới hạn bản thân một cách an toàn."],
        ["throw in the towel", "Idiom", "tung khăn trắng đầu hàng, bỏ cuộc", "Nguồn gốc quyền anh; cực phổ biến ở thể phủ định ('never throw in the towel').", "Even after three rejected drafts, she refused to throw in the towel.", "Dù bị từ chối ba bản thảo, cô ấy vẫn nhất quyết không bỏ cuộc."],
        ["get a second wind", "Idiom", "lấy lại nguồn sức lực bất ngờ lúc tưởng đã đuối sức", "Thành ngữ chạy bộ cực hay dùng cho cả công việc!", "Around kilometer fifteen, I caught a second wind and finished strong.", "Đến khoảng km thứ 15, tôi bỗng hồi sức mạnh mẽ và về đích ấn tượng."],
        ["give it your all", "Expression", "dốc hết 100% sức lực và tâm huyết", "Cách khích lệ tự nhiên, chân thành.", "Win or lose, you can walk away proud when you know you gave it your all.", "Thắng hay thua, bạn vẫn có thể tự hào bước ra khi biết mình đã dốc hết sức."],
        ["keep your eye on the ball", "Idiom", "tập trung cao độ vào mục tiêu chính, không sao nhãng", "Rất thông dụng trong thể thao lẫn công sở.", "Ignore noisy rumors and keep your eye on the ball until launch day.", "Hãy bỏ qua tin đồn ồn ào và tập trung trọn vẹn vào mục tiêu đến ngày ra mắt."],
        ["level up", "Phrasal Verb", "nâng cấp lên một tầm cao mới", "Hiện đại, trẻ trung cho cả game, thể thao và phát triển bản thân.", "Recording yourself practicing is a fast way to level up your speaking skills.", "Tự ghi âm lúc luyện tập là cách nhanh để nâng cấp kỹ năng nói lên tầm mới."],
        ["down to the wire", "Idiom", "căng thẳng kịch tính đến tận giây phút cuối cùng", "Nguồn gốc đua ngựa; dùng cực hay khi mô tả trận đấu hoặc deadline sát nút.", "The championship final went right down to the wire in the final ten seconds.", "Trận chung kết kịch tính đến tận mười giây cuối cùng."],
        ["no pain, no gain", "Idiom", "có công mài sắt có ngày nên kim (không nỗ lực thì không có thành quả)", "Câu động viên cổ điển quen thuộc.", "Those early-morning drills were tough, yet no pain, no gain held true.", "Những buổi tập sáng sớm thật vất vả, nhưng công sức nào cũng có giá trị của nó."],
        ["go the distance", "Idiom", "đủ sức bền theo đuổi trọn vẹn đến đích cuối cùng", "Dùng tuyệt đẹp cho mục tiêu học tiếng Anh đường dài!", "Short 15-minute daily sessions help busy learners go the distance.", "Các buổi học ngắn 15 phút mỗi ngày giúp người bận rộn đi trọn đường dài."]
      ],
      speaking: [
        [1, "Dù kết quả thế nào, cứ dốc hết sức mình là bạn có thể tự hào rồi.", "No matter the outcome, giving it your all is something to be proud of.", "Win or lose, you can feel proud if you give it your all.", ["outcome", "giving it your all"], "Cụm động viên ấm áp và rất chuẩn bản xứ."],
        [1, "Đừng vội bỏ cuộc chỉ sau một vài trở ngại đầu tiên.", "Don't throw in the towel after just a few early setbacks.", "Never throw in the towel over a couple of early setbacks.", ["throw in the towel", "setbacks"], "Idiom quyền anh cực sống động thay cho 'give up'."],
        [2, "Những buổi luyện tập đều đặn giúp bạn rèn kỷ luật và đủ sức đi trọn đường dài.", "Consistent daily practice builds discipline and helps you go the distance.", "Practicing steadily every day builds discipline so you can go the distance.", ["discipline", "go the distance"], "Phản ánh chính xác tinh thần học 15 phút/ngày!"],
        [2, "Giữ sự điềm tĩnh trước một đối thủ đáng gờm là dấu ấn của bản lĩnh thật sự.", "Keeping your composure against a formidable opponent is the mark of true grit.", "Maintaining composure facing a formidable rival shows genuine grit.", ["composure", "formidable", "grit"], "Bộ 3 từ vựng C1 sắc nét cho chủ đề thể thao/bản lĩnh."],
        [3, "Dù bị đánh giá là đội cửa dưới, tinh thần ngoan cường đã giúp họ bật dậy sau nghịch cảnh và kéo trận đấu kịch tính đến phút chót.", "Despite being the underdogs, their tenacious spirit helped them bounce back from adversity and take the match down to the wire.", "Even as underdogs, their tenacious attitude let them bounce back from adversity and push the final down to the wire.", ["underdogs", "tenacious", "bounce back", "down to the wire"], "Kể chuyện thể thao sống động chuẩn bình luận viên C1!"],
        [3, "Động lực có thể giúp bạn khởi đầu, nhưng chính kỷ luật tự giác và sức bền tinh thần mới giúp bạn vượt qua giới hạn của chính mình.", "Motivation may get you started, yet self-discipline and mental endurance are what push you past your limits.", "While motivation sparks the start, discipline and endurance help you push past your limits.", ["self-discipline", "endurance", "push ... past your limits"], "Câu đối lập giàu nhạc điệu và truyền cảm hứng."]
      ],
      upgrader: [
        ["True leaders keep their ", "calm self-control under pressure", " during emergencies.", ["exposure", "composure", "enclosure", "disclosure"], 1, "'Keep/maintain composure' = giữ sự điềm tĩnh vững vàng."],
        ["She proved a ", "powerfully impressive and tough", " challenger on the clay court.", ["affordable", "formidable", "comfortable", "forgettable"], 1, "'Formidable opponent/challenge' = đối thủ/thử thách đáng gờm."],
        ["His ", "refusing to let go or quit", " pursuit of mastery finally paid off.", ["tenacious", "spacious", "gracious", "delicious"], 0, "'Tenacious' = ngoan cường, bền bỉ đeo bám."],
        ["Great athletes grow stronger through ", "hardship and difficult times", ".", ["diversity", "adversity", "university", "curiosity"], 1, "Cẩn thận: 'adversity' (nghịch cảnh) ≠ 'diversity' (sự đa dạng)."],
        ["Everyone rooted for the ", "less favored contestant", " in the finals.", ["undertaker", "underdog", "underline", "underpass"], 1, "'Underdog' = đội/người cửa dưới."]
      ],
      collocations: [
        ["bounce back", "from a setback", "bật dậy mạnh mẽ sau bước lùi", "Resilient minds bounce back from a setback quickly."],
        ["keep your", "composure", "giữ vững sự điềm tĩnh", "Breathe slowly to keep your composure during interviews."],
        ["triumph over", "adversity", "chiến thắng vượt lên nghịch cảnh", "Her biography celebrates how she triumphed over adversity."],
        ["formidable", "opponent", "đối thủ đáng gờm", "Respecting a formidable opponent keeps your focus sharp."],
        ["throw in", "the towel", "bỏ cuộc đầu hàng", "Rest if you're tired, but don't throw in the towel."],
        ["go", "the distance", "đi trọn chặng đường dài đến đích", "Pace yourself wisely so you can go the distance."]
      ],
      cloze: [
        ["endurance", "Chạy bộ đường dài", "Ultramarathons are the ultimate celebration of human physical ", ".", "'Physical endurance' = sức bền thể chất."],
        ["stamina", "Tập luyện thể lực", "Jumping rope for ten minutes a day builds impressive cardio ", ".", "'Build stamina' = tăng thể lực bền bỉ."],
        ["discipline", "Thói quen thành công", "Studying fifteen minutes even on busy days is pure ", ".", "'Pure discipline' = tính kỷ luật thực thụ."],
        ["setback", "Tâm lý vượt khó", "Missing a promotion felt painful, yet that ", " led her to a far better role.", "'Setback' = bước lùi tạm thời."],
        ["grit", "Tâm lý học thành công", "Researchers define ", " as passion combined with long-term persistence.", "'Grit' = bản lĩnh bền bỉ kiên cường."],
        ["composure", "Áp lực thi đấu", "The goalkeeper never lost his ", " during the tense penalty shootout.", "'Lose/keep composure' = mất/giữ sự bình tĩnh."],
        ["adversity", "Nghị lực sống", "Facing ", " together forged an unbreakable bond among teammates.", "'Facing adversity' = đối mặt nghịch cảnh."],
        ["tenacious", "Thể thao đỉnh cao", "Her ", " comeback from knee surgery inspired young players nationwide.", "'Tenacious comeback' = màn trở lại ngoan cường."],
        ["formidable", "Thử thách lớn", "Learning a third language while working full-time is a ", " feat.", "'Formidable feat' = kỳ tích đáng nể."],
        ["underdog", "Kịch tính thể thao", "Few sports stories are sweeter than watching an ", " lift the trophy.", "'Underdog' = người/đội cửa dưới tạo kỳ tích."]
      ],
      scramble: [
        [["Short daily", "study sessions", "help busy learners", "go the", "distance."], "Các buổi học ngắn mỗi ngày giúp người bận rộn đi trọn đường dài.", "Bí quyết tự học"],
        [["Even after", "three setbacks,", "she refused to", "throw in", "the towel."], "Ngay cả sau ba lần vấp ngã, cô ấy vẫn nhất quyết không bỏ cuộc.", "Tinh thần bền bỉ"],
        [["The championship", "final went", "right down", "to the wire."], "Trận chung kết diễn ra căng thẳng kịch tính đến tận giây phút chót.", "Tường thuật thể thao"],
        [["Win or lose,", "you can feel proud", "when you know", "you gave it", "your all."], "Thắng hay thua, bạn vẫn tự hào khi biết mình đã dốc hết sức lực.", "Tinh thần thượng võ"],
        [["Ignore noisy", "distractions and", "keep your eye", "on the ball."], "Bỏ qua những thứ gây nhiễu và tập trung cao độ vào mục tiêu chính.", "Sự tập trung"]
      ],
      spot: [
        ["Nhầm lẫn Adversity / Diversity", ["Their", "team", "grew", "stronger", "after", "overcoming", "severe", "diversity."], 7, ["adversity.", "adverse.", "diverse.", "adversarial."], "Their team grew stronger after overcoming severe adversity.", "'Adversity' là nghịch cảnh/khó khăn; 'diversity' là sự đa dạng."],
        ["Cấu trúc Despite + V-ing", ["Despite", "she", "injured", "her", "ankle,", "she", "stayed", "optimistic."], 0, ["Although", "In spite of", "Even", "However"], "Although she injured her ankle, she stayed optimistic.", "Trước mệnh đề đầy đủ (S + V) dùng 'Although / Even though', không dùng 'Despite'."],
        ["Phân biệt Beat / Win", ["The", "underdog", "team", "surprisingly", "won", "the", "defending", "champions."], 4, ["beat", "winning", "won against to", "beaten"], "The underdog team surprisingly beat the defending champions.", "Dùng 'WIN a match/trophy/medal' (thắng giải/trận), còn thắng ĐỐI THỦ phải dùng 'BEAT an opponent/team'!"],
        ["Giới từ với Proud", ["You", "should", "feel", "genuinely", "proud", "for", "your", "steady", "discipline."], 5, ["of", "with", "about", "on"], "You should feel genuinely proud of your steady discipline.", "Cụm chuẩn là 'be proud OF something/someone'."],
        ["Cấu trúc Refuse", ["Even", "under", "exhaustion,", "he", "refused", "giving", "up", "the", "race."], 5, ["to give", "give", "gave", "for giving"], "Even under exhaustion, he refused to give up the race.", "Động từ 'refuse' luôn đi với 'TO + V' ('refuse to give up')."]
      ]
    },
    {
      day: 27,
      themeVi: "Ẩm thực, Nông nghiệp & Nguồn gốc thực phẩm",
      themeEn: "Food Culture & Agriculture",
      quote: ["Tell me what you eat, and I will tell you who you are.", "Jean Anthelme Brillat-Savarin", "Hãy cho tôi biết bạn ăn gì, tôi sẽ cho bạn biết bạn là người thế nào."],
      vocab: [
        ["artisanal", "/ˌɑː.tɪˈzæn.əl/", "adj", "C1", "làm thủ công truyền thống số lượng nhỏ, chú trọng chất lượng", "Thường đi với 'artisanal bread / cheese / coffee'.", "Neighborhood bakeries specializing in artisanal sourdough are thriving again.", "Các tiệm bánh khu phố chuyên bánh mì men tự nhiên thủ công đang phát triển trở lại."],
        ["fermented", "/fəˈmen.tɪd/", "adj", "B2", "lên men tự nhiên (kim chi, dưa muối, nước mắm, sữa chua)", "Cực kỳ hữu ích khi giới thiệu ẩm thực châu Á & sức khỏe đường ruột!", "Traditional fermented foods like kimchi and pickled mustard greens support gut health.", "Thực phẩm lên men truyền thống như kim chi và dưa cải muối rất tốt cho đường ruột."],
        ["organic", "/ɔːˈɡæn.ɪk/", "adj", "B2", "hữu cơ (canh tác tự nhiên không hóa chất tổng hợp)", "Collocation: 'organic produce / organic farming'.", "Demand for certified organic produce has grown steadily among urban families.", "Nhu cầu rau quả hữu cơ có chứng nhận tăng đều ở các gia đình đô thị."],
        ["seasonal", "/ˈsiː.zən.əl/", "adj", "B2", "theo mùa (mùa nào thức nấy tươi ngon nhất)", "Cụm đẹp: 'seasonal ingredients'.", "Cooking with seasonal ingredients tastes fresher and supports nearby farms.", "Nấu ăn bằng nguyên liệu theo mùa vừa tươi ngon hơn vừa ủng hộ nông trại địa phương."],
        ["savor", "/ˈseɪ.vər/", "verb", "C1", "thưởng thức chậm rãi trọn vẹn hương vị (hoặc khoảnh khắc)", "Nâng cấp cực tinh tế cho 'enjoy eating slowly' (Anh-Anh: 'savour').", "Put your phone aside so you can truly savor every spoonful of hot pho.", "Hãy đặt điện thoại sang một bên để thưởng thức trọn vẹn từng thìa phở nóng."],
        ["palate", "/ˈpæl.ət/", "noun", "C1", "khẩu vị, khả năng cảm nhận tinh tế mùi vị", "Phân biệt với 'palette' (bảng màu ở Ngày 16)!", "Living across three regions broadened her palate for bold herbs and spices.", "Sống qua ba vùng miền đã mở rộng khẩu vị của cô với các loại rau thơm và gia vị đậm đà."],
        ["gastronomy", "/ɡæsˈtrɒn.ə.mi/", "noun", "C1", "nghệ thuật ẩm thực, văn hóa ăn uống tinh hoa", "Từ học thuật C1 rất sang khi giới thiệu ẩm thực Việt Nam ra thế giới.", "Street stalls are the vibrant heartbeat of Vietnamese gastronomy.", "Những hàng quán vỉa hè là nhịp đập sôi động của nền ẩm thực Việt Nam."],
        ["pesticide", "/ˈpes.tɪ.saɪd/", "noun", "B2", "thuốc trừ sâu", "Từ khóa quan trọng trong chủ đề an toàn thực phẩm & nông nghiệp.", "Precision drones help farmers apply far less pesticide while protecting crops.", "Thiết bị bay chính xác giúp nông dân dùng ít thuốc trừ sâu hơn mà vẫn bảo vệ mùa màng."],
        ["aroma", "/əˈrəʊ.mə/", "noun", "B2", "hương thơm quyến rũ lan tỏa (cà phê, gia vị, bánh nướng)", "Trang trọng và giàu cảm xúc hơn 'nice smell'.", "The rich aroma of freshly roasted coffee drifted out onto the quiet street.", "Hương thơm nồng nàn của cà phê mới rang lan tỏa ra con phố yên tĩnh."],
        ["perishable", "/ˈper.ɪ.ʃə.bəl/", "adj", "C1", "dễ hư hỏng, cần bảo quản lạnh hoặc dùng sớm (rau tươi, sữa, hải sản)", "Collocation: 'perishable goods / produce'.", "Cold-chain delivery cuts spoilage of perishable fruits between farms and cities.", "Vận chuyển chuỗi lạnh giảm hư hỏng trái cây tươi từ nông trại về thành phố."]
      ],
      expressions: [
        ["farm-to-table", "Expression", "từ nông trại trực tiếp tới bàn ăn (tươi sạch, minh bạch nguồn gốc)", "Cụm ẩm thực hiện đại siêu phổ biến toàn cầu.", "Farm-to-table restaurants build their menus around what growers harvested that morning.", "Nhà hàng farm-to-table lên thực đơn dựa trên đúng nông sản thu hoạch sáng hôm đó."],
        ["comfort food", "Expression", "món ăn gợi cảm giác ấm cúng, xoa dịu tâm hồn", "Cụm ai cũng thích khi trò chuyện về ẩm thực quê hương.", "A steaming bowl of ginger chicken porridge is my ultimate rainy-day comfort food.", "Một bát cháo gà gừng nóng hổi là món ăn xoa dịu tâm hồn tuyệt nhất ngày mưa của tôi."],
        ["acquired taste", "Expression", "món ăn có vị lạ lúc đầu, phải ăn quen mới thấy nghiện", "Cực chuẩn khi giới thiệu sầu riêng, mắm tôm hay cà phê đen nguyên chất cho bạn nước ngoài!", "Durian and fermented shrimp paste can be an acquired taste for first-time visitors.", "Sầu riêng và mắm tôm có thể là hương vị kén người lúc đầu với du khách lần đầu thử."],
        ["mouth-watering", "Expression", "ngon chảy nước miếng, hấp dẫn không cưỡng nổi", "Tính từ ghép miêu tả món ăn cực sinh động.", "The night market is filled with the mouth-watering scent of grilled lemongrass pork.", "Chợ đêm tràn ngập mùi thịt nướng sả thơm nức hấp dẫn không cưỡng nổi."],
        ["food for the soul", "Expression", "món ăn nuôi dưỡng tâm hồn", "Cách nói đầy cảm xúc cho bữa cơm sum vầy.", "Sharing a slow home-cooked meal with family is genuine food for the soul.", "Cùng gia đình thưởng thức bữa cơm nhà chậm rãi là món ăn nuôi dưỡng tâm hồn thực sự."],
        ["from farm to fork", "Expression", "xuyên suốt chuỗi thực phẩm từ đồng ruộng đến đĩa ăn", "Dùng trong chủ đề truy xuất nguồn gốc và nông nghiệp bền vững.", "Consumers increasingly demand transparency from farm to fork.", "Người tiêu dùng ngày càng đòi hỏi sự minh bạch từ nông trại đến bàn ăn."],
        ["have a sweet tooth", "Idiom", "hảo ngọt, rất thích đồ ngọt/bánh kẹo", "Thành ngữ giao tiếp cực tự nhiên và dễ thương.", "I don't really have a sweet tooth—I'll always pick savory street snacks over cake.", "Tôi không hảo ngọt lắm—tôi luôn chọn đồ ăn vặt mặn thay vì bánh ngọt."],
        ["whet your appetite", "Idiom", "kích thích vị giác / khơi gợi sự háo hức mong chờ", "Chú ý chính tả là 'whet' (mài sắc), KHÔNG phải 'wet'! Dùng được cả nghĩa bóng.", "The fragrant herb broth instantly whets your appetite on a chilly evening.", "Nồi nước dùng thơm mùi thảo mộc lập tức kích thích vị giác trong buổi tối se lạnh."],
        ["eat out", "Phrasal Verb", "đi ăn hàng bên ngoài", "Tự nhiên hơn 'go to a restaurant to eat'.", "Cooking at home on weekdays makes eating out on Saturdays feel like a real treat.", "Nấu ăn ở nhà các ngày trong tuần khiến việc đi ăn ngoài thứ Bảy trở nên thật đáng mong đợi."],
        ["locally sourced", "Expression", "có nguồn gốc từ địa phương gần đó", "Collocation C1 rất hay cho ẩm thực bền vững.", "Menus featuring locally sourced vegetables shrink transport emissions dramatically.", "Thực đơn dùng rau củ địa phương giúp giảm mạnh khí thải vận chuyển."]
      ],
      speaking: [
        [1, "Một bát phở nóng là món ăn xoa dịu tâm hồn tuyệt nhất của tôi vào ngày mưa.", "A steaming bowl of pho is my ultimate comfort food on a rainy day.", "Hot pho is my favorite comfort food whenever it rains.", ["steaming bowl", "comfort food"], "Cụm 'ultimate comfort food' cực tự nhiên và giàu cảm xúc."],
        [1, "Sầu riêng là món phải ăn quen mới thấy ngon với nhiều du khách nước ngoài.", "Durian is definitely an acquired taste for many foreign visitors.", "For many international visitors, durian can be an acquired taste.", ["acquired taste", "visitors"], "Cách giải thích khéo léo và chuẩn bản xứ nhất cho món ăn đặc trưng."],
        [2, "Hãy cất điện thoại đi để thưởng thức trọn vẹn hương thơm và vị ngon của bữa ăn.", "Put your phone away so you can truly savor the aroma and flavor of the meal.", "Set your phone aside to genuinely savor the aroma and flavors.", ["savor", "aroma"], "Cặp từ ẩm thực giàu hình ảnh: savor + aroma."],
        [2, "Nấu ăn bằng nguyên liệu theo mùa có nguồn gốc địa phương vừa tươi ngon vừa bền vững.", "Cooking with locally sourced, seasonal ingredients is both fresher and more sustainable.", "Using seasonal, locally sourced produce tastes fresher and is more sustainable.", ["locally sourced", "seasonal ingredients"], "Hai collocation chuẩn C1 về ẩm thực xanh."],
        [3, "Các món lên men truyền thống và tiệm bánh thủ công đang trở lại mạnh mẽ khi thực khách tìm kiếm hương vị chân thật và sức khỏe tốt hơn.", "Traditional fermented dishes and artisanal bakeries are making a comeback as diners seek authentic flavors and better gut health.", "Artisanal bread and fermented foods are booming again because diners value authentic taste and wellness.", ["fermented", "artisanal", "authentic flavors"], "Lập luận xu hướng ẩm thực hiện đại cực kỳ lưu loát."],
        [3, "Chuỗi cung ứng từ nông trại tới bàn ăn giúp giảm hư hỏng nông sản tươi, hạn chế thuốc trừ sâu và nâng tầm văn hóa ẩm thực địa phương.", "A farm-to-table supply chain cuts spoilage of perishable produce, limits pesticide use, and elevates local gastronomy.", "Farm-to-table networks curb waste of perishable goods, reduce pesticides, and celebrate local gastronomy.", ["farm-to-table", "perishable", "pesticide", "gastronomy"], "Gói gọn 4 từ vựng chuyên sâu cực chuẩn mực."]
      ],
      upgrader: [
        ["Take a quiet minute to ", "slowly and deeply enjoy", " your morning espresso.", ["swallow", "savor", "serve", "save"], 1, "'Savor' diễn tả sự thưởng thức chậm rãi, trân trọng từng chút vị."],
        ["Street markets showcase the rich ", "culinary art and food culture", " of Southeast Asia.", ["astronomy", "gastronomy", "autonomy", "economy"], 1, "'Gastronomy' = tinh hoa nghệ thuật ẩm thực."],
        ["Berries and fresh herbs are highly ", "quick to spoil if not chilled", " goods.", ["durable", "perishable", "washable", "portable"], 1, "'Perishable goods' = thực phẩm tươi dễ hỏng."],
        ["The bakery is famous for its ", "traditionally handcrafted", " rye loaves.", ["artificial", "artisanal", "annual", "additional"], 1, "'Artisanal' (thủ công truyền thống) ≠ 'artificial' (nhân tạo)!"],
        ["Traveling expanded his ", "sense of taste and flavor appreciation", " for spicy regional dishes.", ["palette", "palate", "pillar", "parcel"], 1, "'Palate' = khẩu vị; 'palette' = bảng phối màu."]
      ],
      collocations: [
        ["acquired", "taste", "vị lạ ăn quen mới thấy mê", "Unsweetened matcha can be an acquired taste at first."],
        ["comfort", "food", "món ăn gợi cảm giác ấm áp", "Grandma's noodle soup will always be my comfort food."],
        ["locally", "sourced", "nguyên liệu khai thác từ địa phương", "The chef prides herself on locally sourced seafood."],
        ["perishable", "produce", "nông sản tươi dễ hư hỏng", "Better cold storage protects perishable produce from waste."],
        ["whet", "your appetite", "kích thích vị giác / sự háo hức", "A bright citrus salad is perfect to whet your appetite."],
        ["farm-to-table", "dining", "ẩm thực trực tiếp từ nông trại đến bàn ăn", "Farm-to-table dining reconnects city dwellers with growers."]
      ],
      cloze: [
        ["artisanal", "Ẩm thực thủ công", "Small-batch ", " chocolate highlights the unique cocoa notes of each region.", "'Artisanal chocolate' = sô-cô-la làm thủ công."],
        ["fermented", "Dinh dưỡng truyền thống", "Yogurt, miso, and ", " cabbage are prized across cultures for digestion.", "'Fermented' = lên men tự nhiên."],
        ["organic", "Nông nghiệp sạch", "Transitioning to ", " farming takes patience while soil fertility rebuilds.", "'Organic farming' = canh tác hữu cơ."],
        ["seasonal", "Mẹo đi chợ", "Buying ", " mangoes in summer means sweeter fruit at half the price.", "'Seasonal' = đúng mùa vụ."],
        ["savor", "Sống chậm", "Meals feel far more satisfying when we slow down and ", " each bite.", "'Savor each bite' = nhâm nhi thưởng thức từng miếng."],
        ["palate", "Khám phá ẩm thực", "Balancing sweet, sour, salty, and spicy delights the ", ".", "'Delight the palate' = làm say lòng vị giác."],
        ["gastronomy", "Du lịch ẩm thực", "Travelers now visit Vietnam as much for its world-class ", " as its beaches.", "'World-class gastronomy' = nền ẩm thực đẳng cấp thế giới."],
        ["pesticide", "An toàn thực phẩm", "Natural predators like ladybugs help reduce chemical ", " use in orchards.", "'Pesticide use' = việc sử dụng thuốc trừ sâu."],
        ["aroma", "Quán cà phê sáng", "Nothing welcomes the morning quite like the warm ", " of toasted cinnamon.", "'Warm aroma' = hương thơm nồng ấm."],
        ["perishable", "Hậu cần thực phẩm", "Supermarkets discount ", " bakery items in the evening to prevent food waste.", "'Perishable items' = thực phẩm dễ hỏng trong ngày."]
      ],
      scramble: [
        [["Sharing a slow", "home-cooked meal", "with family is", "genuine food", "for the soul."], "Cùng gia đình thưởng thức bữa cơm nhà chậm rãi là món ăn nuôi dưỡng tâm hồn.", "Gia đình & ẩm thực"],
        [["Durian can be", "an acquired taste", "for many", "first-time", "international visitors."], "Sầu riêng có thể là hương vị kén người lúc đầu với nhiều du khách lần đầu thử.", "Giới thiệu đặc sản"],
        [["Menus featuring", "locally sourced", "seasonal produce", "shrink transport", "emissions."], "Thực đơn dùng nông sản địa phương theo mùa giảm mạnh khí thải vận chuyển.", "Ẩm thực bền vững"],
        [["Put your phone", "aside so you", "can truly savor", "every single", "spoonful."], "Hãy đặt điện thoại sang bên để thưởng thức trọn vẹn từng thìa ăn.", "Ăn uống tỉnh thức"],
        [["Cooking at home", "on weekdays makes", "eating out", "feel like", "a special treat."], "Nấu ở nhà ngày thường khiến việc đi ăn hàng trở thành một niềm vui đặc biệt.", "Thói quen sống"]
      ],
      spot: [
        ["Nhầm lẫn Artificial / Artisanal", ["We", "bought", "freshly", "baked", "artificial", "sourdough", "from", "a", "local", "baker."], 4, ["artisanal", "artistic", "artificially", "artisan of"], "We bought freshly baked artisanal sourdough from a local baker.", "'Artisanal' = làm thủ công truyền thống tinh tế; 'artificial' = nhân tạo, giả!"],
        ["Tính từ Taste + adj", ["This", "fresh", "lemongrass", "broth", "tastes", "amazingly", "on", "a", "cool", "night."], 5, ["amazing", "amazement", "amazed", "amazingness"], "This fresh lemongrass broth tastes amazing on a cool night.", "Động từ chỉ giác quan ('taste', 'smell', 'sound', 'look') đi với TÍNH TỪ ('tastes amazing'), không dùng trạng từ."],
        ["Nhầm lẫn Whet / Wet", ["The", "crisp", "appetizer", "really", "wet", "my", "appetite", "for", "dinner."], 4, ["whetted", "wetted", "watered", "whet to"], "The crisp appetizer really whetted my appetite for dinner.", "Thành ngữ chuẩn là 'whet one's appetite' (quá khứ: 'whetted'), không phải 'wet' (làm ướt)!"],
        ["Danh từ đếm được / không đếm được", ["The", "farmers'", "market", "sells", "a", "wide", "variety", "of", "fresh", "produces."], 9, ["produce.", "product of farms.", "producing.", "a produce."], "The farmers' market sells a wide variety of fresh produce.", "Khi mang nghĩa 'nông sản tươi', 'produce' (/ˈprɒd.juːs/) là danh từ KHÔNG đếm được, không thêm '-s'."],
        ["Phân biệt Cook / Cooker", ["My", "grandmother", "is", "the", "most", "gifted", "cooker", "in", "our", "whole", "family."], 6, ["cook", "cooking", "chef of pan", "cookers"], "My grandmother is the most gifted cook in our whole family.", "'Cook' là người nấu ăn (đầu bếp); 'cooker' là cái bếp / nồi nấu (rice cooker)!"]
      ]
    },
    {
      day: 28,
      themeVi: "Lịch sử, Di sản & Bài học quá khứ",
      themeEn: "History & Cultural Heritage",
      quote: ["Those who cannot remember the past are condemned to repeat it.", "George Santayana", "Những ai không nhớ bài học quá khứ sẽ có nguy cơ lặp lại chính nó."],
      vocab: [
        ["heritage", "/ˈher.ɪ.tɪdʒ/", "noun", "B2", "di sản văn hóa, lịch sử truyền lại qua nhiều thế hệ", "Collocation: 'cultural heritage / UNESCO World Heritage site'.", "Preserving architectural heritage gives a city a soul that glass towers alone cannot provide.", "Bảo tồn di sản kiến trúc mang lại cho thành phố một linh hồn mà nhà kính không thể thay thế."],
        ["artifact", "/ˈɑː.tɪ.fækt/", "noun", "C1", "hiện vật cổ do con người xưa chế tác (Anh-Anh: 'artefact')", "Rất phổ biến trong bảo tàng và khảo cổ học.", "Bronze drums are among the most iconic ancient artifacts in Southeast Asia.", "Trống đồng nằm trong số những hiện vật cổ mang tính biểu tượng nhất Đông Nam Á."],
        ["chronicle", "/ˈkrɒn.ɪ.kəl/", "verb / noun", "C1", "ghi chép lại theo trình tự thời gian; biên niên sử", "Động từ C1 sang trọng hơn hẳn 'record history'.", "Her documentary chronicles five generations of traditional silk weavers.", "Bộ phim tài liệu của cô ghi lại hành trình năm thế hệ nghệ nhân dệt lụa truyền thống."],
        ["legacy", "/ˈleɡ.ə.si/", "noun", "C1", "di sản tinh thần/thành tựu để lại cho đời sau", "Collocation: 'leave a lasting legacy'.", "Dedicated teachers leave a lasting legacy through every student they inspire.", "Những người thầy tận tâm để lại di sản bền lâu qua từng thế hệ học trò họ truyền cảm hứng."],
        ["commemorate", "/kəˈmem.ə.reɪt/", "verb", "C1", "tưởng niệm, kỷ niệm trang trọng một sự kiện/nhân vật lịch sử", "Trang trọng hơn 'celebrate' khi mang sắc thái tri ân lịch sử.", "A quiet lantern festival is held every autumn to commemorate the town's founding.", "Lễ hội đèn lồng trang nhã được tổ chức mỗi mùa thu để kỷ niệm ngày lập trấn."],
        ["dynasty", "/ˈdɪn.ə.sti/", "noun", "B2", "triều đại lịch sử", "Thiết yếu khi kể lịch sử phương Đông bằng tiếng Anh.", "Ceramic craftsmanship reached extraordinary refinement during the Ly Dynasty.", "Nghệ thuật gốm đạt đến độ tinh xảo phi thường vào thời nhà Lý."],
        ["preservation", "/ˌprez.əˈveɪ.ʃən/", "noun", "C1", "sự gìn giữ, bảo tồn nguyên trạng di tích/văn hóa", "Cụm: 'historic preservation / cultural preservation'.", "Digital 3D scanning has become an invaluable tool for monument preservation.", "Quét 3D kỹ thuật số đã trở thành công cụ vô giá cho công tác bảo tồn di tích."],
        ["archival", "/ɑːˈkaɪ.vəl/", "adj", "C1", "thuộc kho lưu trữ tư liệu lịch sử gốc", "Collocation: 'archival footage / archival records'.", "Restored archival photographs reveal how lively the old river port was a century ago.", "Những bức ảnh lưu trữ phục chế cho thấy bến cảng sông xưa nhộn nhịp thế nào một thế kỷ trước."],
        ["ancestry", "/ˈæn.ses.tri/", "noun", "C1", "dòng dõi tổ tiên, nguồn cội gia tộc", "Trang trọng hơn 'family background'.", "Tracing family ancestry connects younger generations to forgotten migration stories.", "Tìm hiểu cội nguồn gia tộc kết nối thế hệ trẻ với những câu chuyện di cư bị lãng quên."],
        ["retrospect", "/ˈret.rə.spekt/", "noun", "C1", "sự hồi tưởng nhìn lại quá khứ", "Cụm vàng C1: 'in retrospect' (ngẫm lại sau khi sự việc qua đi — đồng nghĩa sang trọng của 'in hindsight').", "In retrospect, preserving the old train station proved a visionary decision.", "Nhìn lại quá khứ, việc giữ lại nhà ga cổ hóa ra là một quyết định đầy tầm nhìn."]
      ],
      expressions: [
        ["in retrospect", "Expression", "nhìn lại sau khi sự việc đã qua", "Cụm nối câu C1 cực thanh lịch trong kể chuyện và phân tích lịch sử.", "In retrospect, the printing press reshaped society even faster than contemporaries realized.", "Nhìn lại lịch sử, máy in đã tái định hình xã hội nhanh hơn nhiều so với người đương thời hình dung."],
        ["a turning point", "Expression", "bước ngoặt lịch sử làm thay đổi toàn bộ cục diện", "Cụm không thể thiếu khi bàn về lịch sử hoặc đời người.", "Moving to a coastal city marked a major turning point in her career.", "Chuyển đến sống ở thành phố biển đánh dấu bước ngoặt lớn trong sự nghiệp của cô ấy."],
        ["stand on the shoulders of giants", "Idiom", "đứng trên vai những người khổng lồ (kế thừa thành tựu người đi trước)", "Câu nói nổi tiếng của Isaac Newton; cực đẹp về sự tiếp nối tri thức.", "Every modern scientist stands on the shoulders of giants who came before.", "Mọi nhà khoa học hiện đại đều kế thừa nền móng từ những bậc tiền bối vĩ đại."],
        ["a blast from the past", "Idiom", "ký ức ùa về từ quá khứ (một món đồ, bài hát gợi kỷ niệm xưa)", "Cách nói vui vẻ, gần gũi khi bắt gặp đồ cũ hay nhạc xưa.", "Finding my old cassette player in the attic was a total blast from the past.", "Tìm thấy chiếc máy nghe băng cũ trên gác mái làm cả bầu trời ký ức ùa về."],
        ["pass down from generation to generation", "Expression", "truyền lại từ đời này sang đời khác", "Cụm mượt mà cho văn hóa, nghề thủ công, công thức gia truyền.", "Folk melodies were passed down orally from generation to generation.", "Những làn điệu dân ca được truyền miệng từ thế hệ này sang thế hệ khác."],
        ["history repeats itself", "Expression", "lịch sử thường lặp lại (nếu con người quên bài học xưa)", "Châm ngôn kinh điển về kinh tế, xã hội và lịch sử.", "Speculative market bubbles remind us how often history repeats itself.", "Những bong bóng đầu cơ nhắc nhở ta lịch sử lặp lại thường xuyên đến mức nào."],
        ["steeped in history", "Expression", "đậm đặc chiều sâu lịch sử, lưu dấu ấn lâu đời", "Cụm C1 cực đẹp khi tả phố cổ, cố đô (Hội An, Huế, Hà Nội, Rome).", "Walking through the ancient citadel, you feel every stone is steeped in history.", "Dạo bước trong hoàng thành cổ, bạn cảm nhận từng phiến đá đều thấm đẫm lịch sử."],
        ["a relic of the past", "Expression", "dấu tích của quá khứ đã lùi xa", "Có thể dùng trang trọng hoặc hài hước cho đồ công nghệ cũ (fax, máy nhắn tin).", "Paper boarding passes are gradually becoming a relic of the past.", "Thẻ lên máy bay bằng giấy đang dần trở thành dấu tích của quá khứ."],
        ["go down in history", "Expression", "đi vào lịch sử, được ghi nhớ mãi về sau", "Dùng cho thành tựu lớn lao hoặc khoảnh khắc đáng nhớ.", "The Apollo 11 landing will forever go down in history as a triumph of human ingenuity.", "Chuyến đổ bộ Apollo 11 sẽ mãi đi vào lịch sử như chiến thắng của trí tuệ nhân loại."],
        ["preserve for posterity", "Expression", "lưu giữ lại cho các thế hệ mai sau", "Cụm cực sang ở mức C1+ về bảo tồn văn hóa & môi trường.", "Oral history archives preserve elders' voices for posterity.", "Kho lưu trữ lịch sử truyền miệng gìn giữ tiếng nói của các bậc cao niên cho hậu thế."]
      ],
      speaking: [
        [1, "Dạo bước trong phố cổ khiến bạn cảm nhận nơi đây thấm đẫm dấu ấn lịch sử.", "Walking through the old quarter, you feel it is steeped in history.", "Strolling around the old town, you can feel it's deeply steeped in history.", ["old quarter", "steeped in history"], "'Steeped in history' là cụm miêu tả điểm đến đẳng cấp C1."],
        [1, "Những công thức gia truyền này được truyền lại từ đời này sang đời khác.", "These family recipes have been passed down from generation to generation.", "Our family recipes were passed down across generations.", ["passed down", "generation to generation"], "Phrasal verb 'pass down' chuẩn xác cho di sản văn hóa."],
        [2, "Nhìn lại quá khứ, việc bảo tồn nhà ga cổ hóa ra là một quyết định đầy tầm nhìn.", "In retrospect, preserving the old train station turned out to be a visionary decision.", "In retrospect, saving the historic station proved truly visionary.", ["In retrospect", "preserving", "visionary"], "'In retrospect' tạo chiều sâu tư duy cho câu nói."],
        [2, "Công nghệ quét 3D và ảnh lưu trữ giúp lưu giữ di sản văn hóa cho thế hệ mai sau.", "3D scanning and archival photos help preserve cultural heritage for posterity.", "Archival records and 3D scans help preserve our heritage for posterity.", ["archival", "cultural heritage", "for posterity"], "Kết hợp mượt mà giữa công nghệ hiện đại và bảo tồn lịch sử."],
        [3, "Những bộ phim tài liệu ghi chép hành trình của các nghệ nhân không chỉ tưởng niệm quá khứ mà còn để lại di sản tinh thần bền lâu.", "Documentaries that chronicle artisans' journeys don't merely commemorate the past—they also leave a lasting legacy.", "By chronicling traditional craftspeople, documentaries both commemorate history and leave a lasting legacy.", ["chronicle", "commemorate", "lasting legacy"], "Cấu trúc 'don't merely A—they also B' cực chuẩn văn phong C1."],
        [3, "Tìm hiểu hiện vật cổ và nguồn cội giúp ta nhận ra những bước ngoặt lịch sử và tránh lặp lại sai lầm cũ.", "Studying ancient artifacts and our ancestry helps us recognize historic turning points and avoid repeating past mistakes.", "Examining historical artifacts and ancestry shows us key turning points so history doesn't repeat itself.", ["artifacts", "ancestry", "turning points"], "Tư duy sâu sắc, rõ ràng về giá trị của việc học lịch sử."]
      ],
      upgrader: [
        ["The historic capital is deeply ", "rich and filled with old history", ".", ["steeped in history", "wet with history", "packed of past", "full by time"], 0, "'Steeped in history' là cụm miêu tả cố đô cực kỳ tinh tế."],
        ["A quiet memorial was built to ", "officially honor and remember", " the city's founders.", ["celebrate lightly", "commemorate", "commentate", "communicate"], 1, "'Commemorate' mang sắc thái tưởng niệm trang trọng hơn 'celebrate'."],
        ["", "Looking back at the past now", ", that setback opened an unexpected door.", ["In respect", "In retrospect", "In prospect", "In suspect"], 1, "'In retrospect' = nhìn lại quá khứ mới thấy."],
        ["The museum digitized rare ", "from historical document collections", " maps from 1890.", ["arrival", "archival", "survival", "revival"], 1, "'Archival maps / footage' = tư liệu lưu trữ lịch sử."],
        ["Dedicated mentors leave a lasting ", "meaningful heritage passed on", " in their communities.", ["legality", "legacy", "legendary", "literacy"], 1, "'Leave a lasting legacy' = để lại di sản bền vững."]
      ],
      collocations: [
        ["steeped", "in history", "thấm đẫm chiều sâu lịch sử", "The lantern-lit harbor town is steeped in history."],
        ["leave a", "lasting legacy", "để lại di sản bền lâu", "Great public parks leave a lasting legacy for cities."],
        ["preserve", "for posterity", "lưu giữ lại cho hậu thế", "Museums digitize fragile manuscripts to preserve them for posterity."],
        ["a major", "turning point", "một bước ngoặt lớn", "The invention of movable type was a major turning point."],
        ["archival", "footage", "thước phim tư liệu gốc", "The film blends modern interviews with restored archival footage."],
        ["in", "retrospect", "nhìn lại mới thấy", "In retrospect, starting small saved us from costly mistakes."]
      ],
      cloze: [
        ["heritage", "Di sản thế giới", "Protecting intangible ", " includes keeping traditional music and crafts alive.", "'Intangible heritage' = di sản văn hóa phi vật thể."],
        ["artifact", "Khảo cổ học", "Carefully brushing away clay revealed a delicately carved jade ", ".", "'Carved artifact' = hiện vật chạm khắc."],
        ["chronicle", "Phim tài liệu", "Oral histories ", " the everyday courage of ordinary families through wartime.", "'Chronicle' = ghi lại dòng chảy lịch sử."],
        ["legacy", "Ý nghĩa đóng góp", "Clean rivers and shaded avenues are the finest ", " a generation can leave.", "'Legacy' = di sản để lại cho đời sau."],
        ["commemorate", "Lễ hội văn hóa", "Citizens gather at the monument each spring to ", " the historic victory.", "'Commemorate' = kỷ niệm, tưởng niệm trang trọng."],
        ["dynasty", "Lịch sử phương Đông", "Temple architecture evolved dramatically from one ", " to the next.", "'Dynasty' = triều đại."],
        ["preservation", "Bảo tồn kiến trúc", "Community grants fund the ", " of century-old timber shophouses.", "'Preservation' = công tác bảo tồn."],
        ["archival", "Nghiên cứu lịch sử", "Historians uncovered ", " letters describing daily trade along the Red River.", "'Archival letters' = thư từ lưu trữ cổ."],
        ["ancestry", "Cội nguồn gia đình", "Hearing elders' stories made me curious to map out my family ", ".", "'Family ancestry' = nguồn cội gia phả."],
        ["retrospect", "Chiêm nghiệm", "What felt like failure at twenty looks like essential training in ", ".", "'In retrospect' = khi nhìn lại về sau."]
      ],
      scramble: [
        [["Walking through", "the ancient citadel,", "you feel every", "stone is steeped", "in history."], "Dạo bước trong hoàng thành cổ, bạn cảm nhận từng phiến đá đều thấm đẫm lịch sử.", "Miêu tả cố đô"],
        [["Folk melodies", "were passed down", "from generation", "to generation", "for centuries."], "Những làn điệu dân ca được truyền từ đời này sang đời khác suốt nhiều thế kỷ.", "Văn hóa truyền thống"],
        [["Every modern", "scientist stands", "on the shoulders", "of giants", "from the past."], "Mọi nhà khoa học hiện đại đều đứng trên vai những người khổng lồ đi trước.", "Tiếp nối tri thức"],
        [["Oral history", "archives preserve", "elders' voices", "and memories", "for posterity."], "Kho lưu trữ lịch sử truyền miệng gìn giữ tiếng nói các bậc cao niên cho hậu thế.", "Bảo tồn ký ức"],
        [["In retrospect,", "preserving the", "historic station", "proved a truly", "visionary choice."], "Nhìn lại quá khứ, giữ lại nhà ga cổ hóa ra là lựa chọn đầy tầm nhìn.", "Kiến trúc di sản"]
      ],
      spot: [
        ["Phân biệt Historic / Historical", ["Tourists", "love", "visiting", "historical", "landmarks", "like", "the", "Temple", "of", "Literature."], 3, ["historic", "history", "historically", "historian"], "Tourists love visiting historic landmarks like the Temple of Literature.", "'Historic' = mang ý nghĩa lịch sử quan trọng/nổi tiếng (historic landmark/moment); 'historical' = liên quan đến ngành/tư liệu lịch sử (historical novel/research)."],
        ["Giới từ với Date back", ["These", "ceramic", "kilns", "date", "back", "from", "the", "fourteenth", "century."], 5, ["to", "at", "in", "since"], "These ceramic kilns date back to the fourteenth century.", "Cụm cố định là 'date back TO + mốc thời gian' (có niên đại từ)."],
        ["Thì Quá khứ đơn với mốc cụ thể", ["Archaeologists", "have", "discovered", "the", "bronze", "drum", "in", "1998."], 1, ["(bỏ 'have') discovered", "had discover", "were discovering", "discover"], "Archaeologists discovered the bronze drum in 1998.", "Khi có mốc thời gian cụ thể đã kết thúc trong quá khứ ('in 1998'), BẮT BUỘC dùng Quá khứ đơn ('discovered'), không dùng Hiện tại hoàn thành."],
        ["Cụm từ thừa Pass down", ["Traditional", "weaving", "techniques", "were", "passed", "down", "below", "to", "younger", "artisans."], 6, ["(bỏ 'below') to", "under to", "beneath to", "back below"], "Traditional weaving techniques were passed down to younger artisans.", "Cụm chuẩn là 'pass something down to someone' (không thêm 'below')."],
        ["Nhầm lẫn Remember / Remind", ["That", "old", "photograph", "remembers", "me", "of", "my", "grandparents'", "village."], 3, ["reminds", "memories", "recalls", "reminded of"], "That old photograph reminds me of my grandparents' village.", "'Remind somebody OF something' = gợi ai nhớ về điều gì (chủ ngữ là vật gợi nhớ); 'remember' là tự mình nhớ."]
      ]
    },
    {
      day: 29,
      themeVi: "Tương lai công việc & Kỹ năng thích nghi",
      themeEn: "Future of Work & Adaptability",
      quote: ["It is not the strongest of the species that survives, nor the most intelligent; it is the one most adaptable to change.", "Leon C. Megginson", "Không phải loài mạnh nhất hay thông minh nhất tồn tại, mà là loài thích nghi tốt nhất với thay đổi."],
      vocab: [
        ["adaptability", "/əˌdæp.təˈbɪl.ə.ti/", "noun", "C1", "khả năng thích nghi linh hoạt với bối cảnh mới", "Kỹ năng số 1 trong thế kỷ 21.", "In fast-moving industries, adaptability matters even more than memorizing static tools.", "Trong các ngành biến đổi nhanh, khả năng thích nghi quan trọng hơn cả việc thuộc lòng công cụ cũ."],
        ["asynchronous", "/ˌeɪˈsɪŋ.krə.nəs/", "adj", "C1", "bất đồng bộ (làm việc & giao tiếp không cần họp trực tuyến cùng một thời điểm)", "Từ khóa chuẩn mực của văn hóa làm việc từ xa hiện đại.", "Clear written updates enable smooth asynchronous collaboration across global time zones.", "Báo cáo viết rõ ràng giúp cộng tác bất đồng bộ mượt mà qua nhiều múi giờ toàn cầu."],
        ["reskill", "/ˌriːˈskɪl/", "verb", "C1", "đào tạo lại kỹ năng mới để chuyển đổi nghề nghiệp", "Đi đôi với 'upskill' (nâng cao kỹ năng trong nghề hiện tại).", "Forward-thinking employers fund bootcamps to help workers reskill for emerging roles.", "Doanh nghiệp có tầm nhìn tài trợ khóa học giúp nhân viên học kỹ năng mới cho vai trò mới."],
        ["freelance", "/ˈfriː.lɑːns/", "adj / verb", "B2", "làm việc tự do độc lập cho nhiều khách hàng", "Collocation: 'freelance consultant / gig economy'.", "More experienced specialists are choosing freelance consulting for schedule freedom.", "Ngày càng nhiều chuyên gia giàu kinh nghiệm chọn tư vấn tự do để làm chủ thời gian."],
        ["versatile", "/ˈvɜː.sə.taɪl/", "adj", "C1", "đa năng, linh hoạt đảm nhận tốt nhiều vai trò/tình huống", "Từ khen cực đắt giá trong CV và phỏng vấn.", "A versatile communicator translates complex engineering ideas clearly for non-technical clients.", "Người giao tiếp đa năng chuyển hóa ý tưởng kỹ thuật phức tạp thành ngôn ngữ dễ hiểu cho khách hàng."],
        ["hybrid", "/ˈhaɪ.brɪd/", "adj / noun", "B2", "mô hình lai kết hợp (vừa làm văn phòng vừa làm từ xa)", "Cụm cực phổ biến sau kỷ nguyên số: 'hybrid work model'.", "A balanced hybrid schedule pairs deep focus at home with creative brainstorming in person.", "Lịch làm kết hợp hài hòa giữa tập trung sâu tại nhà và thảo luận sáng tạo trực tiếp."],
        ["interdisciplinary", "/ˌɪn.təˌdɪs.əˈplɪn.ər.i/", "adj", "C1", "liên ngành (kết hợp kiến thức nhiều lĩnh vực khác nhau)", "Lợi thế cạnh tranh lớn nhất trong kỷ nguyên AI.", "The most exciting breakthroughs happen in interdisciplinary teams blending design, ethics, and code.", "Những đột phá thú vị nhất đến từ các nhóm liên ngành kết hợp thiết kế, đạo đức và lập trình."],
        ["lifelong", "/ˈlaɪf.lɒŋ/", "adj", "B2", "suốt đời, bền bỉ xuyên suốt cuộc đời", "Collocation kinh điển: 'lifelong learning / lifelong curiosity'.", "Treat graduation as the starting line of lifelong learning, not the finish line.", "Hãy coi lễ tốt nghiệp là vạch xuất phát của hành trình học tập suốt đời, chứ không phải đích đến."],
        ["collaborative", "/kəˈlæb.ə.rə.tɪv/", "adj", "B2", "mang tính cộng tác cao, phối hợp cởi mở", "Collocation: 'a collaborative culture / collaborative tools'.", "Shared cloud documents foster a genuinely collaborative editing process.", "Tài liệu đám mây dùng chung thúc đẩy quy trình biên tập cộng tác thực sự."],
        ["remote-first", "/rɪˌməʊtˈfɜːst/", "adj", "C1", "ưu tiên vận hành từ xa làm mặc định (văn phòng chỉ là tùy chọn)", "Thuật ngữ công nghệ nhân sự hiện đại.", "Remote-first companies hire top talent regardless of postcode.", "Các công ty ưu tiên làm từ xa tuyển dụng nhân tài hàng đầu bất kể vị trí địa lý."]
      ],
      expressions: [
        ["future-proof your career", "Expression", "chuẩn bị vững chắc để sự nghiệp không bị lỗi thời trước tương lai", "Cụm C1 cực kỳ ấn tượng về định hướng nghề nghiệp.", "Combining human empathy with AI fluency is the smartest way to future-proof your career.", "Kết hợp sự thấu cảm con người với khả năng dùng AI là cách thông minh nhất bảo vệ sự nghiệp tương lai."],
        ["wear many hats", "Idiom", "đảm nhiệm nhiều vai trò khác nhau cùng lúc", "Rất phổ biến ở startup và người làm việc đa năng.", "Working at a ten-person startup taught me how to wear many hats comfortably.", "Làm việc ở startup mười người dạy tôi cách linh hoạt đảm nhiệm nhiều vai trò."],
        ["gig economy", "Expression", "nền kinh tế việc làm tự do ngắn hạn theo dự án", "Thuật ngữ kinh tế lao động B2–C1 thiết yếu.", "The gig economy offers flexibility, though freelancers must plan their own safety nets.", "Kinh tế việc làm tự do mang lại sự linh hoạt, nhưng người làm tự do phải tự lập quỹ dự phòng."],
        ["digital nomad", "Expression", "du mục kỹ thuật số (vừa làm việc từ xa vừa sống ở nhiều thành phố/quốc gia)", "Khái niệm lối sống làm việc cực kỳ phổ biến hiện nay.", "Co-working cafés in Da Nang and Lisbon attract a thriving community of digital nomads.", "Các quán cà phê làm việc ở Đà Nẵng và Lisbon thu hút cộng đồng du mục số sôi động."],
        ["stay relevant", "Expression", "giữ mình luôn phù hợp, không bị tụt hậu với thị trường", "Cụm thực tế và súc tích cho phát triển nghề nghiệp.", "Spending fifteen minutes daily learning keeps professionals sharp and helps them stay relevant.", "Dành mười lăm phút mỗi ngày học hỏi giúp người đi làm luôn nhạy bén và không tụt hậu."],
        ["upskill and reskill", "Expression", "nâng cấp kỹ năng hiện có và học kỹ năng mới", "Cặp động từ vàng trong các báo cáo tương lai việc làm (WEF).", "Organizations that invest to upskill and reskill staff outperform rivals during tech shifts.", "Tổ chức đầu tư nâng cấp và đào tạo lại kỹ năng nhân sự luôn vượt trội khi công nghệ chuyển dịch."],
        ["deep work", "Expression", "làm việc tập trung sâu không bị phân tâm", "Khái niệm nổi tiếng của Cal Newport — cực hữu ích khi nói về năng suất.", "Blocking two morning hours for deep work doubles the quality of complex problem-solving.", "Dành riêng hai giờ sáng tập trung sâu nhân đôi chất lượng giải quyết vấn đề phức tạp."],
        ["blur the boundaries", "Expression", "làm mờ ranh giới (giữa công việc và đời sống riêng)", "Cụm C1 hay khi phân tích nhược điểm của làm việc từ xa.", "Checking Slack from the couch can blur the boundaries between office hours and rest.", "Kiểm tra tin nhắn công việc trên ghế sofa dễ làm mờ ranh giới giữa làm việc và nghỉ ngơi."],
        ["adapt or get left behind", "Expression", "thích nghi hoặc chấp nhận bị bỏ lại phía sau", "Câu nhấn mạnh mạnh mẽ về tốc độ thay đổi nghề nghiệp.", "In a rapidly shifting economy, the reality is simple: adapt or get left behind.", "Trong nền kinh tế biến động nhanh, thực tế rất rõ ràng: thích nghi hoặc bị bỏ lại."],
        ["portfolio career", "Expression", "sự nghiệp đa nhánh (kết hợp nhiều nguồn việc/dự án thay vì 1 chức danh duy nhất)", "Xu hướng nghề nghiệp C1 rất mới mẻ và thông minh.", "Many mid-career specialists now build a portfolio career blending teaching, writing, and advising.", "Nhiều chuyên gia hiện xây dựng sự nghiệp đa nhánh kết hợp giảng dạy, viết lách và cố vấn."]
      ],
      speaking: [
        [1, "Tôi muốn học thêm kỹ năng mới để không bị tụt hậu trước tương lai.", "I want to learn new skills to stay relevant and future-proof my career.", "I'm building new skills so I can stay relevant and future-proof my career.", ["stay relevant", "future-proof my career"], "Cụm 'future-proof your career' cực kỳ hiện đại và ấn tượng."],
        [1, "Làm việc tại nhà đôi khi dễ làm mờ ranh giới giữa công việc và nghỉ ngơi.", "Working from home can sometimes blur the boundaries between work and rest.", "Remote work easily blurs the boundaries between work and personal time.", ["blur the boundaries", "work and rest"], "Cụm phân tích C1 rất mượt mà."],
        [2, "Một lịch làm việc kết hợp hài hòa giữa làm việc tập trung sâu tại nhà và cộng tác trực tiếp.", "A hybrid schedule balances deep work at home with in-person collaboration.", "Hybrid work combines deep focus at home and face-to-face collaboration.", ["hybrid", "deep work", "collaboration"], "Tổng kết ưu điểm của mô hình làm việc hiện đại cực gọn."],
        [2, "Giao tiếp bất đồng bộ rõ ràng giúp các nhóm làm từ xa phối hợp hiệu quả qua nhiều múi giờ.", "Clear asynchronous communication helps remote-first teams collaborate smoothly across time zones.", "Strong asynchronous updates let remote teams work effectively across time zones.", ["asynchronous", "remote-first", "time zones"], "Dùng chuẩn thuật ngữ công sở toàn cầu."],
        [3, "Khi công nghệ thay đổi nhanh chóng, các đội nhóm liên ngành và những cá nhân đa năng biết học suốt đời sẽ luôn có lợi thế lớn.", "As technology evolves rapidly, interdisciplinary teams and versatile lifelong learners will always hold a major advantage.", "In fast-changing industries, versatile lifelong learners working in interdisciplinary teams stay ahead.", ["interdisciplinary", "versatile", "lifelong learners"], "Kết hợp mượt 3 tính từ C1 đắt giá."],
        [3, "Dù nền kinh tế việc làm tự do mang lại quyền chủ động, người lao động vẫn cần khả năng thích nghi và liên tục đào tạo lại kỹ năng để trụ vững.", "Although the gig economy offers schedule freedom, workers still need strong adaptability and continuous reskilling to thrive.", "While the gig economy gives flexibility, professionals must rely on adaptability and ongoing reskilling to succeed.", ["gig economy", "adaptability", "reskilling"], "Câu lập luận sắc bén chuẩn IELTS/Phỏng vấn C1."]
      ],
      upgrader: [
        ["In a shifting economy, ", "flexibility to adjust to new situations", " is your strongest asset.", ["stability", "adaptability", "availability", "probability"], 1, "'Adaptability' = năng lực thích nghi linh hoạt."],
        ["A ", "capable of many different useful skills", " designer can handle both research and prototyping.", ["fragile", "versatile", "volatile", "hostile"], 1, "'Versatile' = đa năng, linh hoạt giỏi nhiều mặt."],
        ["Written handbooks support smooth ", "not requiring everyone online at once", " teamwork.", ["simultaneous", "asynchronous", "spontaneous", "anonymous"], 1, "'Asynchronous teamwork' = làm việc bất đồng bộ (ngược với 'synchronous')."],
        ["Breakthroughs often emerge from ", "combining multiple fields of study", " collaboration.", ["interdisciplinary", "extraordinary", "elementary", "complimentary"], 0, "'Interdisciplinary' = liên ngành."],
        ["Companies invest in workshops to ", "retrain for brand-new roles", " experienced staff.", ["reskill", "recall", "refill", "retell"], 0, "'Reskill' = đào tạo kỹ năng mới để chuyển đổi vai trò."]
      ],
      collocations: [
        ["future-proof", "your career", "chuẩn bị sự nghiệp vững vàng trước tương lai", "Communication and curiosity help future-proof your career."],
        ["wear", "many hats", "đảm nhiệm linh hoạt nhiều vai trò", "Early startup hires usually have to wear many hats."],
        ["blur", "the boundaries", "làm mờ ranh giới giữa hai việc", "Late-night emails blur the boundaries between work and family."],
        ["asynchronous", "collaboration", "cộng tác bất đồng bộ qua múi giờ", "Short screen recordings elevate asynchronous collaboration."],
        ["gig", "economy", "nền kinh tế việc làm tự do theo dự án", "Clear contracts protect freelancers in the gig economy."],
        ["deep", "work", "tập trung sâu không gián đoạn", "Turn off notifications for ninety minutes of daily deep work."]
      ],
      cloze: [
        ["adaptability", "Kỹ năng thế kỷ 21", "Recruiters increasingly screen for curiosity and ", " alongside technical degrees.", "'Adaptability' = khả năng thích nghi."],
        ["asynchronous", "Làm việc từ xa", "Replacing status meetings with ", " written check-ins freed up five hours a week.", "'Asynchronous check-ins' = cập nhật tiến độ bất đồng bộ."],
        ["reskill", "Chuyển dịch lao động", "Public grants help factory technicians ", " for renewable-energy maintenance.", "'Reskill for' = học kỹ năng mới để chuyển sang lĩnh vực mới."],
        ["freelance", "Nghề tự do", "She built a steady ", " translation practice working with international publishers.", "'Freelance practice' = công việc làm tự do độc lập."],
        ["versatile", "Ưu thế ứng viên", "Being ", " lets you bridge gaps between product designers and engineers.", "'Versatile' = đa năng, linh hoạt."],
        ["hybrid", "Văn hóa công sở", "Our ", " policy asks teams to meet in person on Tuesdays and Thursdays.", "'Hybrid policy' = chính sách làm việc kết hợp."],
        ["interdisciplinary", "Đổi mới sáng tạo", "Tackling climate cities demands ", " thinking across policy, design, and engineering.", "'Interdisciplinary thinking' = tư duy liên ngành."],
        ["lifelong", "Tự phát triển", "Fluent speakers view English mastery as a joyful ", " journey.", "'Lifelong journey' = hành trình trọn đời."],
        ["collaborative", "Môi trường làm việc", "A ", " culture celebrates shared breakthroughs over individual ego.", "'Collaborative culture' = văn hóa cộng tác."],
        ["remote-first", "Tuyển dụng toàn cầu", "Operating as a ", " studio lets teammates live closer to their families.", "'Remote-first studio' = tổ chức lấy làm việc từ xa làm chuẩn."]
      ],
      scramble: [
        [["Combining human", "empathy with", "AI fluency helps", "future-proof", "your career."], "Kết hợp sự thấu cảm con người với sử dụng AI giúp bảo vệ sự nghiệp tương lai.", "Định hướng nghề nghiệp"],
        [["Blocking two", "quiet morning hours", "for deep work", "doubles your", "problem-solving quality."], "Dành riêng hai giờ sáng yên tĩnh cho tập trung sâu nhân đôi chất lượng xử lý việc khó.", "Năng suất làm việc"],
        [["Checking work", "messages at midnight", "can easily blur", "the boundaries", "with rest."], "Xem tin nhắn công việc lúc nửa đêm dễ làm mờ ranh giới với thời gian nghỉ.", "Cân bằng làm việc từ xa"],
        [["Working at", "a small startup", "taught me how", "to wear", "many hats."], "Làm ở một startup nhỏ dạy tôi cách linh hoạt đảm nhận nhiều vai trò.", "Kinh nghiệm nghề nghiệp"],
        [["Treat graduation", "as the starting", "line of lifelong", "learning, not", "the finish line."], "Hãy coi lễ tốt nghiệp là vạch xuất phát của học tập suốt đời, không phải đích đến.", "Tinh thần tự học"]
      ],
      spot: [
        ["Cấu trúc Regardless of", ["Remote-first", "firms", "hire", "talented", "engineers", "regardless", "where", "they", "live."], 5, ["regardless of", "regarding of", "regardless to", "despite of"], "Remote-first firms hire talented engineers regardless of where they live.", "'Regardless' luôn đi kèm giới từ 'OF' ('regardless of + N / mệnh đề wh-')."],
        ["Phân biệt Job / Work", ["Finding", "a", "fulfilling", "remote", "work", "took", "her", "three", "months."], 4, ["job", "works", "employment of", "working"], "Finding a fulfilling remote job took her three months.", "'Work' là danh từ không đếm được nên KHÔNG đi với mạo từ 'a'; hãy dùng 'a fulfilling remote job' (hoặc bỏ 'a': 'finding fulfilling remote work')."],
        ["Giới từ với Focus", ["Deep", "work", "requires", "focusing", "to", "one", "demanding", "task", "at", "a", "time."], 4, ["on", "at", "with", "into"], "Deep work requires focusing on one demanding task at a time.", "Động từ 'focus' luôn đi với giới từ 'ON'."],
        ["Cấu trúc Enable", ["Async", "docs", "enable", "global", "teams", "working", "calmly", "across", "time", "zones."], 5, ["to work", "work", "worked", "for working"], "Async docs enable global teams to work calmly across time zones.", "Cấu trúc chuẩn là 'enable somebody TO DO something'."],
        ["So sánh với Prefer", ["Many", "engineers", "prefer", "hybrid", "schedules", "over", "strict", "five-day", "office", "weeks."], 5, ["to", "than", "from", "against"], "Many engineers prefer hybrid schedules to strict five-day office weeks.", "Trong tiếng Anh chuẩn B2–C1 (đặc biệt thi học thuật), dùng 'prefer A TO B' thay vì 'prefer A over/than B'."]
      ]
    },
    {
      day: 30,
      themeVi: "Triết lý sống, Mục đích & Sự viên mãn",
      themeEn: "Purpose, Philosophy & Fulfillment",
      quote: ["Happiness is not something ready made. It comes from your own actions.", "Dalai Lama", "Hạnh phúc không phải thứ có sẵn để chờ đợi; nó nảy sinh từ chính những hành động của bạn."],
      vocab: [
        ["fulfillment", "/fʊlˈfɪl.mənt/", "noun", "C1", "sự viên mãn, cảm giác trọn vẹn ý nghĩa sâu sắc", "Sâu sắc hơn 'happiness' nhất thời (Anh-Anh: 'fulfilment').", "Lasting fulfillment grows when your daily actions align with your core values.", "Sự viên mãn bền lâu nảy nở khi hành động hằng ngày hài hòa với giá trị cốt lõi của bạn."],
        ["gratitude", "/ˈɡræt.ɪ.tjuːd/", "noun", "B2", "lòng biết ơn chân thành", "Collocation: 'practice gratitude / express profound gratitude'.", "Writing down three small moments of gratitude each night quietly reshapes your outlook.", "Viết ra ba khoảnh khắc biết ơn nhỏ mỗi tối âm thầm thay đổi cách nhìn cuộc sống của bạn."],
        ["serendipity", "/ˌser.ənˈdɪp.ə.ti/", "noun", "C1", "sự tình cờ kỳ diệu mang lại điều tốt đẹp bất ngờ", "Một trong những từ đẹp nhất trong tiếng Anh!", "Meeting my future co-founder during a delayed train ride felt like pure serendipity.", "Gặp người đồng sáng lập tương lai trên chuyến tàu bị trễ thực sự là một cơ duyên kỳ diệu."],
        ["introspection", "/ˌɪn.trəˈspek.ʃən/", "noun", "C1", "sự tự chiêm nghiệm, soi chiếu lại nội tâm", "Từ C1 sâu sắc cho thói quen viết nhật ký và suy ngẫm.", "Quiet morning walks create space for honest introspection before the noise begins.", "Những buổi đi bộ sáng yên tĩnh tạo khoảng lặng cho sự chiêm nghiệm chân thật."],
        ["stoic", "/ˈstəʊ.ɪk/", "adj / noun", "C1", "điềm nhiên vững vàng theo tinh thần Khắc kỷ (tập trung vào điều mình kiểm soát được)", "Rất phổ biến trong triết học thực hành hiện đại.", "A stoic mindset focuses energy on your own choices rather than worrying over the weather.", "Tư duy Khắc kỷ tập trung năng lượng vào lựa chọn của chính mình thay vì lo âu chuyện ngoài tầm kiểm soát."],
        ["ephemeral", "/ɪˈfem.ər.əl/", "adj", "C1", "phù du, thoáng qua chóng tàn", "Từ C1 cực giàu chất thơ (trái nghĩa: 'enduring / timeless').", "Social media applause is ephemeral, whereas genuine friendships endure for decades.", "Lời tán dương trên mạng xã hội chỉ thoáng qua, trong khi tình bạn chân thành bền vững hàng thập kỷ."],
        ["clarity", "/ˈklær.ə.ti/", "noun", "B2", "sự sáng suốt, minh bạch trong suy nghĩ và mục tiêu", "Collocation: 'mental clarity / gain clarity on'.", "Saying no to ten good distractions brings remarkable clarity to your one true goal.", "Từ chối mười điều gây xao nhãng mang lại sự sáng suốt rõ rệt cho mục tiêu cốt lõi duy nhất."],
        ["authenticity", "/ˌɔː.θenˈtɪs.ə.ti/", "noun", "C1", "sự chân thật, sống đúng với bản chất thật của mình", "Danh từ của 'authentic' — rất đẹp trong chủ đề trưởng thành.", "People connect far more deeply with imperfect authenticity than polished perfection.", "Con người kết nối sâu sắc hơn nhiều với sự chân thật không hoàn hảo hơn là vẻ hoàn mỹ giả tạo."],
        ["contentment", "/kənˈtent.mənt/", "noun", "C1", "sự bình an hài lòng, biết đủ trong tâm hồn", "Khác với 'complacency' (tự mãn): 'contentment' là bình an trân trọng hiện tại.", "True contentment isn't having everything—it's cherishing what already fills your life.", "Sự bình an thật sự không phải sở hữu tất cả—mà là trân trọng những gì đã hiện hữu."],
        ["aspiration", "/ˌæs.pɪˈreɪ.ʃən/", "noun", "C1", "khát vọng cao đẹp, ước mơ vươn tới", "Trang trọng và giàu tầm vóc hơn 'wish / hope'.", "Daily small steps bridge the gap between quiet aspiration and lived reality.", "Những bước nhỏ mỗi ngày nối liền khoảng cách giữa khát vọng thầm lặng và hiện thực."]
      ],
      expressions: [
        ["live in the moment", "Expression", "sống trọn vẹn với khoảnh khắc hiện tại", "Triết lý chánh niệm quen thuộc và ấm áp.", "Putting the camera down for five minutes helps you truly live in the moment.", "Hạ máy ảnh xuống năm phút giúp bạn thực sự sống trọn khoảnh khắc hiện tại."],
        ["silver lining", "Idiom", "tia sáng tích cực ẩn sau chuyện không may ('trong cái rủi có cái may')", "Thành ngữ tuyệt đẹp về thái độ lạc quan trưởng thành.", "Missing that flight had a silver lining—I met an old college friend at the gate.", "Lỡ chuyến bay hóa ra lại có điều may—tôi gặp lại người bạn đại học cũ ở cổng chờ."],
        ["count your blessings", "Idiom", "biết trân trọng những điều tốt đẹp mình đang có", "Cách nhắc nhở lòng biết ơn đầy dịu dàng.", "Whenever comparison creeps in, pause and count your blessings.", "Mỗi khi tâm lý so sánh len lỏi, hãy dừng lại và điểm lại những điều đáng quý mình đang có."],
        ["the bigger picture", "Expression", "bức tranh toàn cảnh (tầm nhìn rộng lớn vượt qua tiểu tiết)", "Cụm C1 cực hay cho cả công việc lẫn triết lý sống.", "Stepping back helps you see the bigger picture instead of stressing over minor glitches.", "Lùi lại một bước giúp bạn thấy bức tranh toàn cảnh thay vì căng thẳng vì lỗi vặt."],
        ["find your calling", "Expression", "tìm thấy sứ mệnh, công việc khiến bạn thực sự cháy hết mình", "Trang trọng, giàu cảm hứng hơn 'find a dream job'.", "She didn't find her calling in her twenties—she discovered it by staying curious.", "Cô ấy không tìm thấy sứ mệnh đời mình ở tuổi đôi mươi—cô khám phá ra nó nhờ luôn tò mò học hỏi."],
        ["peace of mind", "Expression", "sự bình an thanh thản trong tâm trí", "Cụm cốt lõi khi nói về hạnh phúc bền vững.", "Honesty, good sleep, and zero debt buy a kind of peace of mind luxury never can.", "Sự trung thực, giấc ngủ ngon và không nợ nần mang lại sự bình an mà hàng xa xỉ chẳng bao giờ mua nổi."],
        ["embrace uncertainty", "Expression", "đón nhận sự bất định với tâm thế cởi mở", "Cụm C1 đầy bản lĩnh về trưởng thành.", "Growth begins the moment you learn to embrace uncertainty instead of fearing it.", "Sự trưởng thành bắt đầu khi bạn học cách đón nhận điều chưa biết thay vì sợ hãi nó."],
        ["stay true to yourself", "Expression", "luôn sống đúng với giá trị và bản chất thật của mình", "Cách diễn đạt ấm áp, mạnh mẽ về bản sắc cá nhân.", "Success feels hollow unless you stay true to yourself along the journey.", "Thành công sẽ trở nên trống rỗng nếu bạn không giữ trọn con người thật của mình trên hành trình đó."],
        ["what matters most", "Expression", "điều thực sự quan trọng nhất trong đời", "Đơn giản mà cực sâu sắc khi tổng kết quan điểm.", "Quiet evenings remind us that health, time, and loved ones are what matter most.", "Những buổi tối yên bình nhắc ta rằng sức khỏe, thời gian và người thân mới là điều quan trọng nhất."],
        ["a journey of a thousand miles", "Idiom", "hành trình vạn dặm (bắt đầu từ một bước chân)", "Châm ngôn Lão Tử cực đẹp để khép lại trọn bộ 30 ngày tự học tiếng Anh!", "Every 15-minute session proves that a journey of a thousand miles begins with a single step.", "Mỗi buổi học 15 phút chứng minh rằng hành trình vạn dặm luôn bắt đầu từ một bước chân."]
      ],
      speaking: [
        [1, "Hãy lùi lại một bước để nhìn bức tranh toàn cảnh rộng lớn hơn.", "Step back for a moment to see the bigger picture.", "Take a step back and look at the bigger picture.", ["Step back", "bigger picture"], "Cụm gọn gàng giúp giữ bình tĩnh trước mọi vấn đề."],
        [1, "Mỗi khi thấy lo âu, hãy dừng lại và trân trọng những điều tốt đẹp mình đang có.", "Whenever anxiety creeps in, pause and count your blessings.", "When you feel anxious, stop and count your blessings.", ["pause", "count your blessings"], "Idiom dịu dàng thể hiện lòng biết ơn."],
        [2, "Lời khen trên mạng xã hội chỉ thoáng qua, còn sự bình an nội tâm và tình bạn mới bền lâu.", "Online applause is ephemeral, whereas peace of mind and true friendship endure.", "Social media praise is ephemeral, while peace of mind and real friendships last.", ["ephemeral", "peace of mind", "endure"], "Dùng liên từ đối lập 'whereas' kèm tính từ C1 'ephemeral' cực mượt."],
        [2, "Viết nhật ký chiêm nghiệm mỗi sáng mang lại sự sáng suốt và lòng biết ơn sâu sắc.", "Morning introspection and journaling bring remarkable clarity and deep gratitude.", "Practicing morning introspection brings mental clarity and gratitude.", ["introspection", "clarity", "gratitude"], "Bộ 3 danh từ triết lý sống thanh lịch."],
        [3, "Sự viên mãn thật sự đến khi ta sống đúng với bản chất chân thật, đón nhận sự bất định và hài lòng với hiện tại mà vẫn nuôi dưỡng khát vọng.", "True fulfillment comes when we stay true to our authenticity, embrace uncertainty, and balance contentment with quiet aspiration.", "Lasting fulfillment grows from authenticity, embracing uncertainty, and pairing contentment with aspiration.", ["fulfillment", "authenticity", "embrace uncertainty", "contentment"], "Câu tổng kết trình độ C1+ tuyệt đẹp cho hành trình 30 ngày!"],
        [3, "Tư duy Khắc kỷ dạy ta tập trung vào điều mình kiểm soát được và nhìn thấy tia sáng tích cực ngay cả trong những cơ duyên bất ngờ.", "A stoic mindset teaches us to focus on what we can control and spot the silver lining even in unexpected moments of serendipity.", "Stoic wisdom reminds us to focus on our choices and find the silver lining in life's unexpected serendipity.", ["stoic", "control", "silver lining", "serendipity"], "Kết hợp mượt mà 2 từ vựng C1 cực đẹp: stoic & serendipity."]
      ],
      upgrader: [
        ["Viral fame is ", "lasting only a very short time", ", while character lasts a lifetime.", ["eternal", "ephemeral", "external", "essential"], 1, "'Ephemeral' = thoáng qua, ngắn ngủi (trái nghĩa 'eternal')."],
        ["Quiet journaling invites honest ", "looking inward at your own thoughts", ".", ["inspection", "introspection", "interruption", "instruction"], 1, "'Introspection' = sự tự soi chiếu chiêm nghiệm nội tâm."],
        ["Running into her mentor at a tiny café felt like pure ", "happy unexpected good fortune", ".", ["certainty", "serendipity", "severity", "simplicity"], 1, "'Serendipity' = sự tình cờ mang lại may mắn kỳ diệu."],
        ["True ", "deep peaceful satisfaction", " comes from appreciating what you already have.", ["containment", "contentment", "commitment", "commentary"], 1, "'Contentment' = sự bình an biết đủ trong tâm hồn."],
        ["Consistent daily action turns quiet ", "deep noble hopes for the future", " into reality.", ["expiration", "aspiration", "perspiration", "respiration"], 1, "'Aspiration' = khát vọng cao đẹp."]
      ],
      collocations: [
        ["lasting", "fulfillment", "sự viên mãn bền lâu", "Meaningful contribution creates lasting fulfillment."],
        ["count", "your blessings", "trân trọng những điều tốt đẹp đang có", "A gratitude journal teaches you to count your blessings."],
        ["see the", "bigger picture", "nhìn thấy bức tranh toàn cảnh", "Zoom out to see the bigger picture before reacting."],
        ["silver", "lining", "tia sáng may mắn trong khó khăn", "Every unexpected detour hides a quiet silver lining."],
        ["peace", "of mind", "sự bình an trong tâm trí", "Living simply gives you priceless peace of mind."],
        ["embrace", "uncertainty", "cởi mở đón nhận sự bất định", "Confidence grows when you learn to embrace uncertainty."]
      ],
      cloze: [
        ["fulfillment", "Ý nghĩa cuộc sống", "Helping others grow brings a deeper sense of ", " than chasing applause.", "'Sense of fulfillment' = cảm giác viên mãn ý nghĩa."],
        ["gratitude", "Thói quen tinh thần", "Expressing sincere ", " strengthens relationships in less than ten seconds.", "'Express gratitude' = bày tỏ lòng biết ơn."],
        ["serendipity", "Những cơ duyên đẹp", "Wandering into an unknown bookshop led to a moment of pure ", ".", "'Pure serendipity' = cơ duyên bất ngờ tuyệt đẹp."],
        ["introspection", "Tự hiểu bản thân", "Annual year-end ", " helps you notice how far you've quietly grown.", "'Introspection' = tự suy ngẫm chiêm nghiệm."],
        ["stoic", "Triết học thực hành", "Keeping a ", " calm during travel delays saves a lot of wasted energy.", "'Stoic calm' = sự điềm tĩnh vững vàng."],
        ["ephemeral", "Chiêm nghiệm thời gian", "Cherry blossoms are cherished precisely because their bloom is so ", ".", "'Ephemeral bloom' = vẻ đẹp nở rộ thoáng qua."],
        ["clarity", "Ra quyết định", "Talking your thoughts aloud often brings surprising mental ", ".", "'Mental clarity' = sự sáng suốt trong tâm trí."],
        ["authenticity", "Sống thật", "Audiences immediately recognize and respect quiet ", ".", "'Authenticity' = sự chân thật."],
        ["contentment", "Hạnh phúc bền vững", "Warm tea, a good book, and quiet rain are my definition of ", ".", "'Contentment' = sự hài lòng bình an."],
        ["aspiration", "Mục tiêu dài hạn", "Reaching fluent C1 English is a wonderful personal ", "—and you're building it daily.", "'Personal aspiration' = khát vọng cá nhân."]
      ],
      scramble: [
        [["Lasting fulfillment", "grows when", "your daily actions", "align with", "your core values."], "Sự viên mãn bền lâu nảy nở khi hành động hằng ngày hài hòa với giá trị cốt lõi.", "Triết lý sống"],
        [["Every 15-minute", "study session", "proves a journey", "of a thousand miles", "starts with one step."], "Mỗi buổi học 15 phút chứng minh hành trình vạn dặm bắt đầu từ một bước chân.", "Kỷ niệm 30 ngày tự học"],
        [["Whenever comparison", "creeps in,", "take a pause", "and count", "your blessings."], "Mỗi khi tâm lý so sánh len lỏi, hãy dừng lại và trân trọng những điều tốt đẹp mình có.", "Lòng biết ơn"],
        [["Growth begins", "the moment", "you learn to", "embrace uncertainty", "with curiosity."], "Sự trưởng thành bắt đầu khi bạn học cách đón nhận điều bất định với sự tò mò.", "Tư duy mở"],
        [["People connect", "far more deeply", "with honest", "authenticity than", "polished perfection."], "Con người kết nối sâu sắc hơn nhiều với sự chân thật hơn là vẻ hoàn mỹ giả tạo.", "Sống chân thật"]
      ],
      spot: [
        ["Cấu trúc Align with", ["Fulfillment", "grows", "when", "your", "daily", "choices", "align", "to", "your", "values."], 7, ["with", "at", "for", "on"], "Fulfillment grows when your daily choices align with your values.", "Động từ 'align' đi với giới từ 'WITH' ('align with something')."],
        ["Phân biệt Continual / Continuous", ["Thirty", "days", "of", "consistent", "practice", "have", "gave", "me", "real", "confidence."], 6, ["given", "giving", "give", "gived"], "Thirty days of consistent practice have given me real confidence.", "Trong thì Hiện tại hoàn thành ('have + V3'), quá khứ phân từ của 'give' là 'given', không phải 'gave'."],
        ["Cấu trúc Rather than", ["Focus", "on", "progress", "rather", "than", "chase", "impossible", "perfection."], 5, ["chasing", "chased", "to chasing", "chases"], "Focus on progress rather than chasing impossible perfection.", "Khi nối hành động song song hoặc sau 'rather than', dùng 'chasing' (hoặc đồng nhất cấu trúc với mệnh lệnh)."],
        ["Mệnh đề danh ngữ số ít", ["Health,", "peace", "of", "mind,", "and", "meaningful", "bonds", "is", "what", "matter", "most."], 7, ["are", "was", "has been", "be"], "Health, peace of mind, and meaningful bonds are what matter most.", "Chủ ngữ gồm 3 yếu tố nối bằng 'and' (số nhiều) → động từ chia 'are'."],
        ["Cấu trúc Look back on", ["When", "I", "look", "back", "in", "this", "year,", "I", "feel", "deep", "gratitude."], 4, ["on", "for", "with", "into"], "When I look back on this year, I feel deep gratitude.", "Phrasal verb chuẩn là 'look back ON + quá khứ/kỷ niệm' (nhìn lại)."]
      ]
    }
  ]);
})();

