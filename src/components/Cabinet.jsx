import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronLeft, ChevronRight, Phone, X } from "lucide-react";

import { CABINET_PHOTOS, PHONE_TEL } from "../utils/utils";

gsap.registerPlugin(ScrollTrigger);

const FEATURED_CARDS = CABINET_PHOTOS.slice(0, 3);

export default function Cabinet() {
  const sectionRef = useRef(null);
  const modalRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(null);

  // GSAP
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        gsap.from(".cabinet-head", {
          y: 24,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "all",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
        });

        gsap.from(".cabinet-grid-item", {
          y: 32,
          opacity: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out",
          clearProps: "all",
          scrollTrigger: {
            trigger: ".cabinet-grid",
            start: "top 82%",
            once: true,
          },
        });
      },
      sectionRef,
    );

    return () => {
      mm.revert();
    };
  }, []);

  // Lightbox keyboard navigation & GSAP pop-in
  useEffect(() => {
    if (activeIndex === null) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (modalRef.current && !reduceMotion) {
      gsap.fromTo(
        modalRef.current,
        { scale: 0.96, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.28, ease: "power3.out" },
      );
    }

    const onKeyDown = (e) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) => (prev + 1) % CABINET_PHOTOS.length);
      }
      if (e.key === "ArrowLeft") {
        setActiveIndex(
          (prev) => (prev - 1 + CABINET_PHOTOS.length) % CABINET_PHOTOS.length,
        );
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex]);

  const activePhoto = activeIndex !== null ? CABINET_PHOTOS[activeIndex] : null;

  const renderCard = (item, index) => (
    <button
      key={item.id}
      type="button"
      onClick={() => setActiveIndex(index)}
      className="cabinet-grid-item group relative aspect-16/10 w-full overflow-hidden rounded-3xl bg-surface-ice text-left shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#173D55]"
    >
      <img
        src={item.image}
        alt={item.title}
        loading="lazy"
        className="size-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
      />

      {/* Bottom gradient overlay matching reference */}
      <div
        className={`absolute inset-0 bg-linear-to-t ${item.overlay} transition-opacity duration-300`}
      />

      {/* Caption + circular white arrow button */}
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 sm:p-7">
        <h3 className="max-w-xs text-lg font-medium leading-snug text-white sm:text-xl">
          {item.title}
        </h3>

        <span
          aria-hidden="true"
          className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-white text-[#173D55] shadow-md transition-transform duration-300 group-hover:translate-x-0.5 group-hover:scale-105"
        >
          <ChevronRight className="size-5" strokeWidth={2} />
        </span>
      </div>
    </button>
  );

  return (
    <section
      ref={sectionRef}
      id="cabinet"
      className="relative bg-white py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-360 px-6 sm:px-10 lg:px-16">
        {/* Centered Header matching Specialites section */}
        <div className="mx-auto max-w-5xl text-center">
          <div className="cabinet-head inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#173D55]/60">
            <span className="size-1.5 rounded-full bg-[#2C7DA0]" />
            Le Cabinet
          </div>

          <h2 className="cabinet-head mt-5 text-2xl font-semibold leading-[1.15] tracking-tight text-[#173D55] sm:text-5xl lg:text-[3.25rem]">
            Un cadre apaisant{" "}
            <span className="text-[#173D55]/50">&amp; équipé sur place</span>
          </h2>

          <p className="cabinet-head mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#173D55]/70 sm:text-lg">
            Découvrez nos espaces pensés pour votre confort, la confidentialité
            et la précision de vos examens respiratoires à Inezgane.
          </p>
        </div>

        {/* 2x2 Reference Grid */}
        <div className="cabinet-grid mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-16">
          {/* Row 1: Two Photo Cards */}
          {renderCard(FEATURED_CARDS[0], 0)}
          {renderCard(FEATURED_CARDS[1], 1)}

          {/* Row 2 Left: Clean Text & Pill CTA Block (exact reference placement) */}
          <div className="cabinet-grid-item flex flex-col justify-center py-4 md:pr-8 lg:py-8">
            <p className="max-w-md text-xl font-medium leading-relaxed tracking-tight text-[#173D55] sm:text-2xl">
              Le cabinet du Dr Bouchra El Berhichi réunit accueil attentif et
              plateau technique complet au cœur d&apos;Inezgane.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setActiveIndex(3)}
                className="inline-flex h-11 items-center rounded-full bg-[#173D55] px-7 text-sm font-semibold text-white shadow-sm transition-colors duration-200 hover:bg-[#2C7DA0]"
              >
                Voir les {CABINET_PHOTOS.length} espaces
              </button>

              <a
                href={`tel:${PHONE_TEL}`}
                className="inline-flex h-11 items-center gap-2 rounded-full border border-[#173D55]/15 bg-surface-ice px-5 text-sm font-semibold text-[#173D55] transition-colors duration-200 hover:bg-surface-tint"
              >
                <Phone className="size-4" strokeWidth={1.75} />
                Prendre RDV
              </a>
            </div>
          </div>

          {/* Row 2 Right: Third Photo Card */}
          {renderCard(FEATURED_CARDS[2], 2)}
        </div>
      </div>

      {/* Lightbox Gallery Modal for all 4 real photos */}
      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={() => setActiveIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F2330]/80 p-4 backdrop-blur-md sm:p-6"
        >
          <div
            ref={modalRef}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-3xl bg-white shadow-2xl"
          >
            {/* Close button */}
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Fermer la galerie"
              className="absolute right-4 top-4 z-20 inline-flex size-10 items-center justify-center rounded-full bg-white/90 text-[#173D55] shadow-md backdrop-blur-xs transition-colors hover:bg-white"
            >
              <X className="size-5" />
            </button>

            {/* Image container */}
            <div className="relative aspect-16/10 w-full bg-action-hover">
              <img
                src={activePhoto.image}
                alt={activePhoto.title}
                className="size-full object-contain sm:object-cover"
              />

              {/* Prev / Next arrows */}
              <button
                type="button"
                onClick={() =>
                  setActiveIndex(
                    (prev) =>
                      (prev - 1 + CABINET_PHOTOS.length) %
                      CABINET_PHOTOS.length,
                  )
                }
                aria-label="Photo précédente"
                className="absolute left-3 top-1/2 inline-flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-[#173D55] shadow-md backdrop-blur-xs transition hover:bg-white"
              >
                <ChevronLeft className="size-5" />
              </button>

              <button
                type="button"
                onClick={() =>
                  setActiveIndex((prev) => (prev + 1) % CABINET_PHOTOS.length)
                }
                aria-label="Photo suivante"
                className="absolute right-3 top-1/2 inline-flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-[#173D55] shadow-md backdrop-blur-xs transition hover:bg-white"
              >
                <ChevronRight className="size-5" />
              </button>
            </div>

            {/* Caption + thumbnail indicators */}
            <div className="flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-center">
              <div>
                <h3 className="text-lg font-semibold text-[#173D55]">
                  {activePhoto.title}
                </h3>
                <p className="mt-1 text-sm text-[#173D55]/70">
                  {activePhoto.description}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                {CABINET_PHOTOS.map((photo, idx) => (
                  <button
                    key={photo.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Afficher ${photo.title}`}
                    className={`h-2.5 rounded-full transition-all ${
                      idx === activeIndex
                        ? "w-7 bg-[#173D55]"
                        : "w-2.5 bg-[#173D55]/25 hover:bg-[#173D55]/50"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
