// ============================================================
//  網站上所有文字都在這裡。改完存檔，重新整理瀏覽器就會更新。
//  ・文字放在引號 "..." 裡面，每一項後面要有逗號
//  ・url 留空 "" 時，該連結會顯示成虛線（代表還沒填）
//  ・圖片放進 images 資料夾，然後填 "images/檔名.jpg"
//  ・想新增一筆，就複製一整組 { ... }, 再改內容
// ============================================================
const CONTENT = {
  brand: "Kuan Ning",                     // 左上角的名字
  name: "KuanNing Chang",
  fullName: "KuanNing Chang",
  role: "Ph.D. Candidate in Design, National Taipei University of Technology",
  statement: "Building thoughtful interactions between people and technology.",

  // Email、CV、LinkedIn、Google Scholar 會顯示成圖示；新增其他名稱則會顯示文字
  // 網址照貼就好：http 開頭的外部連結和 PDF 會自動開新分頁
  links: [
    { label: "Email", url: "mailto:kuan19951215@gmail.com" },
    { label: "CV", url: "" },             // 例："cv.pdf"
    { label: "LinkedIn", url: "https://www.linkedin.com/in/kuanningg/" },
    { label: "Google Scholar", url: "https://scholar.google.com.tw/citations?user=GnkvJokAAAAJ&hl=zh-TW&citsig=ANhW0C4sCApW5FBQKN-_PKwwCHOY" },
  ],

  credit: "Designed by Kuan Ning Chang, built with Claude Code",  // 頁尾右側的小字，留空 "" 就不顯示

  photo: "images/MyPhoto.jpg",            // 建議用正方形照片
  about: [
    "I'm KuanNing Chang. I explore interactive systems, extended reality (XR), and physical-digital experiences through research and hands-on prototyping.",
    "My current focus is XR interaction, tangible interfaces, tabletop robotics, and prototyping interactive experiences.",
  ],

  // 最新的放最上面。沒有消息就留 []，整欄會隱藏。格式：
  // { date: "Dec 2026", text: "..." },
  news: [],

  // 第一個作品會在首頁放大顯示。每個作品都會自動有自己的介紹頁。
  // ・slug 是網址名稱，只用小寫英文、數字和 -，不能重複
  //   例：slug: "my-app" 的網址是 project.html?p=my-app
  // ・image 是首頁平常顯示的縮圖
  // ・hoverImage 是游標移到卡片上時換成的另一張圖
  // ・photos 是介紹頁上方的照片，放 2 到 5 張，第一張會放大（剛好 2 張時並排）
  //   例：photos: ["images/a.jpg", "images/b.jpg", "images/c.jpg"],
  // ・圖片都會裁成 16:10，建議 1600 x 1000
  // ・text 是首頁和介紹頁開頭的簡介
  // ・sections 是介紹頁的段落，可以自由增減
  //   段落要放圖就寫 image 和 caption，不放圖就把這兩項刪掉
  //   格式：{ heading: "Process", text: ["第一段", "第二段"], image: "images/a.jpg", caption: "圖說" },
  // ・links 的格式：{ label: "Video", url: "https://..." },
  // ・不需要的 role、team、keywords 留空 ""，不需要連結就寫 links: []
  work: [
    {
      slug: "deskmate",
      title: "DeskMate: A Tabletop Mobile Robot for XR Interaction", type: "XR interaction", year: "2026", image: "images/web/Deskmate_1.jpg", hoverImage: "images/web/Deskmate_2.jpg",
      photos: ["images/web/Deskmate_1.jpg", "images/web/Deskmate_2.jpg"],
      text: "A tabletop mobile robot concept that integrates an existing XR controller, giving an otherwise idle controller an active physical role in XR experiences.",
      role: "", team: "", keywords: "XR, Robotics, Arduino, Physical Interaction",
      links: [],
      sections: [],
    },
    {
      slug: "douball",
      title: "DouBall: Cross-Coupled Input via Attachable Props for Physical Co-op Gameplay", type: "XR interaction", year: "2026", image: "images/web/Douball_1.jpg", hoverImage: "",
      photos: ["images/web/Douball_1.jpg"],
      text: "Two players each hold a physical ball that carries VR controllers from both of them, so one player's movements also act in the other's virtual world.",
      role: "", team: "", keywords: "XR, Tangible Interaction, Multiplayer",
      links: [],
      sections: [],
    },
    {
      slug: "controllerball",
      title: "ControllerBall: Redistributing Agency through Embodied Interaction with Shared Props in Extended Reality", type: "XR interaction", year: "2026", image: "images/web/ControllerBall_1.jpg", hoverImage: "",
      photos: ["images/web/ControllerBall_1.jpg"],
      text: "A 3D-printed ball that holds up to three sets of VR controllers, letting co-located players share one XR scene without a network. Passing the ball passes control.",
      role: "", team: "", keywords: "XR, Shared Props, Embodied Interaction",
      links: [],
      sections: [],
    },
    {
      slug: "avacard",
      title: "Avacard: Exercise Data-Driven AI-Generated Cards to Enhance Interactivity for Extended Reality Exergame through Metagame", type: "XR exergame", year: "2025", image: "images/web/Avacard_2.jpg", hoverImage: "images/web/Avacard_1.jpg",
      photos: ["images/web/Avacard_2.jpg", "images/web/Avacard_1.jpg"],
      text: "An XR boxing game that turns each player's exercise data into AI-generated characters and cards, adding a metagame that encourages strategy and interaction between players.",
      role: "", team: "", keywords: "XR, Exergame, Generative AI",
      links: [],
      sections: [],
    },
    {
      slug: "petroller",
      title: "Petroller: Altering the Virtual Reality Controller with an Attachable Prop-based Haptic for Embodied Virtual Companion", type: "XR interaction", year: "2024", image: "images/web/Petroller_1.jpg", hoverImage: "images/web/Petroller_award.jpg",
      photos: ["images/web/Petroller_1.jpg", "images/web/Petroller_2.jpg", "images/web/Petroller_award.jpg", "images/web/Petroller_3.jpg"],
      text: "An attachable prop that needs no power and turns the VR controller into a virtual companion users can hug, pat and exercise with, designed for pet companionship and rehabilitation.",
      role: "", team: "", keywords: "VR, Haptics, Virtual Companion",
      links: [],
      sections: [],
    },
    {
      slug: "metapunch-x",
      title: "Metapunch X: Combing Multidisplay and Exertion Interaction for Watching and Playing E-sports in Multiverse", type: "XR exergame", year: "2024", image: "images/web/MetapunchX_1.jpg", hoverImage: "",
      photos: ["images/web/MetapunchX_1.jpg"],
      text: "An XR boxing e-sports game where a moving robot gives players real impact as they punch, while audiences watch on multiple screens or through 360-degree live streams on phones and VR headsets.",
      role: "", team: "", keywords: "XR, Exertion Interaction, E-sports",
      links: [],
      sections: [],
    },
  ],

  // 沒有論文的話，把這裡改成 publications: [] 整個區塊就會消失
  // ・會依 year 和 month 自動由新到舊排序，新論文放哪裡都可以
  // ・month 用英文縮寫：Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec
  // ・doi 只要填編號，例：doi: "10.1145/1234567.1234568"（貼完整的 https://doi.org/... 也可以）
  //   這篇沒有 DOI 的話，把 doi: "", 整段刪掉就不會顯示
  // ・award 填獎項名稱就會出現小獎盃，例：award: "Best Paper Award"；沒得獎就留空 ""
  // ・pdf 貼論文 PDF 的網址，會顯示在 DOI 旁邊；留空 "" 就不顯示
  // ・url 是論文標題的連結，例如專案網頁，不需要就留空
  // ・作者欄裡和 authorName 寫法相同的名字，會自動加粗體和底線
  authorName: "Kuan-Ning Chang",
  // ・conf 是顯示在時間下面的研討會或期刊簡稱，不需要就刪掉
  // ・type 是 conf 下面的第二個標籤，例：type: "Demo" 或 type: "Poster"，不需要就刪掉
  publications: [
    { year: "2026", month: "Nov", conf: "ACM VRST", type: "Demo", title: "DeskMate: A Mobile Tabletop Robot Integrating VR Controllers for XR Interaction",
      authors: "Kuan-Ning Chang, Zhi Lynn Lay, Chun-Wen Lin, Chih-Han Liu, Chi-Yu Lin, Chien-Hsing Chou, Min-Chun Hu, Ping-Hsuan Han",
      venue: "Proceedings of the 32nd ACM Symposium on Virtual Reality Software and Technology", award: "Best Demo Honorable Mention", doi: "10.1145/3822517.3849960", pdf: "https://dl.acm.org/doi/pdf/10.1145/3822517.3849960", url: "" },    
    { year: "2026", month: "Nov", conf: "ACM VRST", type: "Demo", title: "DouBall: Cross-Coupled Input via Attachable Props for Physical Co-op Gameplay",
      authors: "Yun-Ru Hsu, Kuan-Ning Chang, Chih-Han Liu, Miguel Ying Jie Then, Tse-Yu Pan, Ping-Hsuan Han",
      venue: "Proceedings of the 32nd ACM Symposium on Virtual Reality Software and Technology", award: "", doi: "10.1145/3822517.3849961", pdf: "https://dl.acm.org/doi/pdf/10.1145/3822517.3849961", url: "" },
    { year: "2026", month: "Mar", conf: "ACM AHs", type: "Demo", title: "ControllerBall: Redistributing Agency through Embodied Interaction with Shared Props in Extended Reality",
      authors: "Ta-Wei Liu, Yen-Hua Lai, Yun-Ru Hsu, Jung Shen, Kuan-Ning Chang, Tse-Yu Pan, Ping-Hsuan Han",
      venue: "Proceedings of the Augmented Humans International Conference 2026", award: "", doi: "10.1145/3795011.3797409", pdf: "https://dl.acm.org/doi/pdf/10.1145/3795011.3797409", url: "" },
    { year: "2026", month: "Jan", conf: "IEEE AIxVR", type: "Paper", title: "Card. I/O: Exercise Data-Driven AI Generative Content in Immersive Exertion Interaction for Personal Informatics Reflection",
      authors: "Kuan-Ning Chang, Yu-Hin Chan, Tse-Yu Pan, Chien-Hsing Chou, Ping-Hsuan Han",
      venue: "2026 IEEE International Conference on Artificial Intelligence and eXtended and Virtual Reality", award: "", doi: "10.1109/aixvr67263.2026.00055", pdf: "https://ieeexplore.ieee.org/stamp/stamp.jsp?tp=&arnumber=11449953", url: "" },
    { year: "2025", month: "Oct", conf: "IEEE ISMAR", type: "Poster", title: "Embracing “Lost Tracking” Events: Exploring Design Considerations for Embodied Virtual Pets in Extended Reality",
      authors: "Jih-Hsuan Peng, Kuan-Ning Chang, Jung Shen, Chieh-Hsin Liu, Meng-Wei Lu, Ping-Hsuan Han",
      venue: "2025 IEEE International Symposium on Mixed and Augmented Reality Adjunct (ISMAR-Adjunct)", award: "", doi: "10.1109/ismar-adjunct68609.2025.00202", pdf: "https://ieeexplore.ieee.org/document/11236305", url: "" },
    { year: "2025", month: "Oct", conf: "IEEE ISMAR", type: "Demo", title: "Avacard: Exercise Data-Driven AI-Generated Cards to Enhance Interactivity for Extended Reality Exergame through Metagame",
      authors: "Kuan-Ning Chang, Yu-Hin Chan, Jung Shen, Meng-Wei Lu, Tse-Yu Pan, Ping-Hsuan Han",
      venue: "2025 IEEE International Symposium on Mixed and Augmented Reality Adjunct (ISMAR-Adjunct)", award: "Honorable Mention - Best Demonstration Award", doi: "10.1109/ismar-adjunct68609.2025.00270", pdf: "https://ieeexplore.ieee.org/document/11236252", url: "" },
    { year: "2025", month: "May", conf: "IEEE TVCG", type: "Journal", title: "Hit Around: Substitutional Moving Robot for Immersive and Exertion Interaction with Encountered-Type Haptic",
      authors: "Yu-Hsiang Weng, Ping-Hsuan Han, Kuan-Ning Chang, Chi-Yu Lin, Chia-Hui Lin, Ho Yin Ng, Chien-Hsing Chou, Wen-Hsin Chiu",
      venue: "IEEE Transactions on Visualization and Computer Graphics", award: "", doi: "10.1109/tvcg.2025.3549556", pdf: "https://ieeexplore.ieee.org/document/10918879", url: "" },
    { year: "2024", month: "Dec", conf: "ACM SIGGRAPH Asia", type: "XR", title: "Petroller: Altering the Virtual Reality Controller with an Attachable Prop-based Haptic for Embodied Virtual Companion",
      authors: "Ta-Wei Liu, Pei-Cih Zeng, Guan-Yi Lu, Kuan-Ning Chang, Jih Hsuan Peng, Ping-Hsuan Han",
      venue: "ACM SIGGRAPH Asia 2024", award: "XR Best Demo in Show Award", doi: "10.1145/3681759.3688912", pdf: "https://dl.acm.org/doi/10.1145/3681759.3688912", url: "" },
    { year: "2024", month: "Jul", conf: "ACM SIGGRAPH", type: "Immersive Pavilion", title: "Metapunch X: Combing Multidisplay and Exertion Interaction for Watching and Playing E-sports in Multiverse",
      authors: "Kuan-Ning Chang, Chia-Hui Lin, Yu-Hsiang Weng, Yu-Hin Chan, Po-Hsun Chen, Pei-Cih Zeng, Chien-Hsing Chou, Wen-Hsin Chiu, Ping-Hsuan Han",
      venue: "ACM SIGGRAPH 2024", award: "DCEXPO Jury Award", doi: "10.1145/3641521.3664403", pdf: "https://dl.acm.org/doi/10.1145/3641521.3664403", url: "" },
    { year: "2020", month: "Mar", conf: "IEEE VRW", type: "Poster", title: "Elastic-Move: Passive Force Feedback Devices for Virtual Reality Locomotion",
      authors: "Da-Chung Yi, Kuan-Ning Chang, Yun-Hsuan Tai, I-Cheng Chen, Yi-Ping Hung",
      venue: "2020 IEEE Conference on Virtual Reality and 3D User Interfaces Abstracts and Workshops", award: "", doi: "10.1109/vrw50115.2020.00234", pdf: "https://ieeexplore.ieee.org/document/9090589", url: "" },
  ],

  // 學歷和工作經歷，最新的放最上面；整區不要就改成 []
  education: [
    { time: "2023 – Present", title: "Ph.D. Candidate in Design", place: "National Taipei University of Technology", location: "Taipei", text: "" },
    { time: "2018 – 2020", title: "M.F.A. in Animation and Film Art", place: "Tainan National University of the Arts", location: "Tainan", text: "" },
    { time: "2014 – 2018", title: "B.S. in Computer Science and Communication Engineering", place: "Providence University", location: "Taichung", text: "" },
  ],

  // 工作經歷格式：{ time: "2024 – Present", title: "職稱", place: "公司或實驗室", location: "Taipei", text: "負責的事" },
  experience: [
    { time: "Jan 2023 – Aug 2023", title: "Research Assistant", place: "National Taipei University of Technology", location: "Taipei", text: "" },
    { time: "Mar 2022 – Dec 2022", title: "Project Manager", place: "IoT Service Hub, Northern Taiwan", location: "Taipei", text: "" },
    { time: "Sep 2020 – Jun 2021", title: "Research Assistant", place: "Tainan National University of the Arts", location: "Tainan", text: "Developed an AR picture book and helped install and host exhibitions." },
    //{ time: "Jan 2019 – Jul 2020", title: "Research Assistant", place: "Tainan National University of the Arts", location: "Tainan", text: "Developed an AR picture book and helped install and host exhibitions." },
    { time: "Feb 2018 – Jul 2018", title: "UI/UX Design Intern", place: "Hamastar Technology", location: "Kaohsiung", text: "Designed e-book layouts, interactions and 2D content, created UI and icons, and tested VR systems." },
  ],

  // 獎項，會依這裡的順序顯示，最新的放最上面；整區不要就改成 []
  // ・title 是獎項名稱，org 是活動或頒獎單位，work 是得獎作品；和論文標題冒號前的名稱相同時，會自動連到那篇論文
  // ・論文下面的小獎盃是另外填在 publications 的 award，兩邊要一起改
  awards: [
    { time: "Nov 2026", title: "Best Demo Honorable Mention", org: "ACM VRST 2026", work: "DeskMate" },
    { time: "Oct 2025", title: "Honorable Mention - Best Demonstration Award", org: "IEEE ISMAR 2025", work: "Avacard" },
    { time: "Dec 2024", title: "XR Best Demo in Show Award", org: "ACM SIGGRAPH Asia 2024", work: "Petroller" },
    { time: "Oct 2024", title: "DCEXPO Jury Award", org: "ACM SIGGRAPH 2024", work: "Metapunch X" },
    { time: "Dec 2023", title: "Excellence Award, Student Division", org: "XR Creative Award 2023", work: "MovableBag+" },
    { time: "Aug 2023", title: "Third Place, Best XR Technology Innovation", org: "XR Golden Awards 2023", work: "MovableBag+" },
    { time: "Jun 2019", title: "Honorable Mention", org: "VR Battle 2019", work: "Fort Zeelandia: September 9" },
  ],
};
