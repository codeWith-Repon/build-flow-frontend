"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { Logo } from "./logo";
import { ThemeToggle } from "./theme-toggle";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetClose,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { appHref } from "@/lib/site";
import { cn } from "@/lib/cn";

const NAV = [
  { href: "/features", label: "Features" },
  { href: "/pricing", label: "Pricing" },
  { href: "/customers", label: "Customers" },
  { href: "/changelog", label: "Changelog" },
  { href: "/docs", label: "Docs" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full transition-[background-color,border-color,backdrop-filter] duration-200",
        scrolled
          ? "border-b border-border bg-bg/80 backdrop-blur supports-[backdrop-filter]:bg-bg/70"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <div className="container-wide h-16 flex items-center gap-4">
        <Logo />

        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-1 ml-6"
        >
          {NAV.map((item) => {
            const active =
              pathname === item.href || pathname?.startsWith(item.href + "/");
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "px-3 py-2 text-[14px] rounded-md transition-colors",
                  active
                    ? "text-text"
                    : "text-muted hover:text-text hover:bg-surface-2"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <ThemeToggle />
          <Button
            asChild
            variant="ghost"
            size="sm"
            className="hidden sm:inline-flex"
          >
            <a href={appHref("/login")}>Log in</a>
          </Button>
          <Button asChild size="sm" className="hidden sm:inline-flex">
            <a href={appHref("/register")}>Get started</a>
          </Button>

          {/* Mobile */}
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                aria-label="Open menu"
              >
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent className="p-6">
              <div className="mt-4 mb-6">
                <Logo />
              </div>
              <nav
                aria-label="Mobile"
                className="flex flex-col gap-1"
              >
                {NAV.map((item) => (
                  <SheetClose asChild key={item.href}>
                    <Link
                      href={item.href}
                      className="px-2 py-2.5 rounded-md text-base text-text hover:bg-surface-2"
                    >
                      {item.label}
                    </Link>
                  </SheetClose>
                ))}
              </nav>
              <Separator className="my-6" />
              <div className="flex flex-col gap-2">
                <Button asChild variant="secondary">
                  <a href={appHref("/login")}>Log in</a>
                </Button>
                <Button asChild>
                  <a href={appHref("/register")}>Get started</a>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
