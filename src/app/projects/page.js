import ProjectsGrid from "../components/ProjectsGrid";

export const metadata = {
  title: "ผลงาน | Portfolio",
};

const projects = [
  {
    id: 1,
    title: "PSRU - LIFE",
    image: "/psrulife.png",
    bullets: [
      "ปัญหา: นักศึกษาขาดแพลตฟอร์มรวมศูนย์สำหรับการเข้าถึงบริการทางวิชาการและวิทยาเขต",
      "วิธีแก้ปัญหา: แอปพลิเคชันมือถือที่รวมตารางเวลา เกรด ข่าวสาร ข้อมูลมหาวิทยาลัย และบริการห้องสมุดไว้ในที่เดียว",
      "บทบาทของฉัน: กำหนดฟังก์ชันการทำงาน ร่วมวางแผน และสื่อสารกับทีมพัฒนาเพื่อให้ฟีเจอร์ต่างๆ ตรงตามข้อกำหนด",
    ],
    tags: ["Mobile App", "Product Design"],
  },
  {
    id: 2,
    title: "SMART PARKING",
    image: "/smartpark.png",
    bullets: [
      "ปัญหา: พื้นที่ในเมืองประสบปัญหาที่จอดรถไม่เพียงพอแบบเรียลไทม์",
      "วิธีแก้ปัญหา: แอปมือถือสำหรับจองและชำระเงินที่จอดรถ พร้อมอัปเดตสถานะแบบเรียลไทม์",
      "หน้าที่ของฉัน: พัฒนาฮาร์ดแวร์ระบบจอดรถด้วย ESP32 และออกแบบจำลอง 3 มิติโดย SolidWorks",
      "เครื่องมือ: Arduino IDE, SolidWorks 3D",
    ],
    tags: ["IoT", "ESP32", "SolidWorks 3D"],
  },
  {
    id: 3,
    title: "PROMPT GO",
    image: "/prompgo.png",
    bullets: [
      "ปัญหา: นักศึกษาและบุคลากรไม่สามารถทราบเวลาที่รถจะมาถึงสถานี ทำให้รอนานโดยไม่จำเป็น",
      "วิธีแก้ปัญหา: พัฒนาแอปเรียกรถไฟฟ้าภายในมหาวิทยาลัย เพื่อเรียกใช้บริการและทราบเวลาโดยประมาณ",
      "หน้าที่ของฉัน: เขียนโปรแกรมระบุตำแหน่งรถแบบเรียลไทม์ และนับจำนวนผู้โดยสารด้วย Image Processing",
      "เครื่องมือ: Arduino IDE, VS Code, Edge Impulse, Raspberry Pi",
    ],
    tags: ["Maps", "Realtime"],
  },
  {
    id: 4,
    title: "WEBSITE TESTER",
    image: "/webtester.png",
    bullets: [
      "จุดประสงค์: พัฒนาทักษะการสร้างเว็บไซต์และทดลองใช้เครื่องมือในการทดสอบเว็บไซต์",
      "สิ่งที่ทำ: สร้างเว็บไซต์สำหรับ Portfolio และใช้เครื่องมือเพื่อทดสอบการทำงานของเว็บไซต์",
      "เครื่องมือที่ใช้: HTML, CSS, JavaScript, PHP, MySQL",
    ],
    tags: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
  },
  {
    id: 5,
    title: "WEBSITE PORTFOLIO",
    images: ["/webport.png","/webport2.png", "/webport3.png", "/webport4.png"],
    bullets: [
      "จุดประสงค์: พัฒนาทักษะการสร้างเว็บไซต์และทดลองใช้เครื่องมือใหม่ ๆ",
      "สิ่งที่ทำ: สร้างเว็บไซต์สำหรับ Portfolio",
      "เครื่องมือที่ใช้: VS Code, JavaScript, Tailwind CSS, Next.js, React",
    ],
    tags: ["Next.js", "Tailwind", "React"],
  },
];

export default function ProjectsPage() {
  return (
    <section>
      <h1 className="text-5xl font-semibold mb-4">Projects</h1>
      <p className="text-neutral-700 mb-4">คลิกที่รูปผลงานเพื่อดูรายละเอียด</p>
      <ProjectsGrid projects={projects}/>
    </section>
  );
}
