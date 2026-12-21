import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { footerNavigation } from "@/data/navigation";
import { siteConfig } from "@/config/site";
import { Container } from "./Container";
import { HomeFooterBackdrop } from "./HomeFooterBackdrop";

export function Footer() {
  return (
    <footer className="relative isolate overflow-hidden border-t border-[#EADAC7] bg-[#FAF4E9] text-[#4D101D]">
      <Suspense fallback={null}>
        <HomeFooterBackdrop />
      </Suspense>

      <Container className="relative z-10 bg-[#FAF4E9]/90 py-7 backdrop-blur-[2px] sm:py-12 lg:py-14">
        <div className="flex flex-col gap-4 border-b border-dashed border-[#9A755E]/60 pb-6 sm:flex-row sm:items-end sm:justify-between sm:gap-10 sm:pb-8">
          <div>
            <p className="text-[0.7rem] font-extrabold uppercase tracking-[0.16em] text-[#4D101D]">Made from what remains</p>
            <Link href="/" aria-label="KatranKaari home" className="mt-3 inline-flex">
              <Image
                src="/katrankaari/katrankaari-logo-black.png"
                alt="KatranKaari — Re-imagining textile waste"
                width={499}
                height={118}
                className="h-auto w-[min(21rem,75vw)]"
              />
            </Link>
          </div>
          <Link href="/contact" className="group inline-flex min-h-10 items-center gap-2 self-start border-b border-[#4D101D] pb-1 text-[0.72rem] font-extrabold uppercase tracking-[0.12em] text-[#4D101D] transition-colors hover:text-[#681426] sm:self-auto">
            Start a conversation <ArrowUpRight aria-hidden="true" size={17} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-x-5 gap-y-7 pt-6 sm:grid-cols-2 sm:gap-9 sm:pt-8 lg:grid-cols-[1.35fr_0.75fr_0.9fr_1.15fr] lg:gap-10">
          <div className="col-span-2 sm:col-span-1">
            <p className="max-w-xs text-sm font-medium leading-6 text-[#54242A]">Thoughtfully designed, functional pieces made from upcycled textile waste.</p>
            <div className="mt-5 flex items-center gap-3">
              <a href={siteConfig.social.instagramUrl} target="_blank" rel="noreferrer" className="grid size-9 place-items-center rounded-[6px] border border-[#54242A] text-[#4D101D] transition-colors hover:bg-[#4D101D] hover:text-[#FAF4E9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4D101D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF4E9]" aria-label="Follow KatranKaari on Instagram">
                <Instagram aria-hidden="true" size={18} />
              </a>
              <a href={`mailto:${siteConfig.contact.email}`} className="grid size-9 place-items-center rounded-[6px] border border-[#54242A] text-[#4D101D] transition-colors hover:bg-[#4D101D] hover:text-[#FAF4E9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4D101D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF4E9]" aria-label="Email KatranKaari">
                <Mail aria-hidden="true" size={18} />
              </a>
            </div>
          </div>

          {footerNavigation.map((group) => (
            <div key={group.heading}>
              <h3 className="text-[0.72rem] font-extrabold uppercase tracking-[0.14em] text-[#4D101D]">{group.heading}</h3>
              <ul className="mt-4 space-y-2.5 text-sm font-medium text-[#54242A]">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link className="transition-colors hover:text-[#681426] hover:underline" href={link.href}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="col-span-2 sm:col-span-1">
            <h3 className="text-[0.72rem] font-extrabold uppercase tracking-[0.14em] text-[#4D101D]">Get in touch</h3>
            <ul className="mt-4 space-y-3 text-sm font-medium leading-5 text-[#54242A]">
              <li><a className="flex items-start gap-2 transition-colors hover:text-[#681426] hover:underline" href={siteConfig.contact.phoneHref}><Phone className="mt-0.5 shrink-0" aria-hidden="true" size={15} />{siteConfig.contact.phoneDisplay}</a></li>
              <li><a className="flex items-start gap-2 break-all transition-colors hover:text-[#681426] hover:underline" href={`mailto:${siteConfig.contact.email}`}><Mail className="mt-0.5 shrink-0" aria-hidden="true" size={15} />{siteConfig.contact.email}</a></li>
              <li className="flex items-start gap-2"><MapPin className="mt-0.5 shrink-0" aria-hidden="true" size={15} />{siteConfig.contact.address}</li>
            </ul>
          </div>
        </div>
      </Container>

      <div className="relative z-10 border-t border-[#9A755E]/55 bg-[#FAF4E9]/90 backdrop-blur-[2px]">
        <Container className="flex flex-col gap-3 py-4 text-xs font-medium text-[#54242A] sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} KatranKaari. All rights reserved.</span>
          <span className="flex items-center gap-2 text-[#260B0E]"><span className="w-7 border-t border-dashed border-[#54242A]" aria-hidden="true" /> Reimagining textile waste</span>
        </Container>
      </div>
    </footer>
  );
}
