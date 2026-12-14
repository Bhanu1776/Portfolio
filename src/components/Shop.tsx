import { useRef } from "react";
import styled from "styled-components";

const STORE = "https://sunkabhanu.gumroad.com";
const LOOKS = ["Perfecto", "Kuro", "Tideglow", "Ricordo", "Bella"];

const Shop = () => {
  const grid = useRef<HTMLDivElement>(null);

  // Cursor spotlight, same as About and Blog.
  const onPointerMove = (e: React.PointerEvent) => {
    for (const tile of Array.from(grid.current?.children ?? []) as HTMLElement[]) {
      const r = tile.getBoundingClientRect();
      tile.style.setProperty("--x", `${e.clientX - r.left}px`);
      tile.style.setProperty("--y", `${e.clientY - r.top}px`);
    }
  };

  const aos = (i: number) => ({
    "data-aos": "fade-up",
    "data-aos-delay": i * 70,
    "data-aos-duration": 600,
    "data-aos-once": "true",
  });

  return (
    <Section id="Presets" aria-labelledby="presets-title">
      <header className="flex items-end justify-between gap-6 mb-[3.2rem]">
        <h2
          id="presets-title"
          className="text-5xl tablet:text-6xl font-headings font-extrabold tracking-tight text-slate-900 dark:text-gray-200"
        >
          Presets<span className="text-teal-500 dark:text-teal-400">.</span>
        </h2>
        <p className="hidden tablet:block text-[1.6rem] text-slate-500 dark:text-slate-400">
          I shoot photos too. These are the looks I grade them with.
        </p>
      </header>

      <Grid ref={grid} onPointerMove={onPointerMove}>
        <a className="tile feat" href={`${STORE}/l/everything-pack`} target="_blank" rel="noreferrer" {...aos(0)}>
          <img
            className="cover"
            src="https://public-files.gumroad.com/4gvp1nwiuk6c88izjhz67b1mptjp"
            alt="Everything Pack cover: five photos, one per LUT"
            loading="lazy"
          />
          <div className="body">
            <span className="badge">Best value</span>
            <h3 className="font-headings">Everything Pack</h3>
            <p className="ex">Five looks, one pack. All 5 cost less than 2 Perfectos.</p>
            <ul className="looks">
              {LOOKS.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
            <div className="foot">
              <span className="meta">
                <b>₹1,799</b> · 5 LUTs (.cube)
              </span>
              <span className="cta">Get the pack →</span>
            </div>
          </div>
        </a>

        <a className="tile side" href={`${STORE}/l/perfecto`} target="_blank" rel="noreferrer" {...aos(1)}>
          <img
            className="cover"
            src="https://public-files.gumroad.com/r6jri6b0sn4a7xq52lyeqdg73pbm"
            alt="Perfecto LUT cover: graded snowy mountains"
            loading="lazy"
          />
          <div className="body">
            <h3 className="font-headings">Perfecto</h3>
            <p className="ex">
              The signature look. Clean, natural colour for golden hours, café tables and city walks.
            </p>
            <div className="foot">
              <span className="meta">
                <b>₹999</b> · 1 LUT (.cube)
              </span>
              <span className="cta">Get it →</span>
            </div>
          </div>
        </a>
      </Grid>

      <p className="note">
        Works on iPhone, Android and desktop photo editors. Guide included. Instant download via{" "}
        <a className="ink" href={STORE} target="_blank" rel="noreferrer">
          Gumroad
        </a>
        .
      </p>
    </Section>
  );
};

const Section = styled.section`
  padding: 4rem 0 8rem;

  .note {
    margin-top: 1.6rem;
    font-size: 1.4rem;
    color: #64748b;
  }
  .dark & .note {
    color: #94a3b8;
  }
  .ink {
    color: #0f172a;
    text-decoration: underline;
    text-decoration-color: #14b8a6;
    text-underline-offset: 4px;
  }
  .dark & .ink {
    color: #e5e7eb;
  }
  .ink:hover {
    color: #14b8a6;
  }
`;

const Grid = styled.div`
  display: grid;
  gap: 1.6rem;
  grid-template-columns: repeat(5, minmax(0, 1fr));

  .tile {
    position: relative;
    overflow: hidden;
    isolation: isolate;
    display: flex;
    flex-direction: column;
    border-radius: 2.4rem;
    border: 1px solid #e2e8f0;
    background: #fff;
    transition: border-color 0.3s;
  }
  .dark & .tile {
    border-color: rgba(255, 255, 255, 0.07);
    background: #111827;
  }
  .tile:hover {
    border-color: rgba(45, 212, 191, 0.35);
  }
  /* Cursor spotlight */
  .tile::before {
    content: "";
    position: absolute;
    inset: 0;
    z-index: -1;
    opacity: 0;
    transition: opacity 0.3s;
    background: radial-gradient(
      420px circle at var(--x, 50%) var(--y, 50%),
      rgba(45, 212, 191, 0.12),
      transparent 45%
    );
  }
  &:hover .tile::before {
    opacity: 1;
  }
  .feat {
    grid-column: span 3;
  }
  .side {
    grid-column: span 2;
  }

  .cover {
    display: block;
    width: calc(100% - 3.2rem);
    aspect-ratio: 16 / 9;
    object-fit: cover;
    margin: 1.6rem 1.6rem 0;
    border-radius: 1.6rem;
    transition: transform 0.5s;
  }
  .tile:hover .cover {
    transform: scale(1.015);
  }

  .body {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;
    padding: 2.4rem 2.8rem 2.8rem;
  }
  h3 {
    font-size: 2.8rem;
    font-weight: 700;
    line-height: 1.2;
    letter-spacing: -0.02em;
    color: #0f172a;
    transition: color 0.2s;
  }
  .dark & h3 {
    color: #f1f5f9;
  }
  .tile:hover h3 {
    color: #14b8a6;
  }
  .badge {
    padding: 0.3rem 1rem;
    border-radius: 99px;
    font-size: 1.2rem;
    font-weight: 600;
    color: #0f766e;
    background: rgba(45, 212, 191, 0.15);
  }
  .dark & .badge {
    color: #5eead4;
  }
  .ex,
  .meta {
    color: #64748b;
  }
  .dark & .ex,
  .dark & .meta {
    color: #94a3b8;
  }
  .ex {
    max-width: 52ch;
    font-size: 1.6rem;
  }
  .looks {
    display: flex;
    flex-wrap: wrap;
    gap: 0.8rem;
  }
  .looks li {
    padding: 0.4rem 1.2rem;
    border-radius: 99px;
    border: 1px solid #e2e8f0;
    font-size: 1.3rem;
    color: #475569;
  }
  .dark & .looks li {
    border-color: rgba(255, 255, 255, 0.1);
    color: #cbd5e1;
  }
  .foot {
    align-self: stretch;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1.6rem;
    margin-top: auto;
    padding-top: 0.8rem;
  }
  .meta {
    font-size: 1.4rem;
  }
  .meta b {
    font-size: 1.8rem;
    color: #0f172a;
  }
  .dark & .meta b {
    color: #f1f5f9;
  }
  .cta {
    font-size: 1.5rem;
    font-weight: 600;
    color: #14b8a6;
    white-space: nowrap;
  }

  @media (max-width: 860px) {
    grid-template-columns: minmax(0, 1fr);
    .feat,
    .side {
      grid-column: auto;
    }
  }
  @media (max-width: 640px) {
    h3 {
      font-size: 2.4rem;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .cover {
      transition: none;
    }
  }
`;

export default Shop;
