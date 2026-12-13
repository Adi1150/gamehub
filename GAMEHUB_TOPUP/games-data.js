// เพิ่มเกมใหม่ได้โดยเพิ่ม object อีกหนึ่งรายการใน array นี้
// slug ต้องไม่ซ้ำกัน และใช้ตัวอักษรอังกฤษตัวเล็กกับขีดกลาง
const GAMEHUB_GAMES = [
  {
    slug: "valorant", name: "VALORANT", category: "FPS", platform: "PC",
    emoji: "🎯", description: "เกมยิงเชิงกลยุทธ์แบบ 5v5",
    overview: "VALORANT เป็นเกมยิงมุมมองบุคคลที่หนึ่งแบบแข่งขัน เน้นการทำงานเป็นทีม การใช้ความสามารถของ Agent และความแม่นยำในการยิง",
    tips: ["ฝึกเล็งเป้าหมายและควบคุม recoil ในโหมดฝึก", "สื่อสารตำแหน่งศัตรูกับทีมให้ชัดเจน", "เลือก Sensitivity ที่ควบคุมได้สม่ำเสมอ"],
    guides: [
      {title:"เริ่มต้นตั้งค่า Sensitivity", description:"ทำความเข้าใจ DPI, In-game sensitivity และ eDPI"},
      {title:"พื้นฐานการยืนตำแหน่ง", description:"เรียนรู้การใช้มุมและการเล่นร่วมกับทีม"}
    ]
  },
  {
    slug: "counter-strike-2", name: "Counter-Strike 2", category: "FPS", platform: "PC",
    emoji: "💥", description: "เกมยิงแข่งขันที่เน้นทักษะและทีมเวิร์ก",
    overview: "Counter-Strike 2 เป็นเกม Tactical FPS ที่เน้นการยิง การใช้ระเบิด การควบคุมพื้นที่ และการวางแผนร่วมกับทีม",
    tips: ["ฝึก crosshair placement ก่อนเพิ่มความเร็วในการยิง", "เรียนรู้ตำแหน่งและจังหวะใช้ utility", "เล่นเป็นทีมและแลกเปลี่ยนข้อมูลอย่างกระชับ"],
    guides: [
      {title:"พื้นฐาน Crosshair Placement", description:"วางเป้าในระดับที่พร้อมปะทะ"},
      {title:"ทำความเข้าใจ Economy", description:"บริหารเงินทีมให้เหมาะกับแต่ละรอบ"}
    ]
  },
  {
    slug: "apex-legends", name: "Apex Legends", category: "FPS", platform: "PC / Console",
    emoji: "🚀", description: "Battle Royale ที่เน้นความเร็วและการเคลื่อนที่",
    overview: "Apex Legends เป็นเกม Battle Royale แบบทีมที่มีตัวละครความสามารถแตกต่างกัน เน้นการเคลื่อนที่ การเลือกพื้นที่ และการประสานงาน",
    tips: ["เลือกพื้นที่ลงให้เหมาะกับประสบการณ์ทีม", "ฝึกเคลื่อนที่พร้อมรักษาความแม่นยำ", "อย่าเริ่มปะทะโดยไม่ดูตำแหน่งเพื่อนร่วมทีม"],
    guides: [
      {title:"พื้นฐานการเลือกพื้นที่", description:"อ่านวงและวางแผนการหมุนตำแหน่ง"},
      {title:"ฝึก Movement", description:"ทำความเข้าใจการเคลื่อนที่พื้นฐาน"}
    ]
  },
  {
    slug: "league-of-legends", name: "League of Legends", category: "MOBA", platform: "PC",
    emoji: "⚔️", description: "MOBA วางแผนและทำงานเป็นทีม",
    overview: "League of Legends เป็นเกม MOBA ที่ผู้เล่นเลือกแชมเปี้ยนและร่วมมือกันทำลายฐานหลักของฝ่ายตรงข้าม",
    tips: ["ฝึก last hit เพื่อเก็บทรัพยากร", "ดู minimap เป็นระยะ", "เล่นแชมเปี้ยนจำนวนน้อยให้ชำนาญก่อน"],
    guides: [
      {title:"พื้นฐานสำหรับผู้เล่นใหม่", description:"เข้าใจเลน บทบาท และเป้าหมายในเกม"},
      {title:"การควบคุม Wave", description:"เรียนรู้การจัดการ minion wave"}
    ]
  },
  {
    slug: "mobile-legends", name: "Mobile Legends", category: "MOBA", platform: "Mobile",
    emoji: "🛡️", description: "MOBA บนมือถือที่เล่นเป็นทีม",
    overview: "Mobile Legends เป็นเกม MOBA บนมือถือที่ผู้เล่นเลือกฮีโร่และทำงานเป็นทีมเพื่อควบคุมแผนที่และทำลายฐานคู่แข่ง",
    tips: ["เลือกฮีโร่ให้เหมาะกับตำแหน่ง", "ดูแผนที่เล็กและระวังการหายไปของศัตรู", "ช่วยทีมควบคุม Objective สำคัญ"],
    guides: [
      {title:"รู้จักตำแหน่งทั้ง 5", description:"เข้าใจหน้าที่ของแต่ละ Role"},
      {title:"พื้นฐานการอ่านแผนที่", description:"ฝึกดู minimap และคาดการณ์การเคลื่อนที่"}
    ]
  },
  {
    slug: "roblox", name: "Roblox", category: "Sandbox", platform: "PC / Mobile",
    emoji: "🧱", description: "แพลตฟอร์มเกมและประสบการณ์จากผู้เล่น",
    overview: "Roblox เป็นแพลตฟอร์มที่เปิดให้ผู้เล่นสร้างและเข้าถึงประสบการณ์เกมหลากหลายประเภทจากชุมชนผู้สร้าง",
    tips: ["ตรวจสอบรายละเอียดและผู้สร้างของประสบการณ์ก่อนเล่น", "ตั้งค่าความเป็นส่วนตัวให้เหมาะสม", "ระวังลิงก์และข้อเสนอที่ขอข้อมูลบัญชี"],
    guides: [
      {title:"เริ่มต้นใช้งาน Roblox", description:"รู้จักการค้นหาเกมและตั้งค่าบัญชี"},
      {title:"ความปลอดภัยสำหรับผู้เล่น", description:"ปกป้องบัญชีและข้อมูลส่วนตัว"}
    ]
  },
  {
    slug: "minecraft", name: "Minecraft", category: "Sandbox", platform: "PC / Mobile",
    emoji: "⛏️", description: "สร้าง สำรวจ และเอาชีวิตรอดในโลกบล็อก",
    overview: "Minecraft เป็นเกม Sandbox ที่เปิดโอกาสให้ผู้เล่นสำรวจ สร้างสิ่งต่าง ๆ และเอาชีวิตรอดในโลกที่สร้างขึ้นแบบ procedural",
    tips: ["สร้างที่พักก่อนค่ำในโหมด Survival", "พกอาหารและอุปกรณ์สำรอง", "จดพิกัดฐานและจุดสำคัญ"],
    guides: [
      {title:"วันแรกใน Survival", description:"สิ่งที่ควรทำในช่วงเริ่มต้น"},
      {title:"พื้นฐานการจัดการทรัพยากร", description:"วางแผนการขุดและเก็บวัตถุดิบ"}
    ]
  },
  {
    slug: "genshin-impact", name: "Genshin Impact", category: "RPG", platform: "PC / Mobile",
    emoji: "✨", description: "เกมผจญภัย Open World",
    overview: "Genshin Impact เป็นเกม Action RPG แบบ Open World ที่มีตัวละคร ธาตุ และระบบสำรวจโลก",
    tips: ["ทดลองทีมที่มีปฏิกิริยาธาตุทำงานร่วมกัน", "บริหาร Resin ให้ตรงกับเป้าหมายการพัฒนา", "สำรวจและเก็บทรัพยากรระหว่างทำภารกิจ"],
    guides: [
      {title:"พื้นฐานปฏิกิริยาธาตุ", description:"ทำความเข้าใจการผสมธาตุ"},
      {title:"วางแผนพัฒนาตัวละคร", description:"จัดลำดับทรัพยากรให้คุ้มค่า"}
    ]
  },
  {
    slug: "ea-sports-fc", name: "EA SPORTS FC", category: "กีฬา", platform: "PC / Console",
    emoji: "⚽", description: "เกมฟุตบอลและการแข่งขัน",
    overview: "EA SPORTS FC เป็นเกมฟุตบอลที่ให้ผู้เล่นสร้างทีม แข่งขัน และปรับแท็กติกตามสไตล์การเล่น",
    tips: ["เลือกแผนการเล่นที่เข้ากับผู้เล่นในทีม", "ฝึกการจ่ายบอลและการเปลี่ยนแกน", "อย่าเร่งจังหวะบุกทุกครั้ง"],
    guides: [
      {title:"พื้นฐานแท็กติกฟุตบอล", description:"เข้าใจแผนและบทบาทผู้เล่น"},
      {title:"การป้องกันอย่างมีวินัย", description:"ฝึกคุมพื้นที่และจังหวะเข้าบอล"}
    ]
  },
  {
    slug: "efootball", name: "eFootball", category: "กีฬา", platform: "Mobile / Console",
    emoji: "🏆", description: "ฟุตบอลจำลองบนมือถือและคอนโซล",
    overview: "eFootball เป็นเกมฟุตบอลที่เน้นการควบคุม จังหวะการเล่น การจัดทีม และการตัดสินใจในสนาม",
    tips: ["เลือกนักเตะให้เหมาะกับสไตล์ทีม", "ฝึกจังหวะจ่ายบอลก่อนโดนบีบ", "ปรับแผนให้สมดุลระหว่างรุกและรับ"],
    guides: [
      {title:"จัดทีมสำหรับผู้เริ่มต้น", description:"เลือกผู้เล่นและบทบาทให้สมดุล"},
      {title:"พื้นฐานการครองบอล", description:"ใช้การส่งบอลเพื่อสร้างพื้นที่"}
    ]
  }
];
