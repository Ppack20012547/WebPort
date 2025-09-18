import Link from "next/link";

export default function Navbar() {
  return (
    <header className="border-b border-neutral-200 bg-white/70 backdrop-blur supports-[backdrop-filter]:bg-white/50">
      <nav className="max-w-6xl mx-auto px-7 py-4 flex items-center justify-between">
        <Link href="/" className="text-xl font-semibold">Portfolio</Link>
        <div className="flex gap-2 text-sm md:gap-3 md:text-base">
          <Link className="btn-nav" href="/about">ข้อมูลส่วนตัว</Link>
          <Link className="btn-nav" href="/tools">เครื่องมือ</Link>
          <Link className="btn-nav" href="/projects">ผลงาน</Link>
          <Link className="btn-nav" href="/contact">ติดต่อ</Link>
        </div>
      </nav>
    </header>
  );
}
