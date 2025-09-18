"use client";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function ProjectsGrid({ projects }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(null);
  const [slideIndex, setSlideIndex] = useState(0);

  const openModal = (proj) => {
    setActive(proj);
    setSlideIndex(0);
    setOpen(true);
  };

  // autoplay when modal open and project has multiple images
  useEffect(() => {
    if (!open || !active) return;
    const imgs = active.images && active.images.length ? active.images : [active.image];
    if (!imgs || imgs.length <= 1) return;
    const id = setInterval(() => setSlideIndex((i) => (i + 1) % imgs.length), 3000);
    return () => clearInterval(id);
  }, [open, active]);

  const closeModal = () => {
    setOpen(false);
    setActive(null);
  };

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-13">
        {projects.map((p, idx) => {
          const pastel = [
            "bg-slate-100",
            "bg-orange-100",
            "bg-indigo-100",
            "bg-emerald-100",
          ][idx % 4];
          const summary = p.summary || (p.bullets && p.bullets[0]) || "";
          return (
            <div key={p.id} className="flex flex-col">
              <button
                onClick={() => openModal(p)}
                className={`group relative block w-full aspect-[16/9] overflow-hidden rounded-3xl border border-neutral-200 ${pastel} shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg`}
                title="ดูรายละเอียด"
              >
                <div className="absolute inset-0">
                  <div className="relative h-full w-full overflow-hidden rounded-xl">
                    <div className="absolute inset-0 p-2 md:p-3">
                      <Image
                        src={p.images?.[0] ?? p.image}
                        alt={p.title}
                        fill
                        className="object-contain transition-transform duration-300 ease-out group-hover:scale-105"
                      />
                    </div>
                  </div>
                </div>
                <span className="pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-blue-500/80 opacity-0 transition-opacity group-hover:opacity-100" />
              </button>
              <div className="mt-4">
                <h3 className="text-xl font-semibold tracking-wide text-neutral-900">
                  {p.title}
                </h3>
                {summary && (
                  <p className="mt-1 text-neutral-500 line-clamp-2">{summary}</p>
                )}
                {p.tags?.length ? (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {p.tags.map((t, i) => (
                      <span
                        key={`${t}-${i}`}
                        className={`${i % 3 === 1 ? "bg-black text-white" : "bg-neutral-100 text-neutral-900"} rounded-full px-3 py-1 text-sm border ${i % 3 === 1 ? "border-black" : "border-neutral-200"}`}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                ) : null}
              </div>
            </div>
          );
        })}
      </div>

      {open && active && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={closeModal} />
          <div className="relative z-10 w-full max-w-4xl overflow-hidden rounded-2xl border border-neutral-200 bg-white text-neutral-900 shadow-2xl">
            <div className="p-4">
              {(() => {
                const imgs = active.images && active.images.length ? active.images : [active.image];
                return (
                  <div className="relative h-56 md:h-80 rounded-[8%] bg-white overflow-hidden">
                    <div
                      className="absolute inset-0 flex h-full w-full transition-transform duration-500 ease-out"
                      style={{ transform: `translateX(-${slideIndex * 100}%)` }}
                    >
                      {imgs.map((src, i) => (
                        <div key={i} className="relative shrink-0 grow-0 basis-full h-full w-full">
                          <Image src={src} alt={`${active.title} ${i + 1}`} fill className="object-contain" />
                        </div>
                      ))}
                    </div>
                    {imgs.length > 1 && (
                      <>
                        <button aria-label="Prev" onClick={() => setSlideIndex((n) => (n - 1 + imgs.length) % imgs.length)} className="absolute left-2 top-1/2 -translate-y-1/2 btn-outline h-9 w-9 p-0"></button>
                        <button aria-label="Next" onClick={() => setSlideIndex((n) => (n + 1) % imgs.length)} className="absolute right-2 top-1/2 -translate-y-1/2 btn-outline h-9 w-9 p-0"></button>
                        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-2">
                          {imgs.map((_, i) => (
                            <span key={i} className={`h-2 w-2 rounded-full ${i === slideIndex ? "bg-neutral-800" : "bg-neutral-300"}`} />
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                );
              })()}
            </div>
            <div className="px-6 pb-6">
              <h2 className="text-2xl font-semibold mb-4">{active.title}</h2>
              <div className="rounded-lg border border-neutral-200 bg-white/90 backdrop-blur p-4 text-neutral-800">
                {active.bullets ? (
                  <ul className="list-disc pl-5 space-y-2">
                    {active.bullets.map((b, i) => (
                      <li key={i} className="leading-relaxed">{b}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="leading-relaxed">{active.description}</p>
                )}
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {active.tags.map((t) => (
                  <span key={t} className="text-xs rounded-full bg-neutral-100 text-neutral-700 px-2 py-1 border border-neutral-200">
                    {t}
                  </span>
                ))}
              </div>
              <div className="mt-6 flex justify-end">
                <button onClick={closeModal} className="btn">Close</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}









