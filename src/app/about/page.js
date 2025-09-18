import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "เกี่ยวกับฉัน | Portfolio",
};

export default function AboutPage() {
  return (
    <section className="relative overflow-hidden rounded-2xl border border-neutral-200">
      {/* แผงซ้ายสีเทาพร้อมขอบเฉียง */}
      <div
        className="pointer-events-none absolute inset-y-0 left-0 w-[68%] bg-neutral-100"
        style={{
          clipPath: "polygon(0% 0%, 88% 0%, 72% 100%, 0% 100%)",
        }}
        aria-hidden="true"
      />

      <div className="relative grid grid-cols-1 md:grid-cols-12 min-h-[72vh]">
        {/* เนื้อหาฝั่งซ้าย */}
        <div className="md:col-span-7 px-8 sm:px-12 py-10 flex items-center">
          <div className="max-w-xl">
            <div className="text-neutral-600 mb-2">Hi, I am</div>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-neutral-900">
              Phongsathon Suaklay
            </h1>
            <p className="mt-3 text-neutral-500 font-medium">
              มีความสนใจอย่างยิ่งในระบบ IoT มีประสบการณ์จริงผ่านโครงการต่างๆ 
            </p>
            <p className="text-neutral-500 font-medium">ปัจจุบันกำลังศึกษาการพัฒนาเว็บไซต์และเว็บแอพพลิเคชั่น</p>
            <p className="mt-3 text-neutral-500 font-medium">
              Front‑end Developer 
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="#" className="btn rounded-full px-5 py-2 text-sm">
                CONTACT ME
              </Link>
              <div className="flex items-center gap-3">
                <Link aria-label="Email" href="/contact" className="btn-outline h-9 w-9 p-0 text-lg flex items-center justify-center">
                  <i className="bi bi-at" />
                </Link>
                <Link aria-label="Facebook" href="https://www.facebook.com/pack.pongsathon" className="btn-outline h-9 w-9 p-0 text-lg flex items-center justify-center">
                  <i className="bi bi-facebook" />
                </Link>
                <Link aria-label="Instagram" href="https://www.instagram.com/pack._.20_/" className="btn-outline h-9 w-9 p-0 text-lg flex items-center justify-center">
                  <i className="bi bi-instagram" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* รูปโปรไฟล์ฝั่งขวา */}
        <div className="md:col-span-5 relative flex items-center justify-center md:justify-center p-15 ">
          <div className="relative w-full max-w-md md:max-w-lg mx-auto aspect-[3/4] md:aspect-[4/5] overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-xl transition-shadow hover:shadow-2xl group">
            <Image
              src="/pro.png" // เปลี่ยนเป็น "/profile.png" เมื่อมีรูปจริง
              alt="โปรไฟล์"
              fill
              className="object-cover p-3 transition-transform duration-300 ease-out group-hover:scale-104"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}

