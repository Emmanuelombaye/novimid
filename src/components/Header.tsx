"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { brand, navLinks } from "@/lib/content";
import type { MenuProgram } from "@/lib/menu";

export function Header({ programs = [] }: { programs?: MenuProgram[] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("nav-open", open);
    return () => document.body.classList.remove("nav-open");
  }, [open]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (pathname === "/start") return null;

  return (
    <>
      <header
        className="sticky top-0 z-50 border-b-[0.5px] border-mist bg-white"
        style={{ paddingTop: "env(safe-area-inset-top, 0px)" }}
      >
        <div className="shell relative z-20 flex h-14 items-center justify-between gap-3 sm:h-16">
          <Link
            href="/"
            className="inline-flex shrink-0 items-center gap-2.5"
            aria-label={`${brand.displayName} home`}
            onClick={() => setOpen(false)}
          >
            <span className="relative h-8 w-8 overflow-hidden rounded-[5px] sm:h-9 sm:w-9">
              <Image
                src="/brand/Novimid_ICON-DARK.svg"
                alt=""
                fill
                className="object-contain"
                priority
                sizes="36px"
              />
            </span>
            <span className="font-[family-name:var(--font-dm-sans)] text-[1.15rem] font-medium tracking-[-0.02em] text-midnight sm:text-[1.25rem]">
              {brand.displayName}
            </span>
          </Link>

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
            {navLinks.map((link) =>
              link.href === "/treatments" && programs.length ? (
                <div key={link.href} className="group/menu relative">
                  <Link
                    href={link.href}
                    aria-haspopup="true"
                    className={`inline-flex h-16 items-center gap-1.5 text-[14px] font-light transition-colors hover:text-sage ${
                      pathname.startsWith("/treatments") ? "text-sage" : "text-midnight"
                    }`}
                  >
                    {link.label}
                    <svg viewBox="0 0 12 12" className="h-2.5 w-2.5 transition-transform group-hover/menu:rotate-180 group-focus-within/menu:rotate-180" aria-hidden>
                      <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                    </svg>
                  </Link>
                  <div className="invisible absolute top-full left-1/2 z-30 w-[min(44rem,90vw)] -translate-x-1/2 translate-y-1 opacity-0 transition-all duration-200 group-hover/menu:visible group-hover/menu:translate-y-0 group-hover/menu:opacity-100 group-focus-within/menu:visible group-focus-within/menu:translate-y-0 group-focus-within/menu:opacity-100">
                    <div className="rounded-[20px] border-[0.5px] border-mist bg-white p-3 shadow-[0_24px_60px_-30px_rgba(44,58,53,0.45)]">
                      <div className="grid grid-cols-2 gap-2">
                        {programs.map((p) => (
                          <Link
                            key={p.href}
                            href={p.href}
                            className="flex items-center gap-4 rounded-[14px] p-2.5 transition-colors hover:bg-cloud"
                          >
                            <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-[12px] border-[0.5px] border-mist bg-cloud">
                              {p.art ? (
                                // eslint-disable-next-line @next/next/no-img-element
                                <img src={p.art} alt="" className="absolute inset-0 m-auto !h-[78%] !w-auto object-contain" />
                              ) : null}
                            </span>
                            <span>
                              <span className="block text-[15px] font-normal text-midnight">{p.name}</span>
                              <span className="block text-[12px] text-forest">
                                {p.category} · from {p.from}
                                {p.options > 1 ? ` · ${p.options} options` : ""}
                              </span>
                            </span>
                          </Link>
                        ))}
                      </div>
                      <Link
                        href="/treatments"
                        className="mt-2 flex items-center justify-between rounded-[14px] bg-cloud px-4 py-3 text-[13px] text-midnight transition-colors hover:text-sage"
                      >
                        Compare all treatments <span aria-hidden>→</span>
                      </Link>
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-[14px] font-light transition-colors hover:text-sage ${
                    pathname === link.href ? "text-sage" : "text-midnight"
                  }`}
                >
                  {link.label}
                </Link>
              ),
            )}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/start"
              className="inline-flex h-10 items-center justify-center rounded-[4px] bg-sage px-4 text-[13px] font-light text-white transition-colors hover:bg-sage-mid sm:h-11 sm:rounded-full sm:px-5 sm:text-[14px]"
            >
              Get started
            </Link>
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border-[0.5px] border-mist text-midnight transition-colors hover:bg-cloud lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              <span className="relative block h-4 w-4" aria-hidden>
                <span
                  className={`absolute left-0 block h-[1.5px] w-4 bg-midnight transition-transform duration-300 ${
                    open ? "top-[7px] rotate-45" : "top-[1px]"
                  }`}
                />
                <span
                  className={`absolute left-0 top-[7px] block h-[1.5px] w-4 bg-midnight transition-opacity duration-200 ${
                    open ? "opacity-0" : "opacity-100"
                  }`}
                />
                <span
                  className={`absolute left-0 block h-[1.5px] w-4 bg-midnight transition-transform duration-300 ${
                    open ? "top-[7px] -rotate-45" : "top-[13px]"
                  }`}
                />
              </span>
            </button>
          </div>
        </div>

        {open ? (
          <div
            id="mobile-nav"
            className="relative z-20 border-b-[0.5px] border-mist bg-white lg:hidden"
          >
            <nav className="shell flex flex-col py-3" aria-label="Mobile">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <div key={link.href}>
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`flex min-h-11 items-center px-1 text-[15px] font-light transition-colors ${
                      isActive ? "text-sage" : "text-midnight hover:text-sage"
                    }`}
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </Link>
                  {link.href === "/treatments" && programs.length ? (
                    <div className="mb-2 grid gap-1 pl-3">
                      {programs.map((p) => (
                        <Link
                          key={p.href}
                          href={p.href}
                          className="flex min-h-11 items-center justify-between rounded-[10px] px-2 text-[14px] font-light text-midnight hover:bg-cloud"
                          onClick={() => setOpen(false)}
                        >
                          <span>{p.name}</span>
                          <span className="text-[12px] text-forest">from {p.from}</span>
                        </Link>
                      ))}
                    </div>
                  ) : null}
                  </div>
                );
              })}

              <div className="mt-3 border-t-[0.5px] border-mist pt-3">
                <Link
                  href="/start"
                  className="flex h-11 w-full items-center justify-center rounded-full bg-sage text-[14px] font-light text-white"
                  onClick={() => setOpen(false)}
                >
                  Get started
                </Link>
              </div>
            </nav>
          </div>
        ) : null}
      </header>

      {open ? (
        <button
          type="button"
          className="fixed inset-0 z-40 bg-midnight/30 lg:hidden"
          style={{ top: "calc(3.5rem + env(safe-area-inset-top, 0px))" }}
          aria-label="Dismiss menu"
          onClick={() => setOpen(false)}
        />
      ) : null}
    </>
  );
}
