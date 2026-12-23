import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Menu, Phone, X } from "lucide-react";
import logo from "../assets/logo.webp";
import { navLinks, PHONE_TEL } from "../utils/utils";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState(navLinks[0]?.id);

  const headerRef = useRef(null);
  const mobileMenuRef = useRef(null);
  const isFirstRender = useRef(true);

  // GSAP animation
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const tl = gsap.timeline({
          defaults: { ease: "power3.out" },
        });

        tl.from(".nav-bar", {
          y: -28,
          opacity: 0,
          duration: 0.75,
          clearProps: "transform,opacity",
        })
          .from(
            ".nav-item",
            {
              y: -10,
              opacity: 0,
              duration: 0.5,
              stagger: 0.05,
              clearProps: "transform,opacity",
            },
            "-=0.4",
          )
          .from(
            ".nav-cta",
            {
              scale: 0.92,
              opacity: 0,
              duration: 0.45,
              clearProps: "transform,opacity",
            },
            "-=0.35",
          );
      },
      headerRef,
    );

    return () => mm.revert();
  }, []);

  // GSAP open / close animation for mobile menu
  useEffect(() => {
    const menuEl = mobileMenuRef.current;
    if (!menuEl) return;

    if (isFirstRender.current) {
      isFirstRender.current = false;
      gsap.set(menuEl, { display: "none" });
      return;
    }

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reduceMotion) {
      gsap.set(menuEl, {
        display: open ? "block" : "none",
        opacity: 1,
        clearProps: "transform",
      });
      return;
    }

    const items = menuEl.querySelectorAll(".mobile-nav-item");
    gsap.killTweensOf([menuEl, items]);

    if (open) {
      gsap.set(menuEl, { display: "block" });
      gsap.fromTo(
        menuEl,
        { y: -12, scale: 0.97, opacity: 0 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.32,
          ease: "power3.out",
          clearProps: "transform",
        },
      );
      gsap.fromTo(
        items,
        { x: -10, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.28,
          stagger: 0.04,
          delay: 0.06,
          ease: "power2.out",
          clearProps: "transform",
        },
      );
    } else {
      gsap.to(menuEl, {
        y: -8,
        scale: 0.98,
        opacity: 0,
        duration: 0.2,
        ease: "power2.in",
        onComplete: () => gsap.set(menuEl, { display: "none" }),
      });
    }
  }, [open]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the link of the section currently in view
  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.id))
      .filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Close mobile menu with Escape
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const glass =
    "border border-white/40 backdrop-blur-2xl backdrop-saturate-150 " +
    "shadow-[0_8px_32px_rgba(23,61,85,0.12),inset_0_1px_0_rgba(255,255,255,0.6)]";

  return (
    <header
      ref={headerRef}
      className="fixed inset-x-0 top-0 z-50 px-4 pt-3 sm:px-6 sm:pt-4"
    >
      <div className="mx-auto max-w-[90vw] lg:max-w-[80vw]">
        {/* Glass bar */}
        <div
          className={`nav-bar flex h-14 items-center justify-between gap-4 rounded-full pl-4 pr-2 transition-colors duration-300 sm:h-16 sm:pl-6 ${glass} ${
            scrolled || open ? "bg-white/55" : "bg-white/25"
          }`}
        >
          {/* Logo */}
          <a
            href="#accueil"
            aria-label="Dr Bouchra El Berhichi — Accueil"
            className="nav-item flex shrink-0 items-center"
          >
            <img
              src={logo}
              alt=""
              width="669"
              height="373"
              className="h-21 w-auto sm:h-28"
            />
          </a>

          {/* Desktop navigation */}
          <nav aria-label="Navigation principale" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {navLinks.map((link) => {
                const isActive = active === link.id;
                return (
                  <li key={link.id} className="nav-item">
                    <a
                      href={`#${link.id}`}
                      aria-current={isActive ? "page" : undefined}
                      className={`inline-flex h-10 items-center rounded-full px-4 text-label transition-colors duration-200 ${
                        isActive
                          ? "bg-white/70 font-semibold text-[#173D55] shadow-sm"
                          : "font-medium text-[#173D55]/75 hover:bg-white/40 hover:text-[#173D55]"
                      }`}
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* CTA + mobile toggle */}
          <div className="flex items-center gap-2">
            <a
              href={`tel:${PHONE_TEL}`}
              className="nav-cta hidden h-10 items-center gap-2 rounded-full bg-[#173D55] px-5 text-label font-semibold text-white transition-colors duration-200 hover:bg-[#173D55]/90 sm:inline-flex"
            >
              <Phone className="size-4" strokeWidth={1.5} aria-hidden="true" />
              Appeler le cabinet
            </a>

            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="menu-mobile"
              aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
              className="nav-cta inline-flex size-11 items-center justify-center rounded-full bg-white/50 text-[#173D55] transition-colors duration-200 hover:bg-white/80 lg:hidden"
            >
              {open ? (
                <X className="size-5" strokeWidth={1.5} aria-hidden="true" />
              ) : (
                <Menu className="size-5" strokeWidth={1.5} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile navigation */}
        <nav
          ref={mobileMenuRef}
          id="menu-mobile"
          aria-label="Navigation mobile"
          aria-hidden={!open}
          className={`mt-2 max-h-[calc(100svh-6rem)] origin-top overflow-y-auto rounded-3xl bg-white/70 p-2 lg:hidden ${glass}`}
        >
          <ul className="flex flex-col">
            {navLinks.map((link) => {
              const isActive = active === link.id;
              return (
                <li key={link.id} className="mobile-nav-item">
                  <a
                    href={`#${link.id}`}
                    onClick={() => setOpen(false)}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex min-h-12 items-center rounded-2xl px-4 text-body transition-colors duration-200 ${
                      isActive
                        ? "bg-white/80 font-semibold text-[#173D55]"
                        : "font-medium text-[#173D55]/75 hover:bg-white/50 hover:text-[#173D55]"
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <a
            href={`tel:${PHONE_TEL}`}
            onClick={() => setOpen(false)}
            className="mobile-nav-item mt-2 flex h-12 items-center justify-center gap-2 rounded-2xl bg-[#173D55] px-4 text-label font-semibold text-white transition-colors duration-200 hover:bg-[#173D55]/90"
          >
            <Phone className="size-4" strokeWidth={1.5} aria-hidden="true" />
            Appeler le cabinet
          </a>
        </nav>
      </div>
    </header>
  );
}
