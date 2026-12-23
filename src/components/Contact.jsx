import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Clock,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Send,
} from "lucide-react";
import {
  ADDRESS_LINES,
  HOURS,
  MAPS_DIRECTIONS,
  MAPS_EMBED_SRC,
  PHONE_TEL,
  WHATSAPP_MSG,
  WHATSAPP_NUMBER,
} from "../utils/utils";

gsap.registerPlugin(ScrollTrigger);

function buildWhatsAppUrl(text) {
  const digits = WHATSAPP_NUMBER.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

export default function Contact() {
  const sectionRef = useRef(null);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    subject: "",
    message: "",
  });

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const tl = gsap.timeline({
          defaults: { ease: "power3.out" },
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            once: true,
          },
        });

        tl.from(".contact-left", {
          y: 26,
          opacity: 0,
          duration: 0.75,
          stagger: 0.1,
          clearProps: "all",
        })
          .from(
            ".contact-form",
            {
              y: 30,
              opacity: 0,
              duration: 0.8,
              clearProps: "all",
            },
            "-=0.55",
          )
          .from(
            ".contact-map",
            {
              y: 24,
              opacity: 0,
              duration: 0.75,
              clearProps: "all",
            },
            "-=0.45",
          );
      },
      sectionRef,
    );

    const refreshId = setTimeout(() => ScrollTrigger.refresh(), 250);

    return () => {
      clearTimeout(refreshId);
      mm.revert();
    };
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const lines = [
      WHATSAPP_MSG,
      form.name.trim() ? `Nom : ${form.name.trim()}` : null,
      form.phone.trim() ? `Téléphone : ${form.phone.trim()}` : null,
      form.subject.trim() ? `Motif : ${form.subject.trim()}` : null,
      form.message.trim() ? `Message : ${form.message.trim()}` : null,
    ].filter(Boolean);

    window.open(
      buildWhatsAppUrl(lines.join("\n")),
      "_blank",
      "noopener,noreferrer",
    );
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative bg-white py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-360 px-6 sm:px-10 lg:px-16">
        {/* Outer Reference Container */}
        <div className="rounded-4xl border border-[#173D55]/6 bg-surface-ice p-5 sm:p-10 lg:p-14">
          {/* Top 2 Balanced Columns */}
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Headline + Sky-Blue Info Card */}
            <div className="flex flex-col justify-between gap-7 lg:col-span-6">
              <div>
                <div className="contact-left inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#173D55]/60">
                  <span className="size-2 rounded-full bg-[#2C7DA0]" />
                  Contact &amp; Localisation
                </div>

                <h2 className="contact-left mt-4 text-3xl font-semibold leading-[1.15] tracking-tight text-[#173D55] sm:text-5xl lg:text-[3.25rem]">
                  À votre écoute pour{" "}
                  <span className="relative inline-block whitespace-nowrap">
                    votre souffle
                    <svg
                      viewBox="0 0 220 16"
                      fill="none"
                      aria-hidden="true"
                      className="absolute -bottom-2 left-0 w-full text-[#2C7DA0]"
                    >
                      <path
                        d="M3 11.5C58 4.5 148 3.5 217 9.5"
                        stroke="currentColor"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                </h2>

                <p className="contact-left mt-6 max-w-lg text-base leading-relaxed text-[#173D55]/70 sm:text-lg">
                  Besoin d&apos;un rendez-vous ou d&apos;une précision avant
                  votre visite ? Contactez notre secrétariat par téléphone ou
                  WhatsApp.
                </p>
              </div>

              {/* Sky-Blue Card */}
              <div className="contact-left relative overflow-hidden rounded-3xl bg-surface-sky p-6 sm:p-7">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-10 -right-10 size-40 rounded-full bg-white/35"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-12 right-16 size-16 rounded-full bg-white/25"
                />

                <div className="relative z-10">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-lg font-semibold text-[#173D55] sm:text-xl">
                      Informations du cabinet
                    </h3>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/75 px-3 py-1 text-xs font-semibold text-[#173D55]">
                      <Clock className="size-3.5 text-[#2C7DA0]" />
                      Sur rendez-vous
                    </span>
                  </div>

                  {/* Hours */}
                  <ul className="mt-4 space-y-1.5 text-sm text-[#173D55]/85">
                    {HOURS.map((item) => (
                      <li
                        key={item.day}
                        className="flex items-center justify-between border-b border-[#173D55]/8 py-1 last:border-b-0"
                      >
                        <span className="font-medium">{item.day}</span>
                        <span className="font-semibold text-[#173D55]">
                          {item.time}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* Address */}
                  <div className="mt-4 flex items-start gap-2.5 text-sm text-[#173D55]/85">
                    <MapPin
                      className="mt-0.5 size-4 shrink-0 text-[#2C7DA0]"
                      strokeWidth={2}
                    />
                    <div>
                      {ADDRESS_LINES.map((line) => (
                        <p key={line}>{line}</p>
                      ))}
                    </div>
                  </div>

                  {/* Action Pill Buttons */}
                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href={`tel:${PHONE_TEL}`}
                      className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-[#173D55] px-5 text-sm font-semibold text-white shadow-sm transition-colors duration-200 hover:bg-action-hover"
                    >
                      <Phone className="size-4" strokeWidth={1.75} />
                      <span>Appeler le cabinet</span>
                    </a>

                    <a
                      href={buildWhatsAppUrl(WHATSAPP_MSG)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-[#173D55] shadow-xs transition-colors duration-200 hover:bg-white/80"
                    >
                      <MessageCircle
                        className="size-4 text-[#2C7DA0]"
                        strokeWidth={2}
                      />
                      WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Form Card */}
            <div className="contact-form flex flex-col justify-between rounded-3xl border border-[#173D55]/6 bg-white p-6 shadow-xs sm:p-8 lg:col-span-6 lg:p-10">
              <div className="mb-6">
                <h3 className="text-xl font-semibold tracking-tight text-[#173D55] sm:text-2xl">
                  Envoyer un message
                </h3>
                <p className="mt-1.5 text-sm text-[#173D55]/65">
                  Remplissez ce formulaire pour préparer votre demande sur
                  WhatsApp.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-[#173D55]"
                  >
                    Nom complet
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Votre nom et prénom"
                    className="mt-1.5 h-11 w-full rounded-full border border-[#173D55]/12 bg-[#FAFCFD] px-5 text-sm text-[#173D55] placeholder:text-[#173D55]/40 focus:border-[#2C7DA0] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2C7DA0]/15"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-sm font-medium text-[#173D55]"
                  >
                    Numéro de téléphone
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="Ex : 06 61 28 94 64"
                    className="mt-1.5 h-11 w-full rounded-full border border-[#173D55]/12 bg-[#FAFCFD] px-5 text-sm text-[#173D55] placeholder:text-[#173D55]/40 focus:border-[#2C7DA0] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2C7DA0]/15"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-sm font-medium text-[#173D55]"
                  >
                    Motif de la demande
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="Consultation, spirométrie, tests allergologiques..."
                    className="mt-1.5 h-11 w-full rounded-full border border-[#173D55]/12 bg-[#FAFCFD] px-5 text-sm text-[#173D55] placeholder:text-[#173D55]/40 focus:border-[#2C7DA0] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2C7DA0]/15"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-[#173D55]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Précisez vos disponibilités ou votre question..."
                    className="mt-1.5 w-full resize-none rounded-2xl border border-[#173D55]/12 bg-[#FAFCFD] p-4 text-sm text-[#173D55] placeholder:text-[#173D55]/40 focus:border-[#2C7DA0] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2C7DA0]/15"
                  />
                </div>

                <button
                  type="submit"
                  className="mt-2 inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-full bg-[#173D55] px-7 text-sm font-semibold text-white shadow-md shadow-[#173D55]/15 transition-colors duration-200 hover:bg-action-hover"
                >
                  <Send className="size-4" strokeWidth={2} />
                  Envoyer le message sur WhatsApp
                </button>
              </form>
            </div>
          </div>

          {/* Full-Width Bottom Google Map (zero empty gap + unobstructed attribution) */}
          <div className="contact-map relative mt-8 overflow-hidden rounded-3xl border border-[#173D55]/10 bg-white shadow-xs lg:mt-10">
            <div className="relative h-64 w-full sm:h-72">
              <iframe
                title="Localisation du cabinet Dr Bouchra El Berhichi à Inezgane"
                src={MAPS_EMBED_SRC}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="size-full border-0"
              />

              <a
                href={MAPS_DIRECTIONS}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute right-3 top-3 inline-flex h-10 items-center gap-2 rounded-full bg-[#173D55] px-4 text-xs font-semibold text-white shadow-lg transition-colors duration-200 hover:bg-[#2C7DA0]"
              >
                <Navigation className="size-3.5" strokeWidth={2} />
                Itinéraire Google Maps
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
