"use client";

import Link from "next/link";
import { useState } from "react";
import { APP_NAME } from "@/lib/config";
import { useDismissableDetails } from "@/lib/useDismissableDetails";
import { PixelArtBobbin } from "./PixelArtBobbin";
import { SignedInSwitch } from "./SignedInSwitch";

const INNER = "mx-auto w-full max-w-6xl";

const LINKS = [
  { href: "/#how", label: "How it works" },
  { href: "/#bobbin", label: "Meet Bobbin" },
  { href: "/about", label: "About", page: "about" as const },
];

function MenuIcon({ open }: { open: boolean }) {
  return (
    <span className="flex h-5 w-5 flex-col justify-center gap-[3px]" aria-hidden="true">
      <span className={`block h-[3px] w-5 bg-line transition-transform ${open ? "translate-y-[6px] rotate-45" : ""}`} />
      <span className={`block h-[3px] w-5 bg-line transition-opacity ${open ? "opacity-0" : ""}`} />
      <span className={`block h-[3px] w-5 bg-line transition-transform ${open ? "-translate-y-[6px] -rotate-45" : ""}`} />
    </span>
  );
}

export function LandingNav({ current }: { current?: "about" }) {
  const menu = useDismissableDetails();
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-cream">
      <div className={`${INNER} flex items-center justify-between gap-2 px-4 py-3 sm:gap-4 sm:px-6 sm:py-4`}>
        <Link href="/" className="flex shrink-0 items-center gap-2" aria-label={`${APP_NAME} home`}>
          <PixelArtBobbin mood="sparkle" size={36} />
          <span className="font-pixel text-2xl font-bold text-ink sm:text-3xl">
            tuft<span className="text-teal">ly</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-8 font-semibold text-ink md:flex" aria-label="Sections">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={link.page && current === link.page ? "page" : undefined}
              className={link.page && current === link.page ? "underline decoration-[3px] underline-offset-8" : ""}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          <SignedInSwitch
            signedIn={
              <Link href="/home" className="btn-primary whitespace-nowrap !px-3 !py-2 !text-sm sm:!px-5 sm:!py-2.5 sm:!text-base">
                Open app
              </Link>
            }
            signedOut={
              <>
                <Link href="/login" className="btn-secondary hidden md:inline-flex">
                  Log in
                </Link>
                <Link href="/login?mode=new" className="btn-primary whitespace-nowrap !px-3 !py-2 !text-sm sm:!px-5 sm:!py-2.5 sm:!text-base">
                  Start free
                </Link>
              </>
            }
          />
          <details
            ref={menu}
            className="relative md:hidden"
            onToggle={(e) => setOpen((e.target as HTMLDetailsElement).open)}
          >
            <summary
              className="pixel-chip cursor-pointer list-none !px-2.5 !py-2"
              aria-label={open ? "Close section menu" : "Open section menu"}
              aria-haspopup="menu"
              aria-expanded={open}
            >
              <MenuIcon open={open} />
            </summary>
            <nav
              aria-label="Sections"
              className="pixel-box absolute right-0 z-40 mt-2 flex w-52 flex-col gap-1 p-2"
            >
              {LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={link.page && current === link.page ? "page" : undefined}
                  className={`px-3 py-2.5 text-left font-semibold text-ink hover:bg-cream-deep ${
                    link.page && current === link.page ? "bg-butter" : ""
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <SignedInSwitch
                signedIn={null}
                signedOut={
                  <Link href="/login" className="px-3 py-2.5 text-left font-semibold text-ink hover:bg-cream-deep md:hidden">
                    Log in
                  </Link>
                }
              />
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
