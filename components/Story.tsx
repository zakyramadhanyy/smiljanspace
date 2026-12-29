"use client";
import { useRef } from "react";
import Image from "next/image";
import styled, { keyframes } from "styled-components";
import { gsap, useGSAP, MOTION } from "@/lib/gsap";
import { story } from "@/lib/content";
import { useScrollTo } from "./SmoothScroll";

const Section = styled.section`
  position: relative;
  z-index: 1;
  background: var(--ink);
`;
const Stage = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100svh;
  overflow: hidden;
`;
const drift = keyframes`from { transform: scale(1.05) } to { transform: scale(1.2) translateX(-3%) }`;
const Bg = styled.div`
  position: absolute;
  inset: 0;
  img { object-fit: cover; animation: ${drift} 30s ease-in-out infinite alternate; }
  &::after { content: ""; position: absolute; inset: 0; background: rgb(7 10 9 / 0.74); }
  @media (prefers-reduced-motion: reduce) { img { animation: none; } }
`;
const Line = styled.p`
  position: absolute;
  left: 50%;
  top: 50%;
  width: 100%;
  max-width: 68rem;
  padding-inline: 2.4rem;
  transform: translate(-50%, -50%);
  font-family: var(--display), serif;
  font-size: clamp(2.6rem, 2.4vw, 3.6rem);
  line-height: 1.25;
  text-align: center;
  text-wrap: balance;
  visibility: hidden;
  @media (max-width: 899px) { padding-inline: 4.4rem; }
  @media (prefers-reduced-motion: reduce) {
    position: static;
    transform: none;
    visibility: visible;
    margin-bottom: 1.6rem;
  }
`;
const Lines = styled.div`
  position: relative;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  @media (prefers-reduced-motion: reduce) { padding-block: 12rem; }
`;
const Skip = styled.button`
  position: absolute;
  bottom: 2.4rem;
  left: 50%;
  transform: translateX(-50%);
  padding: 1.2rem;
  font-size: 1.4rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  opacity: 0.8;
  transition: opacity 0.35s ease;
  white-space: nowrap;
  &:hover, &:focus-visible { opacity: 1; }
`;
const Progress = styled.div`
  position: absolute;
  top: 50%;
  right: 1.8rem;
  width: 1px;
  height: min(50vh, 16rem);
  transform: translateY(-50%);
  background: rgb(244 239 228 / 0.2);
  i { display: block; height: 100%; background: var(--ivory); transform: scaleY(0); transform-origin: top; }
  @media (prefers-reduced-motion: reduce) { display: none; }
`;

export default function Story() {
  const root = useRef<HTMLElement>(null);
  const scrollTo = useScrollTo();

  useGSAP(() => {
    gsap.matchMedia().add(MOTION, () => {
      const lines = gsap.utils.toArray<HTMLElement>(".line");
      const last = lines.length - 1;
      gsap.set(lines, { autoAlpha: 0, xPercent: -50, yPercent: -50, x: 0, y: 48 });
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: () => `+=${Math.round(lines.length * window.innerHeight * 0.6)}`,
          pin: true,
          scrub: 0.65,
          invalidateOnRefresh: true,
        },
      });
      lines.forEach((line, i) => {
        tl.to(line, { autoAlpha: 1, y: 0, duration: 0.48, ease: "power2.out" }, i);
        if (i < last) tl.to(line, { autoAlpha: 0, y: -48, duration: 0.42, ease: "power2.in" }, i + 0.58);
      });
      tl.to({}, { duration: 0.8 });
      tl.to(".bar", { scaleY: 1, ease: "none", duration: tl.duration() }, 0);
    });
  }, { scope: root });

  return (
    <Section ref={root} aria-label="Cerita Smiljan">
      <Stage>
        <Bg><Image src="/images/gallery-main.webp" alt="" fill sizes="100vw" /></Bg>
        <Lines>{story.map((l) => <Line key={l} className="line">{l}</Line>)}</Lines>
        <Progress aria-hidden><i className="bar" /></Progress>
        <Skip type="button" onClick={() => scrollTo("acara")}>Lewati cerita</Skip>
      </Stage>
    </Section>
  );
}
