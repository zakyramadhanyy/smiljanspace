"use client";
import { useRef } from "react";
import styled from "styled-components";
import { gsap, useGSAP, MOTION } from "@/lib/gsap";
import { locations, site } from "@/lib/content";
import { birdPath, letterPaths } from "@/lib/logo-paths";
import { useScrollTo } from "./SmoothScroll";
import { Heading, link } from "./ui";

const Wrap = styled.footer`
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: 1fr 1fr;
  column-gap: 3.6rem;
  min-height: 100svh;
  padding: 6rem 6rem 3.6rem;
  overflow: clip;
  background: var(--green);
  a { ${link} }
  @media (max-width: 899px) {
    grid-template-columns: 1fr;
    grid-template-rows: auto auto 1fr;
    padding: 9rem 2.4rem 2.4rem;
  }
`;
const Side = styled.div`
  grid-area: 1 / 1;
  position: relative;
  z-index: 1;
  align-self: start;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1.4rem;
  h2 { text-align: left; margin-bottom: 0.6rem; }
  &.right { grid-area: 1 / 2; align-items: flex-end; text-align: right; }
  @media (max-width: 899px) {
    &, &.right { grid-area: auto; align-items: center; text-align: center; gap: 0.4rem; }
    &.right { margin-top: 2.4rem; }
    a { padding: 1rem 1.2rem; }
    p + p { margin-top: 0.8rem; }
  }
`;
const Cities = styled.p`
  max-width: 28rem;
  text-wrap: balance;
`;
const Logo = styled.svg`
  grid-area: 1 / 1 / 2 / 3;
  place-self: end center;
  width: min(100%, 150svh);
  height: auto;
  overflow: visible;
  pointer-events: none;
  .letter { pointer-events: all; }
  .pull { transition: transform 0.5s cubic-bezier(0.2, 0.8, 0.2, 1); }
  /* Skala dan posisi dihitung agar kaki berpijak di atas huruf J. */
  .perch { transform: translate(352px, 345px) scale(0.56); }
  @media (max-width: 899px) {
    grid-area: auto;
    margin-top: 8rem;
    .perch { transform: translate(91px, 113px) scale(0.95); }
  }
  @media (hover: hover) and (prefers-reduced-motion: no-preference) {
    .letter:hover .pull { transform: translateY(-26px); }
  }
`;

/** Penutup: huruf logo berdiri seperti punggung buku, terangkat saat disentuh kursor. */
export default function Footer() {
  const root = useRef<HTMLElement>(null);
  const scrollTo = useScrollTo();

  useGSAP(() => {
    gsap.matchMedia().add(MOTION, () => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: root.current, start: "top 60%", end: "bottom bottom", scrub: 0.65 },
      });
      tl.from(".letter", { y: 330, ease: "power3.out", duration: 1, stagger: 0.12 }, 0);
      tl.from(".bird", { x: -620, y: -560, rotation: -16, transformOrigin: "50% 50%", ease: "power2.out", duration: 1.3 }, 0.45);
      tl.from(".bird", { autoAlpha: 0, ease: "none", duration: 0.35 }, 0.45);
      tl.from(".side", { autoAlpha: 0, y: 40, ease: "power2.out", duration: 0.7 }, 0.9);
    });
  }, { scope: root });

  return (
    <Wrap ref={root} id="kontak">
      <Side className="side">
        <Heading>Hubungi Kami</Heading>
        <a href={site.whatsapp} target="_blank" rel="noopener noreferrer">{site.whatsappLabel}</a>
        <a href={site.instagram} target="_blank" rel="noopener noreferrer">@smiljan.space</a>
      </Side>
      <Side className="side right">
        <Cities><em>{site.tagline}</em></Cities>
        <Cities>{locations.map((l) => l.city).join(", ")}</Cities>
        <a href="#lokasi" onClick={(e) => { e.preventDefault(); scrollTo("lokasi"); }}>Lihat semua lokasi</a>
      </Side>
      <Logo viewBox="8 350 1144 614" role="img" aria-label="Smiljan">
        <clipPath id="shelf"><rect x="0" y="560" width="1160" height="406" /></clipPath>
        <g clipPath="url(#shelf)">
          {letterPaths.map((d, i) => (
            <g key={i} className="letter"><path className="pull" d={d} fill="currentColor" fillRule="evenodd" /></g>
          ))}
        </g>
        <g className="perch"><path className="bird" d={birdPath} fill="currentColor" fillRule="evenodd" /></g>
      </Logo>
    </Wrap>
  );
}
