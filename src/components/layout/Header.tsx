"use client";

import Image from "next/image";
import Link from "next/link";
import { Search, ShoppingBag, UserRound } from "lucide-react";
import { usePathname } from "next/navigation";
import { useCallback, useState } from "react";
import { useCart } from "@/components/cart/CartProvider";
import { DesktopNavigation } from "./DesktopNavigation";
import { MobileNavigation } from "./MobileNavigation";

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const overlayHeroIds: Record<string, string> = {
    "/": "home-hero",
    "/about": "about-hero",
    "/contact": "contact-hero",
    "/corporate-gifting": "corporate-gifting-hero",
    "/education": "education-hero",
    "/impact": "impact-hero",
  };
  const hasOverlayHero = Boolean(overlayHeroIds[pathname]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [shopMenuOpen, setShopMenuOpen] = useState(false);
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const { cart, ready } = useCart();

  // Keep the same cream navigation treatment on every route, including home.
  const hasLightHeader = true;
  const overlayHeaderClass = "fixed inset-x-0 top-0 z-40 border-b border-[#EADAC7] bg-[#FAF4E9] text-[#4D101D] shadow-[0_1px_0_rgba(77,16,29,0.1)]";
  return (
    <>
    <header className={hasOverlayHero ? overlayHeaderClass : "sticky top-0 z-40 border-b border-[#EADAC7] bg-[#FAF4E9] text-[#4D101D] shadow-[0_1px_0_rgba(77,16,29,0.1)]"}>
      <div className="flex h-[72px] w-full items-center gap-4 px-3 sm:px-5 lg:h-[92px] lg:gap-6 lg:px-6 xl:px-8">
        <Link className="inline-flex w-max flex-none items-center no-underline" href="/" aria-label="KatranKaari home">
          <Image
            src="/katrankaari/katrankaari-logo-black.png"
            alt="KatranKaari — Re-imagining textile waste"
            width={499}
            height={118}
            preload
            className="h-auto w-[7.5rem] sm:w-[10.5rem] lg:w-[13.5rem]"
          />
        </Link>
        <div className="ml-auto mr-10 hidden min-w-0 justify-end lg:flex xl:mr-20 2xl:mr-28"><DesktopNavigation pathname={pathname} inverse={!hasLightHeader} shopOpen={shopMenuOpen} onShopOpenChange={setShopMenuOpen} /></div>
        <div className="hidden items-center gap-1 lg:flex xl:ml-2 xl:gap-2">
          <Link className={`icon-button ${!hasLightHeader ? "hover:!bg-white/10" : ""}`} href="/shop#catalog-controls" aria-label="Search products"><Search aria-hidden="true" size={23} strokeWidth={1.5} /></Link>
          <Link className={`icon-button ${!hasLightHeader ? "hover:!bg-white/10" : ""}`} href="/account" aria-label="Account"><UserRound aria-hidden="true" size={23} strokeWidth={1.5} /></Link>
          <Link className={`icon-button relative ${!hasLightHeader ? "hover:!bg-white/10" : ""}`} href="/cart" aria-label={`Cart with ${ready ? cart.totalQuantity : 0} items`}>
            <ShoppingBag aria-hidden="true" size={24} strokeWidth={1.5} />
            <span className={`absolute right-0 top-0 min-w-4 rounded-full px-1 text-center text-[10px] leading-4 ${hasLightHeader ? "bg-foreground text-background" : "bg-white text-foreground"}`}>{ready ? cart.totalQuantity : 0}</span>
          </Link>
        </div>
        <div className="ml-auto flex items-center lg:hidden">
          <Link className={`icon-button h-10 w-10 ${!hasLightHeader ? "hover:!bg-white/10" : ""}`} href="/shop#catalog-controls" aria-label="Search products"><Search aria-hidden="true" size={20} strokeWidth={1.5} /></Link>
          <Link className={`icon-button h-10 w-10 ${!hasLightHeader ? "hover:!bg-white/10" : ""}`} href="/account" aria-label="Account"><UserRound aria-hidden="true" size={21} strokeWidth={1.5} /></Link>
          <Link className={`icon-button relative h-10 w-10 ${!hasLightHeader ? "hover:!bg-white/10" : ""}`} href="/cart" aria-label={`Mobile shopping bag with ${ready ? cart.totalQuantity : 0} items`}>
            <ShoppingBag aria-hidden="true" size={21} strokeWidth={1.5} />
            <span className={`absolute right-0 top-0 min-w-4 rounded-full px-1 text-center text-[10px] leading-4 ${hasLightHeader ? "bg-foreground text-background" : "bg-white text-foreground"}`}>{ready ? cart.totalQuantity : 0}</span>
          </Link>
          <button data-testid="mobile-menu-toggle" type="button" className="icon-button relative h-10 w-10 flex-none" aria-label="Open menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(true)}>
            <span className="sr-only">Open menu</span>
            <span className={`absolute h-px w-5 -translate-y-1.5 ${hasLightHeader ? "bg-foreground" : "bg-white"}`} />
            <span className={`absolute h-px w-5 ${hasLightHeader ? "bg-foreground" : "bg-white"}`} />
            <span className={`absolute h-px w-5 translate-y-1.5 ${hasLightHeader ? "bg-foreground" : "bg-white"}`} />
          </button>
        </div>
      </div>
      <MobileNavigation open={menuOpen} pathname={pathname} onClose={closeMenu} />
    </header>
    {hasOverlayHero && !isHome ? <div className="h-[72px] lg:h-[92px]" aria-hidden="true" /> : null}
    </>
  );
}
