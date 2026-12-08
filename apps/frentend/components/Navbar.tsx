"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Award,
  ChevronDown,
  Info,
  IndianRupee,
  Phone,
  Stethoscope,
  Users,
  X,
  Home as HomeIcon,
} from "lucide-react";
import BookConsultationButton from "./BookConsultationButton";

interface NavItem {
  label: string;
  href: string;
  hasDropdown?: boolean;
  dropdown?: { label: string; href: string }[];
}

const servicesPart1 = [
  { label: "All Services Overview", href: "/services" },
  { label: "FUT Hair Transplant", href: "/services/fut" },
  { label: "FUE Hair Transplant", href: "/services/fue" },
  { label: "Realdense Hair Transplant", href: "/services/qht" },
  { label: "Ultra dense Transplant", href: "/services/ultradense" },
  { label: "Crown Hair Transplant", href: "/services/crown_hair" },

];

const servicesPart2 = [
  { label: "Hair Transplant for Men", href: "/services/hairmen" },
  { label: "Female Hair Transplant", href: "/services/female" },
  { label: "Custom Hairline Transplant", href: "/services/customhair" },
  { label: "Hair repair", href: "/services/hairrepair" },
  { label: "No shave", href: "/services/noshave" },
];

const navLinks: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Results", href: "/results" },
  {
    label: "Services",
    href: "/services",
    hasDropdown: true,
    dropdown: [...servicesPart1, ...servicesPart2],
  },
  { label: "Treatment cost", href: "/treatment-cost" },
  { label: "Our doctors", href: "/our-doctors" },
  { label: "About", href: "/about" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 15);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileOpen(false);
        setMobileServicesOpen(false);
      }
    };

    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  const getMobileIcon = (label: string) => {
    switch (label) {
      case "Home":
        return <HomeIcon className="w-4 h-4" aria-hidden="true" />;
      case "Results":
        return <Award className="w-4 h-4" aria-hidden="true" />;
      case "Services":
        return <Stethoscope className="w-4 h-4" aria-hidden="true" />;
      case "Treatment cost":
        return <IndianRupee className="w-4 h-4" aria-hidden="true" />;
      case "Our doctors":
        return <Users className="w-4 h-4" aria-hidden="true" />;
      case "About":
        return <Info className="w-4 h-4" aria-hidden="true" />;
      default:
        return <HomeIcon className="w-4 h-4" aria-hidden="true" />;
    }
  };

  const onDropdownEnter = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setServicesOpen(true);
  };

  const onDropdownLeave = () => {
    closeTimer.current = setTimeout(() => setServicesOpen(false), 140);
  };

  const isLinkActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <>
    <header
      className={`w-full fixed top-0 left-0 right-0 z-50 transition-all duration-300 py-2.5 sm:py-3.5 ${scrolled
        ? "bg-white/85 backdrop-blur-md shadow-[0_4px_20px_rgba(3,30,80,0.06)]"
        : "bg-transparent"
        }`}
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="shrink-0 flex items-center transition-transform duration-200 hover:scale-[1.02]"
          aria-label="Realdense Home"
        >
          <Image
            src="/images/brand/logo.webp"
            alt="Realdense Hair Restoration Clinic"
            width={160}
            height={46}
            className="w-auto h-[38px] sm:h-[44px] lg:h-[48px] object-contain"
            priority
          />
        </Link>

        {/* Desktop Navigation */}
        <nav
          className="hidden lg:flex items-center gap-1.5 bg-[#EBF8FF]/95 backdrop-blur-xs border border-[#d6ecfb] rounded-full px-2 py-1 shadow-[0_2px_8px_rgba(3,30,80,0.03)]"
          aria-label="Main navigation"
        >
          {navLinks.map((item) => {
            const active = isLinkActive(item.href);

            if (item.hasDropdown) {
              return (
                <div
                  key={item.label}
                  className="relative flex items-center"
                  onMouseEnter={onDropdownEnter}
                  onMouseLeave={onDropdownLeave}
                >
                  <Link
                    href={item.href}
                    className={`group relative flex items-center gap-1 px-4 py-1.5 rounded-full text-[14px] font-semibold text-[#031E50] transition-all duration-200 select-none ${active
                      ? "bg-[rgba(62,184,247,0.32)] shadow-[0px_2px_4px_rgba(0,0,0,0.12),inset_0px_1px_4px_rgba(0,75,214,0.35)]"
                      : "hover:bg-[rgba(62,184,247,0.14)] hover:text-[#00A3FF]"
                      }`}
                    aria-expanded={servicesOpen}
                    aria-haspopup="true"
                    onClick={() => setServicesOpen(false)}
                  >
                    <span>{item.label}</span>

                    <svg
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${servicesOpen
                        ? "rotate-180 text-[#00A3FF]"
                        : "text-[#031E50]/70"
                        }`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2.5}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>

                    {/* Animated underline on hover */}
                    <span className="absolute bottom-0 left-4 right-4 h-[2px] origin-left scale-x-0 bg-[#00A3FF] transition-transform duration-200 group-hover:scale-x-100" />
                  </Link>

                  {/* Dropdown panel (Broken in 2 parts) */}
                  <div
                    className={`absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[510px] bg-white rounded-2xl shadow-[0_12px_40px_rgba(3,30,80,0.14)] border border-[#d6ecfb] p-3.5 transition-all duration-200 origin-top ${servicesOpen
                      ? "opacity-100 scale-100 translate-y-0 pointer-events-auto"
                      : "opacity-0 scale-95 -translate-y-2 pointer-events-none"
                      }`}
                    role="menu"
                  >
                    <div className="absolute -top-[5px] left-1/2 -translate-x-1/2 w-2.5 h-2.5 bg-white border-l border-t border-[#d6ecfb] rotate-45" />

                    <div className="grid grid-cols-2 gap-3 divide-x divide-[#e2effa]">
                      {/* Part 1 */}
                      <div className="flex flex-col gap-0.5 pr-1">
                        <span className="px-3 pt-0.5 pb-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#00A3FF]">
                          Procedures
                        </span>
                        {servicesPart1.map((subItem) => (
                          <Link
                            key={subItem.label}
                            href={subItem.href}
                            role="menuitem"
                            className="flex items-center gap-2 px-3 py-2 rounded-xl text-[13px] font-semibold text-[#031E50] hover:bg-[#EBF8FF] hover:text-[#00A3FF] transition-colors"
                            onClick={() => setServicesOpen(false)}
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-[#00A3FF] shrink-0" />
                            <span className="truncate">{subItem.label}</span>
                          </Link>
                        ))}
                      </div>

                      {/* Part 2 */}
                      <div className="flex flex-col gap-0.5 pl-3">
                        <span className="px-3 pt-0.5 pb-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#00A3FF]">
                          Specialized
                        </span>
                        {servicesPart2.map((subItem) => (
                          <Link
                            key={subItem.label}
                            href={subItem.href}
                            role="menuitem"
                            className="flex items-center gap-2 px-3 py-2 rounded-xl text-[13px] font-semibold text-[#031E50] hover:bg-[#EBF8FF] hover:text-[#00A3FF] transition-colors"
                            onClick={() => setServicesOpen(false)}
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-[#00A3FF] shrink-0" />
                            <span className="truncate">{subItem.label}</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <Link
                key={item.label}
                href={item.href}
                className={`group relative flex items-center px-4 py-1.5 rounded-full text-[14px] font-semibold text-[#031E50] transition-all duration-200 select-none ${active
                  ? "bg-[rgba(62,184,247,0.32)] shadow-[0px_2px_4px_rgba(0,0,0,0.12),inset_0px_1px_4px_rgba(0,75,214,0.35)]"
                  : "hover:bg-[rgba(62,184,247,0.14)] hover:text-[#00A3FF]"
                  }`}
              >
                {item.label}

                {/* Animated underline on hover */}
                <span className="absolute bottom-0 left-4 right-4 h-[2px] origin-left scale-x-0 bg-[#00A3FF] transition-transform duration-200 group-hover:scale-x-100" />
              </Link>
            );
          })}
        </nav>

        {/* Mobile Hamburger */}
        <button
          type="button"
          className="lg:hidden relative flex h-11 w-11 items-center justify-center rounded-xl border border-[#d6ecfb] bg-white/90 text-[#001e56] shadow-[0_2px_10px_rgba(3,30,80,0.08)] transition-all hover:bg-[#EBF8FF] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0cb0f2] cursor-pointer"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-sidebar-drawer"
        >
          {mobileOpen ? (
            <X className="w-5 h-5 text-[#001e56]" aria-hidden="true" />
          ) : (
            <svg
              width="20"
              height="16"
              viewBox="0 0 21 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M1 8H20M1 1H20M10.5 15H15.25H20"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                stroke="#001e56"
              />
            </svg>
          )}
        </button>
      </div>
    </header>

      {/* Mobile Slide-Over Sidebar Drawer */}
      <div
        className={`lg:hidden fixed inset-0 z-[70] transition-opacity duration-300 ${mobileOpen
          ? "opacity-100 pointer-events-auto"
          : "opacity-0 pointer-events-none"
          }`}
        aria-hidden={!mobileOpen}
      >
        {/* Backdrop */}
        <div
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 bg-[#001e56]/45 backdrop-blur-[2px]"
          aria-hidden="true"
        />

        {/* Slide-Over Panel */}
        <aside
          id="mobile-sidebar-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className={`fixed top-0 right-0 bottom-0 flex w-[86vw] max-w-[360px] flex-col rounded-l-[26px] border-l border-[#cceafe] bg-white shadow-[-16px_0_48px_rgba(0,30,86,0.2)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${mobileOpen
            ? "translate-x-0"
            : "translate-x-full"
            }`}
        >
          {/* Sidebar Brand Header */}
          <div className="flex items-center justify-between gap-3 border-b border-[#e2effa] bg-[#f4faff] px-5 py-4 rounded-tl-[26px]">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0cb0f2] rounded-lg"
              aria-label="Realdense Home"
            >
              <Image
                src="/images/brand/logo.webp"
                alt="Realdense Hair Restoration Clinic"
                width={136}
                height={38}
                className="h-[34px] w-auto object-contain"
              />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation sidebar"
              className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#d6ecfb] bg-white text-[#001e56] shadow-xs transition-colors hover:bg-[#e9f4fd] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0cb0f2]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {/* Scrollable Navigation Links */}
          <nav
            className="flex-1 overflow-y-auto px-4 py-4 space-y-1.5"
            aria-label="Mobile navigation links"
          >
            <p className="px-2 pb-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#0369a1]">
              Menu
            </p>

            {navLinks.map((item) => {
              const active = isLinkActive(item.href);

              if (item.hasDropdown) {
                return (
                  <div key={item.label} className="w-full space-y-1.5">
                    <div
                      className={`flex min-h-[48px] w-full items-center justify-between gap-2 rounded-2xl border px-3 py-2 transition-all ${active
                        ? "border-[#b6e0fc] bg-[#e9f4fd] text-[#001e56]"
                        : "border-transparent bg-white text-[#031E50] hover:border-[#e2effa] hover:bg-[#f6fbff]"
                        }`}
                    >
                      <Link
                        href={item.href}
                        className="flex flex-1 items-center gap-3 text-[14.5px] font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0cb0f2] rounded-lg"
                        onClick={() => {
                          setMobileOpen(false);
                          setMobileServicesOpen(false);
                        }}
                      >
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors ${active
                            ? "bg-[#001e56] text-white"
                            : "bg-[#e9f4fd] text-[#0369a1]"
                            }`}
                        >
                          {getMobileIcon(item.label)}
                        </span>
                        <span className="truncate">{item.label}</span>
                      </Link>

                      <button
                        type="button"
                        className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl text-[#001e56] transition-colors hover:bg-[#dceefa] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0cb0f2]"
                        onClick={(e) => {
                          e.stopPropagation();
                          setMobileServicesOpen(!mobileServicesOpen);
                        }}
                        aria-label="Toggle services menu"
                        aria-expanded={mobileServicesOpen}
                      >
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-200 ${mobileServicesOpen ? "rotate-180 text-[#0369a1]" : ""
                            }`}
                          aria-hidden="true"
                        />
                      </button>
                    </div>

                    <div
                      className={`overflow-hidden transition-all duration-300 ${mobileServicesOpen
                        ? "max-h-[680px] opacity-100"
                        : "max-h-0 opacity-0"
                        }`}
                    >
                      <div className="rounded-2xl border border-[#dceefa] bg-[#f8fbff] p-3 space-y-3">
                        {/* Part 1 */}
                        <div className="flex flex-col gap-0.5">
                          <span className="px-2.5 pb-1 text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#0369a1]">
                            Procedures
                          </span>
                          {servicesPart1.map((subItem) => {
                            const subActive = pathname === subItem.href;
                            return (
                              <Link
                                key={subItem.label}
                                href={subItem.href}
                                className={`flex min-h-[38px] items-center gap-2.5 rounded-xl px-2.5 py-1.5 text-[13px] transition-colors ${subActive
                                  ? "bg-[#e9f4fd] font-bold text-[#001e56]"
                                  : "font-medium text-[#031E50]/85 hover:bg-white hover:text-[#001e56]"
                                  }`}
                                onClick={() => {
                                  setMobileOpen(false);
                                  setMobileServicesOpen(false);
                                }}
                              >
                                <span
                                  className={`h-1.5 w-1.5 shrink-0 rounded-full ${subActive ? "bg-[#001e56]" : "bg-[#0cb0f2]"
                                    }`}
                                  aria-hidden="true"
                                />
                                <span className="truncate">{subItem.label}</span>
                              </Link>
                            );
                          })}
                        </div>

                        {/* Part 2 */}
                        <div className="flex flex-col gap-0.5 border-t border-[#e2effa] pt-2.5">
                          <span className="px-2.5 pb-1 text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#0369a1]">
                            Specialized
                          </span>
                          {servicesPart2.map((subItem) => {
                            const subActive = pathname === subItem.href;
                            return (
                              <Link
                                key={subItem.label}
                                href={subItem.href}
                                className={`flex min-h-[38px] items-center gap-2.5 rounded-xl px-2.5 py-1.5 text-[13px] transition-colors ${subActive
                                  ? "bg-[#e9f4fd] font-bold text-[#001e56]"
                                  : "font-medium text-[#031E50]/85 hover:bg-white hover:text-[#001e56]"
                                  }`}
                                onClick={() => {
                                  setMobileOpen(false);
                                  setMobileServicesOpen(false);
                                }}
                              >
                                <span
                                  className={`h-1.5 w-1.5 shrink-0 rounded-full ${subActive ? "bg-[#001e56]" : "bg-[#0cb0f2]"
                                    }`}
                                  aria-hidden="true"
                                />
                                <span className="truncate">{subItem.label}</span>
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`flex min-h-[48px] items-center justify-between gap-3 rounded-2xl border px-3 py-2 text-[14.5px] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0cb0f2] ${active
                    ? "border-[#b6e0fc] bg-[#e9f4fd] font-bold text-[#001e56]"
                    : "border-transparent bg-white font-semibold text-[#031E50] hover:border-[#e2effa] hover:bg-[#f6fbff]"
                    }`}
                  onClick={() => setMobileOpen(false)}
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors ${active
                        ? "bg-[#001e56] text-white"
                        : "bg-[#e9f4fd] text-[#0369a1]"
                        }`}
                    >
                      {getMobileIcon(item.label)}
                    </span>
                    <span className="truncate">{item.label}</span>
                  </span>

                  {active && (
                    <span
                      className="h-2 w-2 shrink-0 rounded-full bg-[#0cb0f2]"
                      aria-hidden="true"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Bottom Clinic Contact & Primary CTA */}
          <div className="border-t border-[#e2effa] bg-[#f4faff] px-5 py-4 space-y-3">
            <a
              href="tel:+919876543210"
              className="flex items-center gap-3 rounded-2xl border border-[#d6ecfb] bg-white px-3.5 py-2.5 text-left transition-colors hover:border-[#0cb0f2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0cb0f2]"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#e9f4fd] text-[#001e56]">
                <Phone className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-[13.5px] font-bold text-[#001e56]">
                  +91 98765 43210
                </span>
                <span className="block text-[11.5px] text-slate-600">
                  Mon - Sat, 9:00 AM - 7:00 PM
                </span>
              </span>
            </a>

            <BookConsultationButton
              href="/#inquiry"
              onClick={() => setMobileOpen(false)}
              className="w-full justify-center rounded-xl py-3.5 text-[14.5px] shadow-[0_8px_22px_rgba(0,30,86,0.22)]"
            />
          </div>
        </aside>
      </div>
    </>
  );
}