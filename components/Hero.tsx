"use client";
import { useRef } from "react";
import Image from "next/image";
import styled, { keyframes } from "styled-components";
import { gsap, useGSAP, MOTION, DESKTOP } from "@/lib/gsap";
import { useScrollTo } from "./SmoothScroll";
import { Button } from "./ui";

const photos = Array.from({ length: 8 }, (_, i) => `/images/hero-${i + 1}.webp`);

const Section = styled.section`
  position: relative;
  z-index: 0;
  height: 100svh;
  overflow: hidden;
  background: var(--black);
`;
const fade = keyframes`from { opacity: 0 } to { opacity: 0.2 }`;
const Backdrop = styled.div`
  position: absolute;
  inset: 0;
  opacity: 0.2;
  animation: ${fade} 3s 0.6s ease both;
  img { object-fit: cover; }
  @media (prefers-reduced-motion: reduce) { animation: none; }
`;
const Row = styled.div`
  position: fixed;
  top: calc(50% - 2.4rem);
  left: 50%;
  transform: translate(-50%, -50%);
  display: flex;
  gap: 3.6rem;
  .spacer { width: 24rem; flex-shrink: 0; }
  @media (max-width: 899px) { display: none; }
  @media (prefers-reduced-motion: reduce) { position: absolute; }
`;
const Mask = styled.div`
  flex-shrink: 0;
  overflow: hidden;
  clip-path: inset(0% 0% 0% 0%);
  will-change: clip-path, transform;
`;
const slide = keyframes`to { transform: translateX(-50%) }`;
const Marquee = styled.div`
  position: absolute;
  top: 58%;
  left: 0;
  transform: translateY(-50%);
  div { display: flex; width: max-content; animation: ${slide} 48s linear infinite; }
  /* Tinggi foto ikut tinggi layar agar tidak menabrak logo dan tombol. */
  img { flex-shrink: 0; width: auto; height: min(32svh, 30rem); margin-right: 1.6rem; }
  @media (min-width: 900px) { display: none; }
  @media (prefers-reduced-motion: reduce) { div { animation: none; } }
`;
const Cta = styled.div`
  position: absolute;
  bottom: min(6rem, 8svh);
  left: 50%;
  transform: translateX(-50%);
`;

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const scrollTo = useScrollTo();

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION, () => {
      gsap.to(".backdrop", { y: 200, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } });
      gsap.to(".marquee", { autoAlpha: 0, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "25% top", scrub: true } });
      gsap.to(".cta", { autoAlpha: 0, bottom: "8rem", ease: "power2.inOut", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom center", scrub: true } });
    });
    mm.add(`${MOTION} and ${DESKTOP}`, () => {
      const masks = gsap.utils.toArray<HTMLElement>(".mask");
      const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top top", end: "bottom center", scrub: true } });
      // Pasangan terluar lebih dulu, lalu masuk ke tengah.
      for (let i = 0; i < 4; i++) {
        const pair = [masks[i], masks[7 - i]];
        tl.to(pair, { clipPath: "inset(0% 0% 100% 0%)", y: -340, ease: "power1.inOut", duration: 3 }, i);
        tl.to(pair.map((m) => m.firstElementChild), { scale: 1.2, ease: "none", duration: 2 }, i);
      }
    });
  }, { scope: root });

  const photo = (src: string) => (
    <Mask key={src} className="mask"><Image src={src} alt="" width={162} height={227} loading="eager" /></Mask>
  );

  return (
    <Section ref={root} id="hero">
      <Backdrop className="backdrop"><Image src="/images/story.webp" alt="" fill sizes="100vw" preload /></Backdrop>
      <Row>
        {photos.slice(0, 4).map(photo)}
        <div className="spacer" />
        {photos.slice(4).map(photo)}
      </Row>
      <Marquee aria-hidden className="marquee">
        <div>{[...photos, ...photos].map((src, i) => <Image key={i} src={src} alt="" width={214} height={300} loading="eager" />)}</div>
      </Marquee>
      <Cta className="cta">
        <Button label="Cari Lokasi" href="#lokasi" onClick={(e) => { e.preventDefault(); scrollTo("lokasi"); }} />
      </Cta>
    </Section>
  );
}
