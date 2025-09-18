import Link from "next/link";

export default function Home() {
  return (
    <section className="text-center mt-30">
      <h1 className="text-5xl font-semibold">Portfolio</h1>
      <p className="mt-3 text-neutral-700">สร้างด้วย Next.js + Tailwind CSS</p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link href="/about" className="btn">ข้อมูลส่วนตัว</Link>
        <Link href="/tools" className="btn-outline">เครื่องมือ</Link>
        <Link href="/projects" className="btn-outline">ผลงาน</Link>
        <Link href="/contact" className="btn-outline">ติดต่อ</Link>
      </div>
    </section>
  );
}
