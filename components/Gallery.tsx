"use client";
import { useRef } from "react";
import Image from "next/image";
import styled from "styled-components";
import { gsap, useGSAP, MOTION } from "@/lib/gsap";
import { site } from "@/lib/content";
import { Button, Heading, Text } from "./ui";

// Posisi awal [top, left, width, height] dalam vh/vw dan skala akhir tiap foto;
// foto pertama memenuhi layar. `m` untuk mobile: 16vh teratas dikosongkan untuk logo.
const tiles = [
  { src: "main", top: 33, left: 30, w: 40, h: 34, m: [34, 22, 56, 32], scale: 3.2 },
  { src: "1", top: 20, left: 10, w: 18, h: 24, m: [17, 5, 38, 15.5], scale: 4 },
  { src: "2", top: 0, left: 30, w: 22, h: 31, m: [17, 47, 48, 15.5], scale: 4.5 },
  { src: "3", top: 26, left: 72, w: 12, h: 18, m: [34, 82, 18, 18], scale: 5 },
  { src: "4", top: 46, left: 72, w: 24, h: 25, m: [44, 0, 18, 22], scale: 4.25 },
  { src: "5", top: 69, left: 20, w: 30, h: 23, m: [67.5, 5, 50, 17], scale: 5.5 },
  { src: "6", top: 69, left: 52, w: 18, h: 31, m: [67.5, 59, 36, 22], scale: 4.75 },
];

const tileVars = ({ top, left, w, h, m }: (typeof tiles)[number]) => ({
  "--t": `${top}vh`, "--l": `${left}vw`, "--w": `${w}vw`, "--h": `${h}vh`,
  "--mt": `${m[0]}vh`, "--ml": `${m[1]}vw`, "--mw": `${m[2]}vw`, "--mh": `${m[3]}vh`,
}) as React.CSSProperties;

const Section = styled.section`
  position: relative;
  z-index: 1;
  overflow: clip;
  background: var(--black);
`;
const Track = styled.div`
  height: 300vh;
  @media (prefers-reduced-motion: reduce) { height: 100vh; }
`;
const Stage = styled.div`
  position: relative;
  height: 100vh;
  overflow: hidden;
`;
const Layer = styled.div`
  position: absolute;
  inset: 0;
  will-change: transform;
  &:first-child { z-index: 1; }
  > div { position: absolute; overflow: hidden; top: var(--t); left: var(--l); width: var(--w); height: var(--h); }
  @media (max-width: 899px) {
    > div { top: var(--mt); left: var(--ml); width: var(--mw); height: var(--mh); }
  }
  img { object-fit: cover; }
`;
const Shade = styled.div`
  position: absolute;
  inset: 0;
  z-index: 9;
  background: rgb(7 10 9 / 0.62);
`;
const Copy = styled.div`
  position: absolute;
  inset: 0;
  z-index: 10;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1.6rem;
  padding-inline: 2.4rem;
  > :first-child { max-width: 52rem; }
  > :last-child { margin-top: 2.4rem; }
`;

export default function Gallery() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.matchMedia().add(MOTION, () => {
      const layers = gsap.utils.toArray<HTMLElement>(".layer");
      const tl = gsap.timeline({
        defaults: { ease: "none", duration: 1 },
        scrollTrigger: { trigger: track.current, start: "top top", end: "bottom bottom", pin: stage.current, scrub: 0.65, invalidateOnRefresh: true },
      });
      layers.forEach((el, i) => tl.fromTo(el, { scale: 1 }, { scale: tiles[i].scale }, 0));
      tl.set(layers[0], { zIndex: 8 }, 0.01);
      tl.fromTo(".shade", { opacity: 0 }, { opacity: 1, duration: 0.6 }, 0.4);
      tl.fromTo(".copy", { scale: 0.8, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, ease: "power2.out", duration: 0.5 }, 0.5);
    });
  }, { scope: root });

  return (
    <Section ref={root} id="ruang">
      <Track ref={track}>
        <Stage ref={stage}>
          {tiles.map((t) => (
            <Layer key={t.src} className="layer">
              <div style={tileVars(t)}>
                <Image src={`/images/gallery-${t.src}.webp`} alt="" fill sizes="100vw" />
              </div>
            </Layer>
          ))}
          <Shade className="shade" />
          <Copy className="copy">
            <Heading>Bawa laptop. Bawa buku. Tinggal lebih lama.</Heading>
            <Text>Untuk acara, kolaborasi, atau datang bersama rombongan, hubungi kami lebih dulu.</Text>
            <div><Button label="Chat WhatsApp" href={site.whatsapp} /></div>
          </Copy>
        </Stage>
      </Track>
    </Section>
  );
}
