export const metadata = {
  title: "ติดต่อ | Portfolio",
};

export default function ContactPage() {
  return (
    <section className="min-h-[70vh] flex items-center justify-center">
      <div className="w-full max-w-3xl rounded-2xl border border-neutral-200 bg-white shadow-sm p-6 sm:p-8">
        <h1 className="text-2xl font-semibold">ติดต่อ</h1>
        <p className="text-neutral-600 mt-2">กรอกแบบฟอร์มด้านล่างเพื่อส่งข้อความถึงฉัน</p>

        <form className="mt-6 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm text-neutral-600 mb-1">ชื่อ-นามสกุล</label>
              <input
                type="text"
                className="w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-neutral-900/10"
                placeholder="Devid Wonder"
              />
            </div>
            <div>
              <label className="block text-sm text-neutral-600 mb-1">อีเมล</label>
              <input
                type="email"
                className="w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-neutral-900/10"
                placeholder="example@gmail.com"
              />
            </div>
            <div>
              <label className="block text-sm text-neutral-600 mb-1">เบอร์โทร</label>
              <input
                type="tel"
                className="w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-neutral-900/10"
                placeholder="+009 3342 3432"
              />
            </div>
            <div>
              <label className="block text-sm text-neutral-600 mb-1">หัวเรื่อง</label>
              <input
                type="text"
                className="w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-neutral-900/10"
                placeholder="Type your subject"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm text-neutral-600 mb-1">ข้อความ</label>
            <textarea
              rows={6}
              className="w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-neutral-900/10"
              placeholder="Message"
            />
          </div>

          <div className="pt-2 flex justify-center">
            <button type="button" className="btn rounded-full px-6">Send Message</button>
          </div>
        </form>
      </div>
    </section>
  );
}
