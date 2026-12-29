"use client";
import styled from "styled-components";
import { menu } from "@/lib/content";
import { Heading } from "./ui";

const Section = styled.section`
  position: relative;
  z-index: 1;
  overflow: clip;
  background: var(--black);
  padding: 20rem 2.4rem 0;
  @media (max-width: 899px) { padding-top: 10rem; }
`;
const Mark = styled.img`
  position: absolute;
  top: 22rem;
  left: 50%;
  width: min(90vw, 90rem);
  height: auto;
  transform: translateX(-50%);
  opacity: 0.045;
  pointer-events: none;
  @media (max-width: 899px) { top: 14rem; }
`;
const List = styled.div`
  position: relative;
  display: grid;
  gap: 9rem;
  margin-top: 8rem;
  @media (max-width: 899px) { gap: 6.4rem; margin-top: 5.6rem; }
`;
const Category = styled.h3`
  margin-bottom: 3.6rem;
  font-family: var(--display), serif;
  font-weight: 400;
  font-size: 1.8rem;
  text-align: center;
  color: var(--wood);
  @media (max-width: 899px) { margin-bottom: 2.4rem; }
`;
const Item = styled.li`
  text-align: center;
  & + & { margin-top: 3.2rem; }
  h4 { font-family: var(--display), serif; font-weight: 400; font-size: 2.4rem; line-height: 1.25; }
  h4 span { margin-left: 1.2rem; font-size: 1.6rem; }
  p { margin-top: 0.4rem; font-style: italic; text-wrap: balance; opacity: 0.86; }
  @media (max-width: 899px) { & + & { margin-top: 2.6rem; } }
`;
const Fade = styled.div`
  position: sticky;
  bottom: 0;
  height: 24rem;
  margin-inline: -2.4rem;
  background: linear-gradient(to bottom, rgb(7 10 9 / 0), var(--black));
  pointer-events: none;
  @media (max-width: 899px) { height: 12rem; }
`;

export default function Menu() {
  return (
    <Section id="menu">
      <Mark src="/images/mark.svg" alt="" width={600} height={610} loading="lazy" />
      <Heading style={{ textTransform: "uppercase" }}>Menu & Ruang Baca</Heading>
      <List>
        {menu.map(({ category, items }) => (
          <div key={category}>
            <Category>{category}</Category>
            <ul>
              {items.map((i) => (
                <Item key={i.name}>
                  <h4>{i.name}{i.price && <span>{i.price}</span>}</h4>
                  <p>{i.description}</p>
                </Item>
              ))}
            </ul>
          </div>
        ))}
      </List>
      <Fade />
    </Section>
  );
}
