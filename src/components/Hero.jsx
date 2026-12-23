import { useEffect, useRef } from "react";
import gsap from "gsap";
import {
  ArrowRight,
  Phone,
  ShieldCheck,
  Stethoscope,
  Wind,
} from "lucide-react";
import { PHONE_TEL } from "../utils/utils";

const HIGHLIGHTS = [
  { icon: Wind, label: "Spirométrie & EFR sur place" },
  { icon: ShieldCheck, label: "Tests allergologiques" },
  { icon: Stethoscope, label: "Asthme, BPCO & Apnée" },
];

export default function Hero() {
  const heroRef = useRef(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const tl = gsap.timeline({
          defaults: { ease: "power3.out", duration: 0.7 },
        });

        tl.from(
          ".hero-stagger",
          {
            y: 16,
            stagger: 0.1,
            clearProps: "all",
          },
          0.05,
        ).from(
          ".hero-pill",
          {
            y: 18,
            opacity: 0,
            stagger: 0.08,
            duration: 0.65,
            clearProps: "all",
          },
          "-=0.4",
        );
      },
      heroRef,
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      id="accueil"
      className="relative isolate flex min-h-svh w-full items-center overflow-hidden"
    >
      {/* Background image */}
      <img
        src="/bg.webp"
        alt=""
        fetchPriority="high"
        aria-hidden="true"
        className="hero-bg absolute inset-0 z-0 h-full w-full object-cover object-right lg:object-center"
      />

      {/* top navbar readability + Left-side soft scrim for text contrast */}
      <div className="absolute inset-0 z-10 bg-linear-to-b from-[#173D55]/55 via-transparent to-transparent" />
      <div className="absolute inset-0 z-10 bg-linear-to-r from-[#DCE6EC]/85 via-[#DCE6EC]/45 to-transparent lg:from-[#DCE6EC]/70 lg:via-[#DCE6EC]/25" />

      {/* Hero content */}
      <div className="relative z-20 mx-auto w-full  lg:max-w-[80vw] px-6 pb-16 pt-32 sm:px-10 lg:px-6 lg:pt-6">
        <div className="max-w-2xl">
          {/* Glassmorphism specialty badge */}
          <div className="hero-stagger inline-flex items-center gap-2.5 rounded-full border border-white/60 bg-white/45 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#173D55] shadow-xs backdrop-blur-md">
            <span className="size-2 animate-pulse rounded-full bg-[#173D55]" />
            Pneumologie &amp; Allergologie
          </div>

          {/* Big impactful heading */}
          <h1 className="hero-stagger mt-6 text-5xl font-bold leading-[1.06] tracking-tight text-[#173D55] sm:text-6xl lg:text-7xl">
            Dr Bouchra
            <span className="block font-semibold text-[#173D55]/85">
              El Berhichi
            </span>
          </h1>

          {/* Subtitle */}
          <p className="hero-stagger mt-6 max-w-xl text-base leading-relaxed text-[#173D55]/85 sm:text-lg lg:text-xl">
            Une écoute attentive, des examens respiratoires sur place et des
            explications claires pour prendre soin de votre souffle au
            quotidien.
          </p>

          {/* CTA group */}
          <div className="hero-stagger mt-9 flex flex-wrap items-center gap-4">
            <a
              href={`tel:${PHONE_TEL}`}
              className="group inline-flex h-13 items-center gap-2.5 rounded-full bg-[#173D55] px-7 text-sm font-semibold text-white shadow-lg shadow-[#173D55]/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#123144] hover:shadow-xl"
            >
              <Phone
                className="size-4 transition-transform duration-300 group-hover:rotate-12"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              Appeler le cabinet
            </a>

            <a
              href="#specialites"
              className="group inline-flex h-13 items-center gap-2 rounded-full border border-[#173D55]/20 bg-white/55 px-7 text-sm font-semibold text-[#173D55] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/80"
            >
              Nos spécialités
              <ArrowRight
                className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </a>
          </div>

          {/* Highlights / Trust strip to balance the lower-left space */}
          <div className="mt-12 flex flex-wrap gap-3">
            {HIGHLIGHTS.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="hero-pill inline-flex items-center gap-2.5 rounded-2xl border border-white/60 bg-white/45 px-4 py-2.5 text-sm font-medium text-[#173D55] shadow-xs backdrop-blur-md"
              >
                <Icon
                  className="size-4 shrink-0 text-[#173D55]"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
