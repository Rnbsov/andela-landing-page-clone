"use client";

import React, { useState, useRef, useEffect } from "react";
import { cn } from "@/lib/utils";
import Image from "next/image";

interface DropdownItem {
  icon: React.ReactNode;
  title: string;
  description: string;
  href: string;
}

interface NavDropdown {
  label: string;
  items: DropdownItem[];
  ctaText?: string;
  ctaHref?: string;
}

const hireDropdownItems: DropdownItem[] = [
  {
    icon: <BuildersIcon />,
    title: "Builders",
    description: "AI Application Engineering",
    href: "/ai-engineers#builders",
  },
  {
    icon: <IntegratorsIcon />,
    title: "Integrators",
    description: "AI Systems Engineering",
    href: "/ai-engineers#integrators",
  },
  {
    icon: <ScalersIcon />,
    title: "Scalers",
    description: "AI Platform & Production Engineering",
    href: "/ai-engineers#scalers",
  },
];

const upskillDropdownItems: DropdownItem[] = [
  {
    icon: <SparkleIcon />,
    title: "Andela's AI curriculum",
    description: "Upskill your workforce to power AI in production.",
    href: "/ai-training#ai-curriculum",
  },
  {
    icon: <PeopleIcon />,
    title: "Why Andela for learning?",
    description: "Andela has trained 200K technologists since 2014.",
    href: "/ai-training#orgs-reskill",
  },
  {
    icon: <RefreshIcon />,
    title: "Andela's continuous learning framework",
    description: "Assess. Learn. Validate. Repeat.",
    href: "/ai-training#ltv",
  },
];

const talentDropdownItems: DropdownItem[] = [
  {
    icon: <PersonIcon />,
    title: "Talent experience",
    description: "Learn about building with Andela.",
    href: "/for-talent",
  },
  {
    icon: <AcademyIcon />,
    title: "AI Academy",
    description: "Level up your career with AI mastery.",
    href: "/ai-academy",
  },
  {
    icon: <HelpIcon />,
    title: "Help center",
    description: "How can we help you?",
    href: "https://help.andela.com/hc/en-us",
  },
];

const aboutDropdownItems: DropdownItem[] = [
  {
    icon: <LogoIcon />,
    title: "About us",
    description: "We connect brilliance with opportunity",
    href: "/about",
  },
  {
    icon: <TargetIcon />,
    title: "Why Andela?",
    description: "The human layer for enterprise AI",
    href: "/why-andela",
  },
  {
    icon: <MediaIcon />,
    title: "Press & media",
    description: "See Andela mentioned in the news",
    href: "/newsroom",
  },
];

const navDropdowns: NavDropdown[] = [
  { label: "Hire AI engineers", items: hireDropdownItems, ctaText: "Learn about our AI engineers", ctaHref: "/ai-engineers" },
  { label: "Upskill teams on AI", items: upskillDropdownItems, ctaText: "Explore all training programs", ctaHref: "/ai-training" },
  { label: "For talent", items: talentDropdownItems, ctaText: "Learn about building with Andela", ctaHref: "/for-talent" },
  { label: "About", items: aboutDropdownItems, ctaText: "Learn about Andela", ctaHref: "/about" },
];

export default function Navbar() {
  const [activeDropdown, setActiveDropdown] = useState<number | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const dropdownRefs = useRef<(HTMLDivElement | null)[]>([]);
  const loginRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      const target = event.target as Node;
      const isOutsideDropdowns = dropdownRefs.current.every(
        (ref) => !ref || !ref.contains(target)
      );
      const isOutsideLogin = !loginRef.current || !loginRef.current.contains(target);
      
      if (isOutsideDropdowns && isOutsideLogin) {
        setActiveDropdown(null);
        setLoginOpen(false);
      }
    }
    
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-[#E8EBEA]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[72px]">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2 flex-shrink-0">
            <Image
              src="/images/grow-logo.png"
              alt="GrowHR Logo"
              width={32}
              height={32}
              className="h-8 w-auto"
            />
            <span className="text-xl font-semibold text-[#10292C]">GrowHR</span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navDropdowns.map((dropdown, index) => (
              <div
                key={dropdown.label}
                ref={(el) => { dropdownRefs.current[index] = el; }}
                className="relative"
                onMouseEnter={() => setActiveDropdown(index)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button
                  className={cn(
                    "flex items-center gap-1 px-3 py-2 text-sm font-medium text-[#10292C] hover:text-[#338632] transition-colors",
                    activeDropdown === index && "text-[#338632]"
                  )}
                >
                  {dropdown.label}
                  <svg
                    className={cn(
                      "w-4 h-4 transition-transform",
                      activeDropdown === index && "rotate-180"
                    )}
                    viewBox="0 0 20 20"
                    fill="none"
                  >
                    <path
                      d="M13.825 7.16016L10 10.9768L6.175 7.16016L5 8.33516L10 13.3352L15 8.33516L13.825 7.16016Z"
                      fill="currentColor"
                    />
                  </svg>
                </button>

                {/* Dropdown Menu */}
                {activeDropdown === index && (
                  <div className="absolute top-full left-0 pt-2 w-[480px]">
                    <div className="bg-white rounded-xl shadow-lg border border-[#E8EBEA] p-6">
                      <div className="space-y-3">
                        {dropdown.items.map((item) => (
                          <a
                            key={item.title}
                            href={item.href}
                            className="flex items-start gap-3 p-3 rounded-lg hover:bg-[#F5F7F6] transition-colors group"
                          >
                            <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-[#F5F7F6] flex items-center justify-center text-[#717A7E] group-hover:bg-[#10292C] group-hover:text-white transition-colors">
                              {item.icon}
                            </div>
                            <div>
                              <div className="font-medium text-[#10292C] text-sm">
                                {item.title}
                              </div>
                              <p className="text-xs text-[#717A7E] mt-0.5">
                                {item.description}
                              </p>
                            </div>
                          </a>
                        ))}
                      </div>
                      {dropdown.ctaText && (
                        <div className="mt-4 pt-4 border-t border-[#E8EBEA]">
                          <a
                            href={dropdown.ctaHref}
                            className="inline-flex items-center gap-1 text-sm font-medium text-[#338632] hover:underline"
                          >
                            {dropdown.ctaText}
                            <svg width="16" height="16" viewBox="0 0 18 18" fill="none">
                              <path
                                d="M9 3L7.9425 4.0575L12.1275 8.25H3V9.75H12.1275L7.9425 13.9425L9 15L15 9L9 3Z"
                                fill="currentColor"
                              />
                            </svg>
                          </a>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Right Side Actions */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Login Dropdown */}
            <div ref={loginRef} className="relative">
              <button
                onClick={() => setLoginOpen(!loginOpen)}
                className={cn(
                  "flex items-center gap-2 px-4 py-2.5 text-sm font-medium border rounded-lg transition-colors",
                  loginOpen
                    ? "bg-[#10292C] text-white border-[#10292C]"
                    : "bg-white text-[#10292C] border-[#E8EBEA] hover:border-[#10292C]"
                )}
              >
                Login
                <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
                  <path
                    d="M9.9987 3.33594L8.8237 4.51094L13.4737 9.16927H3.33203V10.8359H13.4737L8.8237 15.4943L9.9987 16.6693L16.6654 10.0026L9.9987 3.33594Z"
                    fill="currentColor"
                  />
                </svg>
              </button>
              
              {loginOpen && (
                <div className="absolute top-full right-0 pt-2 w-[280px]">
                  <div className="bg-white rounded-xl shadow-lg border border-[#E8EBEA] p-4">
                    <div className="space-y-2">
                      <a href="https://client.andela.com/sign-in" target="_blank" className="flex items-center gap-3 p-3 rounded-lg hover:bg-[#F5F7F6] transition-colors">
                        <div className="w-8 h-8 rounded-lg bg-[#F5F7F6] flex items-center justify-center text-[#717A7E]">
                          <ClientIcon />
                        </div>
                        <div>
                          <div className="font-medium text-[#10292C] text-sm">For client</div>
                          <div className="text-xs text-[#717A7E]">Manage your hires</div>
                        </div>
                      </a>
                      <a href="https://talent.andela.com/" target="_blank" className="flex items-center gap-3 p-3 rounded-lg hover:bg-[#F5F7F6] transition-colors">
                        <div className="w-8 h-8 rounded-lg bg-[#F5F7F6] flex items-center justify-center text-[#717A7E]">
                          <TalentIcon />
                        </div>
                        <div>
                          <div className="font-medium text-[#10292C] text-sm">Login for talent</div>
                          <div className="text-xs text-[#717A7E]">Find your next opportunity.</div>
                        </div>
                      </a>
                      <a href="https://payroll.andela.com" target="_blank" className="flex items-center gap-3 p-3 rounded-lg hover:bg-[#F5F7F6] transition-colors">
                        <div className="w-8 h-8 rounded-lg bg-[#F5F7F6] flex items-center justify-center text-[#717A7E]">
                          <PayIcon />
                        </div>
                        <div>
                          <div className="font-medium text-[#10292C] text-sm">Andela pay</div>
                          <div className="text-xs text-[#717A7E]">Track and manage your payouts.</div>
                        </div>
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* CTA Button */}
            <a
              href="/discovery-call"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#10292C] text-white text-sm font-medium rounded-lg hover:bg-[#1a3a3d] transition-colors"
            >
              Book a discovery call
              <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
                <path
                  d="M9.9987 3.33594L8.8237 4.51094L13.4737 9.16927H3.33203V10.8359H13.4737L8.8237 15.4943L9.9987 16.6693L16.6654 10.0026L9.9987 3.33594Z"
                  fill="currentColor"
                />
              </svg>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-[#10292C]"
          >
            <div className="w-6 flex flex-col gap-1.5">
              <span className={cn("block h-0.5 bg-current transition-transform", mobileMenuOpen && "rotate-45 translate-y-2")} />
              <span className={cn("block h-0.5 bg-current transition-opacity", mobileMenuOpen && "opacity-0")} />
              <span className={cn("block h-0.5 bg-current transition-transform", mobileMenuOpen && "-rotate-45 -translate-y-2")} />
            </div>
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-[#E8EBEA]">
            <div className="space-y-4">
              {navDropdowns.map((dropdown) => (
                <div key={dropdown.label} className="space-y-2">
                  <div className="font-medium text-[#10292C] px-2">{dropdown.label}</div>
                  <div className="space-y-1 pl-4">
                    {dropdown.items.map((item) => (
                      <a
                        key={item.title}
                        href={item.href}
                        className="block py-2 text-sm text-[#717A7E] hover:text-[#338632]"
                      >
                        {item.title}
                      </a>
                    ))}
                  </div>
                </div>
              ))}
              <div className="pt-4 space-y-3">
                <a
                  href="/discovery-call"
                  className="block w-full text-center px-5 py-2.5 bg-[#10292C] text-white text-sm font-medium rounded-lg"
                >
                  Book a discovery call
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

// Icon Components
function BuildersIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path d="M7.77031 6.76047L6.23031 5.48047L0.820312 12.0005L6.23031 18.5205L7.77031 17.2405L3.42031 12.0005L7.77031 6.76047ZM7.00031 13.0005H9.00031V11.0005H7.00031V13.0005ZM17.0003 11.0005H15.0003V13.0005H17.0003V11.0005ZM11.0003 13.0005H13.0003V11.0005H11.0003V13.0005ZM17.7703 5.48047L16.2303 6.76047L20.5803 12.0005L16.2303 17.2405L17.7703 18.5205L23.1803 12.0005L17.7703 5.48047Z" fill="currentColor"/>
    </svg>
  );
}

function IntegratorsIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path d="M2 20H22V16H2V20ZM4 17H6V19H4V17ZM2 4V8H22V4H2ZM6 7H4V5H6V7ZM2 14H22V10H2V14ZM4 11H6V13H4V11Z" fill="currentColor"/>
    </svg>
  );
}

function ScalersIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4C9.11 4 6.6 5.64 5.35 8.04C2.34 8.36 0 10.91 0 14C0 17.31 2.69 20 6 20H19C21.76 20 24 17.76 24 15C24 12.36 21.95 10.22 19.35 10.04ZM19 18H6C3.79 18 2 16.21 2 14C2 11.95 3.53 10.24 5.56 10.03L6.63 9.92L7.13 8.97C8.08 7.14 9.94 6 12 6C14.62 6 16.88 7.86 17.39 10.43L17.69 11.93L19.22 12.04C20.78 12.14 22 13.45 22 15C22 16.65 20.65 18 19 18ZM10 14.18L7.91 12.09L6.5 13.5L10 17L16.01 10.99L14.6 9.58L10 14.18Z" fill="currentColor"/>
    </svg>
  );
}

function SparkleIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path fillRule="evenodd" clipRule="evenodd" d="M11.9997 16.0033C11.9997 13.7933 13.7913 12.0017 16.0014 12.0017C13.7913 12.0017 11.9997 10.2101 11.9997 8C11.9997 10.2101 10.2081 12.0017 7.99805 12.0017C10.2081 12.0017 11.9997 13.7933 11.9997 16.0033Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M21.0036 11.9998C21.0036 16.9725 16.9725 21.0036 11.9998 21.0036C7.02721 21.0036 2.99609 16.9725 2.99609 11.9998C2.99609 7.02721 7.02721 2.99609 11.9998 2.99609" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path fillRule="evenodd" clipRule="evenodd" d="M19.0032 7.99859C19.0032 6.34105 20.3469 4.99734 22.0045 4.99734C20.3469 4.99734 19.0032 3.65364 19.0032 1.99609C19.0032 3.65364 17.6595 4.99734 16.002 4.99734C17.6595 4.99734 19.0032 6.34105 19.0032 7.99859Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function PeopleIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path d="M9 13.75C6.66 13.75 2 14.92 2 17.25V19H16V17.25C16 14.92 11.34 13.75 9 13.75ZM4.34 17C5.18 16.42 7.21 15.75 9 15.75C10.79 15.75 12.82 16.42 13.66 17H4.34ZM9 12C10.93 12 12.5 10.43 12.5 8.5C12.5 6.57 10.93 5 9 5C7.07 5 5.5 6.57 5.5 8.5C5.5 10.43 7.07 12 9 12ZM9 7C9.83 7 10.5 7.67 10.5 8.5C10.5 9.33 9.83 10 9 10C8.17 10 7.5 9.33 7.5 8.5C7.5 7.67 8.17 7 9 7ZM16.04 13.81C17.2 14.65 18 15.77 18 17.25V19H22V17.25C22 15.23 18.5 14.08 16.04 13.81ZM15 12C16.93 12 18.5 10.43 18.5 8.5C18.5 6.57 16.93 5 15 5C14.46 5 13.96 5.13 13.5 5.35C14.13 6.24 14.5 7.33 14.5 8.5C14.5 9.67 14.13 10.76 13.5 11.65C13.96 11.87 14.46 12 15 12Z" fill="currentColor"/>
    </svg>
  );
}

function RefreshIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path d="M12 6C13.1 6 14 6.9 14 8C14 9.1 13.1 10 12 10C10.9 10 10 9.1 10 8C10 6.9 10.9 6 12 6ZM12 16C14.7 16 17.8 17.29 18 18H6C6.23 17.28 9.31 16 12 16ZM12 4C9.79 4 8 5.79 8 8C8 10.21 9.79 12 12 12C14.21 12 16 10.21 16 8C16 5.79 14.21 4 12 4ZM12 14C9.33 14 4 15.34 4 18V20H20V18C20 15.34 14.67 14 12 14Z" fill="currentColor"/>
    </svg>
  );
}

function PersonIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path d="M12 6C13.1 6 14 6.9 14 8C14 9.1 13.1 10 12 10C10.9 10 10 9.1 10 8C10 6.9 10.9 6 12 6ZM12 16C14.7 16 17.8 17.29 18 18H6C6.23 17.28 9.31 16 12 16ZM12 4C9.79 4 8 5.79 8 8C8 10.21 9.79 12 12 12C14.21 12 16 10.21 16 8C16 5.79 14.21 4 12 4ZM12 14C9.33 14 4 15.34 4 18V20H20V18C20 15.34 14.67 14 12 14Z" fill="currentColor"/>
    </svg>
  );
}

function AcademyIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path fillRule="evenodd" clipRule="evenodd" d="M20 21H4C2.895 21 2 20.105 2 19V5C2 3.895 2.895 3 4 3H20C21.105 3 22 3.895 22 5V19C22 20.105 21.105 21 20 21Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M2 8H22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M12.7797 11L11.2197 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M15.25 12.75L17 14.5L15.25 16.25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M8.75 16.25L7 14.5L8.75 12.75" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function HelpIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path d="M11 18H13V16H11V18ZM12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 20C7.59 20 4 16.41 4 12C4 7.59 7.59 4 12 4C16.41 4 20 7.59 20 12C20 16.41 16.41 20 12 20ZM12 6C9.79 6 8 7.79 8 10H10C10 8.9 10.9 8 12 8C13.1 8 14 8.9 14 10C14 12 11 11.75 11 15H13C13 12.75 16 12.5 16 10C16 7.79 14.21 6 12 6Z" fill="currentColor"/>
    </svg>
  );
}

function LogoIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 21 23" fill="none">
      <path d="M19.1405 4.39502L19.1313 4.38579L19.011 4.31192L18.9833 4.29346L12.489 0.553994L12.378 0.489362C11.8229 0.175431 11.1846 0 10.5 0C9.81542 0 9.17709 0.175431 8.63128 0.489362L8.53877 0.544761L8.51101 0.563227L1.97974 4.32116L1.85022 4.39502H1.84097C0.740088 5.06905 0 6.28784 0 7.67282V15.3364C0 16.7306 0.740088 17.9402 1.85022 18.6142L1.93348 18.6604L8.58502 22.4922C9.14934 22.8153 9.79692 23 10.5 23C11.1938 23 11.8507 22.8153 12.415 22.4922L19.0573 18.6604L19.0758 18.6511C20.2229 17.9864 21 16.7491 21 15.3272V7.66359C20.9907 6.2786 20.2507 5.05981 19.1405 4.39502ZM19.4273 11.6154H19.3903C14.552 11.6339 10.611 15.5857 10.611 20.4147C10.611 20.4793 10.5555 20.5255 10.5 20.5255C10.4352 20.5255 10.389 20.4701 10.389 20.4147V20.3778C10.3705 15.5488 6.41101 11.6154 1.57269 11.6154C1.50793 11.6154 1.46167 11.56 1.46167 11.5046C1.46167 11.44 1.51718 11.3938 1.57269 11.3938H1.60969C6.44802 11.3753 10.389 7.42352 10.389 2.59454C10.389 2.52991 10.4445 2.48374 10.5 2.48374C10.5648 2.48374 10.611 2.53914 10.611 2.59454C10.611 7.44199 14.5612 11.3938 19.4273 11.3938C19.4921 11.3938 19.5383 11.4492 19.5383 11.5046C19.5476 11.5693 19.4921 11.6154 19.4273 11.6154Z" fill="currentColor"/>
    </svg>
  );
}

function TargetIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path d="M9.49844 7.33203L4.95243 7.68205L3.00977 9.62472C4.22688 10.348 5.39783 11.146 6.51614 12.0142C8.55882 13.61 10.3987 15.4495 11.9946 17.4922C12.865 18.6088 13.6631 19.7804 14.384 20.999L16.3267 19.0563L16.6862 14.5099" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M6.23532 12.5785C7.20006 10.4666 8.46303 8.50393 9.98501 6.7505C9.98501 6.7505 15.0649 1.3401 20.4752 3.51589C22.651 8.79022 17.2406 13.9966 17.2406 13.9966C15.485 15.5157 13.5228 16.7775 11.4126 17.7453C10.7374 18.1059 10.0197 18.3808 9.27596 18.5621L5.39062 14.6767C5.62121 13.9578 5.90327 13.2565 6.23532 12.5785Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M13.7833 11.7228C14.5772 11.7228 15.2208 11.0792 15.2208 10.2853C15.2208 9.49128 14.5772 8.84766 13.7833 8.84766C12.9893 8.84766 12.3457 9.49128 12.3457 10.2853C12.3457 11.0792 12.9893 11.7228 13.7833 11.7228Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M14.2764 4.12891L19.8907 9.74321" stroke="#717A7E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M3.60352 17.8125L5.94446 20.1437" stroke="#717A7E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function MediaIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path d="M9 10V18L16 14L9 10ZM21 6H13.42L16.71 2.71L16 2L12 6H11.97L7.97 2L7.28 2.71L10.56 6H3C1.9 6 1 6.9 1 8V20C1 21.1 1.9 22 3 22H21C22.1 22 23 21.1 23 20V8C23 6.9 22.1 6 21 6ZM21 20H3V8H21V20Z" fill="currentColor"/>
    </svg>
  );
}

function ClientIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 18 18" fill="none">
      <path d="M16 2V16H2V2H16ZM16 0H2C0.89 0 0 0.9 0 2V16C0 17.1 0.89 18 2 18H16C17.1 18 18 17.1 18 16V2C18 0.9 17.1 0 16 0ZM9 9C7.35 9 6 7.65 6 6C6 4.35 7.35 3 9 3C10.65 3 12 4.35 12 6C12 7.65 10.65 9 9 9ZM9 5C8.45 5 8 5.45 8 6C8 6.55 8.45 7 9 7C9.55 7 10 6.55 10 6C10 5.45 9.55 5 9 5ZM15 15H3V13.47C3 10.97 6.97 9.89 9 9.89C11.03 9.89 15 10.97 15 13.47V15ZM5.31 13H12.69C12 12.44 10.31 11.88 9 11.88C7.69 11.88 5.99 12.44 5.31 13Z" fill="currentColor"/>
    </svg>
  );
}

function TalentIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
      <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM7.07 18.28C7.5 17.38 10.12 16.5 12 16.5C13.88 16.5 16.51 17.38 16.93 18.28C15.57 19.36 13.86 20 12 20C10.14 20 8.43 19.36 7.07 18.28ZM18.36 16.83C16.93 15.09 13.46 14.5 12 14.5C10.54 14.5 7.07 15.09 5.64 16.83C4.62 15.49 4 13.82 4 12C4 7.59 7.59 4 12 4C16.41 4 20 7.59 20 12C20 13.82 19.38 15.49 18.36 16.83ZM12 6C10.06 6 8.5 7.56 8.5 9.5C8.5 11.44 10.06 13 12 13C13.94 13 15.5 11.44 15.5 9.5C15.5 7.56 13.94 6 12 6ZM12 11C11.17 11 10.5 10.33 10.5 9.5C10.5 8.67 11.17 8 12 8C12.83 8 13.5 8.67 13.5 9.5C13.5 10.33 12.83 11 12 11Z" fill="currentColor"/>
    </svg>
  );
}

function PayIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
      <path d="M21 7.28V5C21 3.9 20.1 3 19 3H5C3.89 3 3 3.9 3 5V19C3 20.1 3.89 21 5 21H19C20.1 21 21 20.1 21 19V16.72C21.59 16.37 22 15.74 22 15V9C22 8.26 21.59 7.63 21 7.28ZM20 9V15H13V9H20ZM5 19V5H19V7H13C11.9 7 11 7.9 11 9V15C11 16.1 11.9 17 13 17H19V19H5Z" fill="currentColor"/>
      <path d="M16 13.5C16.8284 13.5 17.5 12.8284 17.5 12C17.5 11.1716 16.8284 10.5 16 10.5C15.1716 10.5 14.5 11.1716 14.5 12C14.5 12.8284 15.1716 13.5 16 13.5Z" fill="currentColor"/>
    </svg>
  );
}
