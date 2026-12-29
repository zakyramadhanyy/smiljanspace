"use client";
import styled from "styled-components";
import { locations, mapsUrl } from "@/lib/content";
import { Heading } from "./ui";

const Section = styled.section`
  position: relative;
  z-index: 1;
  background: var(--black);
  padding: 20rem 3.6rem;
  @media (max-width: 899px) { padding: 10rem 2.4rem; }
`;
const Inner = styled.div`
  max-width: 108rem;
  margin: 8rem auto 0;
  @media (max-width: 899px) { margin-top: 5.6rem; }
`;
const City = styled.div`
  display: grid;
  grid-template-columns: 18rem 1fr;
  border-top: 1px solid rgb(244 239 228 / 0.22);
  h3 { padding-block: 2.6rem; font-family: var(--display), serif; font-weight: 400; font-size: 1.8rem; color: var(--wood); }
  @media (max-width: 899px) { grid-template-columns: 1fr; padding-bottom: 1.2rem; h3 { padding-block: 2.4rem 0.4rem; } }
`;
const Row = styled.a`
  display: grid;
  grid-template-columns: 20rem 1fr auto;
  align-items: baseline;
  gap: 0.4rem 2.4rem;
  padding-block: 2.2rem;
  transition: opacity 0.3s ease;
  strong { font-family: var(--display), serif; font-weight: 400; font-size: 2.4rem; line-height: 1.2; }
  em { opacity: 0.86; }
  small { font-size: 1.6rem; font-variant-numeric: tabular-nums; }
  @media (hover: hover) {
    ul:hover &:not(:hover) { opacity: 0.45; }
    &:hover strong { text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 0.5rem; }
  }
  /* Nama dan jam sebaris, alamat di bawahnya. */
  @media (max-width: 899px) {
    grid-template-columns: 1fr auto;
    column-gap: 1.6rem;
    padding-block: 1.4rem;
    em { grid-area: 2 / 1 / 3 / 3; text-wrap: balance; }
    small { grid-area: 1 / 2; white-space: nowrap; }
  }
`;

// Spasi tak terputus agar singkatan (Jl., Pd., Kb., No.) tidak terpisah dari namanya.
const keepAbbr = (s: string) => s.replace(/\b(Jl|Pd|Kb|No)\. /g, "$1.\u00a0");

export default function Locations() {
  return (
    <Section id="lokasi">
      <Heading style={{ textTransform: "uppercase" }}>Sebelas Ruang, Lima Kota</Heading>
      <Inner>
        {locations.map(({ city, places }) => (
          <City key={city}>
            <h3>{city}</h3>
            <ul>
              {places.map((p) => (
                <li key={p.name}>
                  <Row href={mapsUrl(p)} target="_blank" rel="noopener noreferrer" title="Buka di Google Maps">
                    <strong>{p.name}</strong>
                    <em>{keepAbbr(p.address)}</em>
                    <small>{p.hours ?? "Cek Instagram"}</small>
                  </Row>
                </li>
              ))}
            </ul>
          </City>
        ))}
      </Inner>
    </Section>
  );
}
