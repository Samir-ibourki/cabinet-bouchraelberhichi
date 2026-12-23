import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUp,
  ArrowUpRight,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { LungsIcon } from "./Icons";
import {
  ADDRESS_LINES,
  MAPS_DIRECTIONS,
  navLinks,
  PHONE_LABEL,
  PHONE_TEL,
  WHATSAPP_MSG,
  WHATSAPP_NUMBER,
} from "../utils/utils";

gsap.registerPlugin(ScrollTrigger);

function buildWhatsAppUrl(text) {
  const digits = WHATSAPP_NUMBER.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

export default function Footer() {
  const footerRef = useRef(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        gsap.from(".footer-reveal", {
          y: 22,
          opacity: 0,
          duration: 0.75,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "all",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 90%",
            once: true,
          },
        });
      },
      footerRef,
    );

    return () => {
      mm.revert();
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      ref={footerRef}
      className="relative overflow-hidden rounded-t-4xl bg-action-hover text-white sm:rounded-t-[3rem]"
    >
      {/* Subtle ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 size-96 rounded-full bg-[#2C7DA0]/20 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-360 px-6 pb-10 pt-14 sm:px-10 sm:pt-16 lg:px-16">
        {/* Top Quick-CTA Glass Card */}
        <div className="footer-reveal flex flex-col justify-between gap-6 rounded-3xl border border-white/10 bg-white/6 p-6 backdrop-blur-md sm:p-8 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent-sky">
              Cabinet de Pneumologie &amp; Allergologie
            </p>
            <h3 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Prenez soin de votre santé respiratoire
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-white/75 sm:text-base">
              Consultations adultes &amp; enfants et examens sur place au cœur
              d&apos;Inezgane.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`tel:${PHONE_TEL}`}
              className="inline-flex h-12 items-center gap-2 rounded-full bg-accent-sky px-6 text-sm font-semibold text-action-hover transition-colors duration-200 hover:bg-white"
            >
              <Phone className="size-4" strokeWidth={2} />
              <span>{PHONE_LABEL}</span>
            </a>

            <a
              href={buildWhatsAppUrl(WHATSAPP_MSG)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-full border border-white/15 bg-white/10 px-6 text-sm font-semibold text-white transition-colors duration-200 hover:bg-white/20"
            >
              <MessageCircle
                className="size-4 text-accent-sky"
                strokeWidth={2}
              />
              WhatsApp
            </a>
          </div>
        </div>

        {/* Clean 3-Column Footer Content */}
        <div className="mt-14 grid grid-cols-1 gap-10 border-b border-white/10 pb-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column (Legible Icon + Crisp White Wordmark) */}
          <div className="footer-reveal lg:col-span-5">
            <a
              href="#accueil"
              aria-label="Dr Bouchra El Berhichi — Accueil"
              className="inline-flex items-center gap-3.5"
            >
              <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-white/10 text-accent-sky ring-1 ring-white/15">
                <LungsIcon className="size-6" aria-hidden="true" />
              </span>
              <div>
                <p className="text-lg font-semibold tracking-tight text-white">
                  Dr Bouchra El Berhichi
                </p>
                <p className="text-xs font-medium uppercase tracking-wider text-accent-sky">
                  Pneumologie &amp; Allergologie
                </p>
              </div>
            </a>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/75">
              Une écoute attentive, des examens respiratoires sur place et une
              prise en charge adaptée à chaque patient.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="footer-reveal lg:col-span-3">
            <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-sky">
              Navigation
            </h4>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="inline-flex text-sm text-white/80 transition-colors duration-200 hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Address & Map Link Column */}
          <div className="footer-reveal lg:col-span-4">
            <h4 className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-accent-sky">
              <MapPin className="size-3.5" />
              Adresse du cabinet
            </h4>
            <div className="mt-4 space-y-1 text-sm leading-relaxed text-white/80">
              {ADDRESS_LINES.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>

            <a
              href={MAPS_DIRECTIONS}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-sky transition-colors duration-200 hover:text-white"
            >
              <span>Voir l&apos;itinéraire</span>
              <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>

        {/* Bottom Copyright & Back to Top Bar */}
        <div className="footer-reveal mt-8 flex flex-col items-center justify-between gap-4 text-xs text-white/65 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} Dr Bouchra El Berhichi ·
            Pneumologie &amp; Allergologie, Inezgane. Tous droits réservés.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-4 py-2 text-xs font-semibold text-white transition-colors duration-200 hover:bg-white/15"
          >
            <span>Haut de page</span>
            <ArrowUp className="size-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
