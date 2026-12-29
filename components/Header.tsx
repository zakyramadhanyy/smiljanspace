"use client";
import { useRef } from "react";
import styled from "styled-components";
import { gsap, ScrollTrigger, useGSAP, MOTION } from "@/lib/gsap";

const Wrap = styled.header`
  position: fixed;
  inset: 0;
  z-index: 50;
  pointer-events: none;
  transition: opacity 0.4s ease;
  &[data-hidden="true"] { opacity: 0; }
`;
const Logo = styled.img`
  position: absolute;
  top: calc(50% - 2.4rem);
  left: 50%;
  width: 24rem;
  height: auto;
  transform: translate(-50%, -50%);
  will-change: transform;
  @media (max-width: 899px) { top: 27%; width: clamp(12rem, 24svh, 22rem); }
  @media (prefers-reduced-motion: reduce) { position: absolute; }
`;

/** Logo mulai besar di tengah hero, lalu mengecil ke atas saat scroll. */
export default function Header() {
  const wrap = useRef<HTMLElement>(null);
  const logo = useRef<HTMLImageElement>(null);

  useGSAP(() => {
    const el = logo.current!;
    // Logo disembunyikan di daftar teks panjang (agar tidak menutupi tulisan)
    // dan di penutup (logo besar mengambil alih). Rentangnya boleh bertumpuk.
    const active = new Set<string>();
    const hideDuring = (id: string, start: string, end: string) =>
      ScrollTrigger.create({
        trigger: `#${id}`, start, end, refreshPriority: -1,
        onToggle: (s) => {
          if (s.isActive) active.add(id); else active.delete(id);
          wrap.current!.dataset.hidden = String(active.size > 0);
        },
      });
    hideDuring("menu", "top 25%", "bottom 15%");
    hideDuring("lokasi", "top 25%", "bottom 15%");
    hideDuring("kontak", "top 45%", "bottom top");

    const mm = gsap.matchMedia();
    mm.add(MOTION, () => {
      const scale = 0.42;
      gsap.set(el, { xPercent: -50, yPercent: -50, x: 0, y: 0 });
      gsap.to(el, {
        scale,
        y: () => 36 + (el.offsetHeight * scale) / 2 - el.offsetTop,
        ease: "none",
        scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom top", scrub: true, invalidateOnRefresh: true },
      });
    });
    mm.add("(prefers-reduced-motion: reduce)", () => {
      ScrollTrigger.create({
        trigger: "#hero", start: "bottom 60%", end: "max",
        onToggle: (s) => { el.style.opacity = s.isActive ? "0" : "1"; },
      });
    });
  });

  return (
    <Wrap ref={wrap}>
      <h1><Logo ref={logo} src="/images/logo.svg" alt="Smiljan Space" width={1150} height={975} /></h1>
    </Wrap>
  );
}
