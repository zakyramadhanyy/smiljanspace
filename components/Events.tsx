"use client";
import { useRef } from "react";
import Image from "next/image";
import styled from "styled-components";
import { gsap, useGSAP, MOTION, DESKTOP } from "@/lib/gsap";
import { site } from "@/lib/content";
import { Heading, Text, link } from "./ui";

const Section = styled.section`
  position: relative;
  z-index: 1;
  height: 100svh;
  overflow: clip;
  background: var(--black);
`;
const Bg = styled.div`
  position: absolute;
  inset: -14% 0;
  will-change: transform;
  img { object-fit: cover; filter: brightness(0.42); }
`;
const Copy = styled.div`
  position: relative;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1.2rem;
  padding-inline: 2.4rem;
  em, a { font-style: italic; }
  a { ${link} padding-block: 1.2rem; }
`;

export default function Events() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    gsap.matchMedia().add({ motion: MOTION, desktop: DESKTOP }, (c) => {
      const { motion, desktop } = c.conditions!;
      if (!motion) return;
      const r = desktop ? 10 : 7;
      gsap.fromTo(".bg", { yPercent: -r }, {
        yPercent: r, ease: "none",
        scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
      });
    });
  }, { scope: root });

  return (
    <Section ref={root} id="acara">
      <Bg className="bg"><Image src="/images/events.webp" alt="" fill sizes="100vw" /></Bg>
      <Copy>
        <Heading>Musik, kopi, dan percakapan</Heading>
        <Text>
          <em>Musik di Ruang Baca, coffee tasting, dan lokakarya komunitas.</em><br />
          <em>Jadwal terbaru ada di </em>
          <a href={site.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
        </Text>
      </Copy>
    </Section>
  );
}
