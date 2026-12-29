"use client";
import styled, { css } from "styled-components";

export const Heading = styled.h2`
  font-family: var(--display), serif;
  font-weight: 400;
  font-size: clamp(2.6rem, 2.2vw, 3.4rem);
  line-height: 1.2;
  text-align: center;
  text-wrap: balance;
`;

export const Text = styled.p`
  font-weight: 400;
  font-size: 1.8rem;
  text-align: center;
  text-wrap: balance;
`;

export const link = css`
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 0.4rem;
  transition: opacity 0.3s ease;
  &:hover { opacity: 0.6; }
`;

const Box = styled.a`
  display: inline-flex;
  justify-content: center;
  padding: 1.5rem 2.4rem;
  border: 1px solid var(--ivory);
  font-family: var(--display), serif;
  font-size: 1.5rem;
  line-height: 1;
  text-transform: uppercase;
  white-space: nowrap;

  .word { display: block; overflow: hidden; }
  .char {
    display: inline-block;
    white-space: pre;
    text-shadow: 0 1.6rem 0 currentColor;
    transition: transform 0.5s ease;
    transition-delay: calc(var(--i) * 10ms);
  }
  @media (hover: hover) {
    &:hover .char { transform: translateY(-1.6rem); }
  }
  @media (prefers-reduced-motion: reduce) {
    .char { transition: none; }
  }
`;

type Props = { label: string; href: string; onClick?: (e: React.MouseEvent) => void };

/** Tombol garis tepi; huruf bergulir satu per satu saat hover. */
export function Button({ label, href, onClick }: Props) {
  const external = href.startsWith("http");
  return (
    <Box href={href} onClick={onClick} aria-label={label} {...(external && { target: "_blank", rel: "noopener noreferrer" })}>
      <span className="word" aria-hidden>
        {[...label].map((c, i) => (
          <span key={i} className="char" style={{ "--i": i } as React.CSSProperties}>{c}</span>
        ))}
      </span>
    </Box>
  );
}
