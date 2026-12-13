"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Button } from "../ui/button";
import { ModeToggle } from "./theme-toggle";

const links = [
  { name: "Home", href: "/" },
  { name: "Questions", href: "/questions" },
  {
    name: "GitHub",
    href: "https://github.com/harsh-m-patil/interview-archive",
  },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header className="border-b">
      <nav className="shell flex min-h-18 flex-wrap items-center justify-between gap-2 md:min-h-18">
        <Link
          className="flex items-center gap-2 font-bold text-lg tracking-[-0.055em] sm:text-[21px]"
          href="/"
          onClick={() => setOpen(false)}
        >
          <span
            aria-hidden="true"
            className="size-8 bg-[url(/icon.svg)] bg-contain sm:size-9"
          />
          Interview Archive
        </Link>
        <div
          className={`${open ? "flex" : "hidden"} order-last w-full items-center justify-center gap-7 pb-5 font-medium text-[15px] md:order-none md:flex md:w-auto md:gap-10 md:pb-0`}
          id="menu"
        >
          {links.map(({ name, href }) => (
            <Link
              aria-current={
                (href === "/" ? pathname === href : pathname.startsWith(href))
                  ? "page"
                  : undefined
              }
              className="nav-link flex items-center gap-1"
              href={href}
              key={href}
              onClick={() => setOpen(false)}
              target={href.startsWith("https") ? "_blank" : undefined}
            >
              {name}
              {href.startsWith("https") && <ArrowUpRight size={16} />}
            </Link>
          ))}
        </div>
        <div className="flex items-center gap-1 sm:gap-4">
          <ModeToggle />
          <Button asChild className="h-10 rounded-lg px-4 font-bold sm:px-6">
            <Link href="/sign-in" onClick={() => setOpen(false)}>
              Sign in
            </Link>
          </Button>
          <Button
            aria-controls="menu"
            aria-expanded={open}
            aria-label="Toggle navigation"
            className="md:hidden"
            onClick={() => setOpen(!open)}
            size="icon"
            variant="ghost"
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </nav>
    </header>
  );
}
