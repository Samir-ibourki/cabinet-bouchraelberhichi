import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, CheckCircle2, Phone, Sparkles } from "lucide-react";
import { PHONE_TEL, SPECIALTIES } from "../utils/utils.js";

gsap.registerPlugin(ScrollTrigger);

export default function Specialites() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        gsap.from(".spec-header", {
          y: 28,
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

        gsap.from(".spec-card", {
          y: 36,
          opacity: 0,
          duration: 0.85,
          stagger: 0.16,
          ease: "power3.out",
          clearProps: "all",
          scrollTrigger: {
            trigger: ".spec-grid",
            start: "top 82%",
            once: true,
          },
        });

        gsap.from(".spec-mini-card", {
          y: 24,
          opacity: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "all",
          scrollTrigger: {
            trigger: ".spec-mini-grid",
            start: "top 88%",
            once: true,
          },
        });
      },
      sectionRef,
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="specialites"
      className="relative bg-white py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-360 px-6 sm:px-10 lg:px-16">
        {/* centered title header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="spec-header inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#173D55]/70">
            <span className="size-1.5 rounded-full bg-[#2C7DA0]" />
            Spécialités médicales
          </div>

          <h2 className="spec-header mt-5 text-2xl font-semibold leading-[1.15] tracking-tight text-[#173D55] sm:text-5xl lg:text-[3.25rem]">
            Une prise en charge respiratoire
            <span className="block text-[#173D55]/70">
              et allergologique sur mesure
            </span>
          </h2>

          <p className="spec-header mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#173D55]/75 sm:text-lg">
            Du diagnostic précis aux examens fonctionnels sur place, chaque
            consultation vise à comprendre vos symptômes et soulager durablement
            votre souffle.
          </p>

          {/* button with circular arrow */}
          <div className="spec-header mt-8 flex justify-center">
            <a
              href={`tel:${PHONE_TEL}`}
              className="group inline-flex items-center gap-3 rounded-full bg-[#173D55] py-2 pl-6 pr-2 text-sm font-semibold text-white shadow-md shadow-[#173D55]/15 transition-colors duration-200 hover:bg-[#123144]"
            >
              <span>Prendre rendez-vous</span>
              <span className="inline-flex size-9 items-center justify-center rounded-full bg-accent-sky text-[#173D55] transition-transform duration-300 group-hover:rotate-45">
                <ArrowUpRight className="size-4" strokeWidth={2} />
              </span>
            </a>
          </div>
        </div>

        {/* outer */}
        <div className="spec-grid mt-14 rounded-4xl border border-[#173D55]/6 bg-surface-ice p-3 sm:mt-16 sm:p-4">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {SPECIALTIES.map((spec, index) => {
              const Icon = spec.icon;
              const isFirst = index === 0;

              return (
                <article
                  key={spec.id}
                  id={spec.id}
                  className="spec-card flex flex-col justify-between rounded-3xl border border-[#173D55]/6 bg-white p-6 shadow-xs transition-shadow duration-300 hover:shadow-md sm:p-8 lg:p-10"
                >
                  <div>
                    {/* Top row: Icon badge + index number */}
                    <div className="flex items-center justify-between">
                      <div
                        className={`inline-flex size-13 items-center justify-center rounded-2xl ${
                          isFirst
                            ? "bg-surface-tint text-[#173D55]"
                            : "bg-[#173D55] text-white"
                        }`}
                      >
                        <Icon className="size-6" aria-hidden="true" />
                      </div>

                      <span className="rounded-full bg-surface-ice px-3.5 py-1 text-xs font-semibold tracking-wider text-[#173D55]/65">
                        0{index + 1}
                      </span>
                    </div>

                    {/* Title & intro */}
                    <h3 className="mt-7 text-2xl font-semibold tracking-tight text-[#173D55] sm:text-3xl">
                      {spec.title}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-[#173D55]/80">
                      {spec.intro}
                    </p>

                    {/* pathologies pills */}
                    <div className="mt-7">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#173D55]/65">
                        Motifs &amp; pathologies
                      </p>
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {spec.items.map((item) => (
                          <li
                            key={item}
                            className="rounded-full border border-[#173D55]/10 bg-surface-ice px-3.5 py-1.5 text-sm font-medium text-[#173D55] transition-colors duration-200 hover:border-[#2C7DA0]/30 hover:bg-surface-tint"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Exams nested bento sub-card */}
                  <div className="mt-8 rounded-2xl bg-surface-ice p-5 sm:p-6">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#173D55]/70">
                      Examens réalisés au cabinet
                    </p>
                    <ul className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {spec.exams.map((exam) => (
                        <li
                          key={exam}
                          className="flex items-center gap-2.5 text-sm font-medium text-[#173D55]"
                        >
                          <CheckCircle2
                            className="size-4 shrink-0 text-[#2C7DA0]"
                            strokeWidth={2}
                            aria-hidden="true"
                          />
                          <span>{exam}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Bottom 3-column Bento Strip */}
          <div className="spec-mini-grid mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
            {/* Soft blue highlight card */}
            <div className="spec-mini-card flex flex-col justify-between rounded-3xl bg-linear-to-br from-[#2C7DA0] to-[#173D55] p-6 text-white sm:p-7">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-white/80">
                  Plateau technique
                </span>
                <Sparkles className="size-4 text-accent-sky" />
              </div>
              <div className="mt-6">
                <p className="text-3xl font-semibold tracking-tight">
                  Sur place
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-white/85">
                  Bilan respiratoire et tests cutanés réalisés directement lors
                  de votre visite.
                </p>
              </div>
            </div>

            {/* Clean white info card */}
            <div className="spec-mini-card flex flex-col justify-between rounded-3xl border border-[#173D55]/6 bg-white p-6 sm:p-7">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#173D55]/65">
                Approche médicale
              </span>
              <div className="mt-6">
                <p className="text-2xl font-semibold tracking-tight text-[#173D55] sm:text-3xl">
                  Suivi personnalisé
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#173D55]/75">
                  Des explications simples, un plan de traitement clair et
                  adapté.
                </p>
              </div>
            </div>

            {/* Dark CTA bento card */}
            <a
              href={`tel:${PHONE_TEL}`}
              className="spec-mini-card group flex flex-col justify-between rounded-3xl bg-action-hover p-6 text-white transition-colors duration-300 hover:bg-[#173D55] sm:p-7"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-white/75">
                  Prise de rendez-vous
                </span>
                <span className="inline-flex size-9 items-center justify-center rounded-full bg-white/10 text-accent-sky transition-transform duration-300 group-hover:scale-110">
                  <Phone className="size-4" strokeWidth={1.75} />
                </span>
              </div>
              <div className="mt-6 flex items-end justify-between gap-4">
                <div>
                  <p className="text-xl font-semibold tracking-tight">
                    Appeler le cabinet
                  </p>
                  <p className="mt-1 text-sm text-white/80">
                    Adultes &amp; enfants sur RDV
                  </p>
                </div>
                <ArrowUpRight className="size-5 shrink-0 text-accent-sky transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
