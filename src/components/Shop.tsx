import { useState } from "react";
import styled from "styled-components";

const STORE = "https://sunkabhanu.gumroad.com";
const COVER = "https://public-files.gumroad.com/4gvp1nwiuk6c88izjhz67b1mptjp";

// Same left-to-right order as the strips on the cover image.
const LOOKS: [string, string][] = [
  ["Bella", "Soft and natural, with richer pinks"],
  ["Kuro", "Strong, deep black and white"],
  ["Perfecto", "Clean, natural colour with an aesthetic touch"],
  ["Ricordo", "Faded and bright, like an old memory, with bold reds"],
  ["Tideglow", "High contrast, teal shadows, cream highlights"],
];

const Shop = () => {
  // Hover (desktop) or tap (phone) only selects a look. Buying happens on the two buttons.
  const [active, setActive] = useState(2);
  const [name, desc] = LOOKS[active];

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
          I shoot photos too. Pick a look to see how it grades.
        </p>
      </header>

      <div className="viewer" style={{ backgroundImage: `url(${COVER})` }} {...aos(0)}>
        <div className="cols" role="tablist" aria-label="LUT looks">
          {LOOKS.map(([n], i) => (
            <button
              key={n}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-label={n}
              className={i === active ? "on" : undefined}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
            />
          ))}
        </div>
      </div>

      <div className="look" aria-live="polite" {...aos(1)}>
        <span className="name">{name}</span>
        <span className="desc">{desc}</span>
      </div>

      <div className="tickets" {...aos(2)}>
        <a className="tk" href={`${STORE}/l/perfecto`} target="_blank" rel="noreferrer">
          <div>
            <span className="price">₹999</span>
            <small>Perfecto only · 1 LUT</small>
          </div>
          <span className="btn">Get it</span>
        </a>
        <a className="tk best" href={`${STORE}/l/everything-pack`} target="_blank" rel="noreferrer">
          <div>
            <span className="price">₹1,799</span>
            <small>All 5 looks · less than 2 Perfectos</small>
          </div>
          <span className="btn">Get the pack →</span>
        </a>
      </div>

      <p className="note">
        .cube files with a guide for iPhone, Android and photo editors. Instant download via{" "}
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

  /* Look explorer: the pack cover, split into its 5 strips */
  .viewer {
    position: relative;
    aspect-ratio: 1005 / 565;
    border-radius: 2.4rem;
    overflow: hidden;
    background: center / cover no-repeat;
  }
  .cols {
    position: absolute;
    inset: 0;
    display: grid;
    grid-template-columns: repeat(5, 1fr);
  }
  .cols button {
    cursor: pointer;
    transition: background 0.25s, box-shadow 0.25s;
  }
  .viewer:hover .cols button {
    background: rgba(5, 8, 15, 0.62);
  }
  .viewer .cols button.on {
    background: transparent;
    box-shadow: inset 0 0 0 2px #2dd4bf;
  }
  .cols button:focus-visible {
    outline: none;
    box-shadow: inset 0 0 0 3px #2dd4bf;
  }

  .look {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 1.6rem;
    padding: 2rem 0.4rem 2.4rem;
    border-bottom: 1px solid #e2e8f0;
  }
  .dark & .look {
    border-color: rgba(255, 255, 255, 0.08);
  }
  .name {
    font: italic 400 3.6rem/1 Georgia, "Times New Roman", serif;
    color: #0f172a;
  }
  .dark & .name {
    color: #f8fafc;
  }
  .desc {
    max-width: 60%;
    text-align: right;
    font-size: 1.6rem;
    color: #64748b;
  }
  .dark & .desc {
    color: #94a3b8;
  }

  /* Buy tickets */
  .tickets {
    display: grid;
    grid-template-columns: 1fr 1.25fr;
    gap: 1.6rem;
    margin-top: 2.4rem;
  }
  .tk {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1.6rem;
    padding: 2rem 2.4rem;
    border-radius: 1.8rem;
    border: 1px dashed #cbd5e1;
    transition: border-color 0.25s, transform 0.25s;
  }
  .dark & .tk {
    border-color: rgba(255, 255, 255, 0.18);
  }
  .tk.best,
  .dark & .tk.best {
    border: 1px solid #14b8a6;
    background: rgba(45, 212, 191, 0.07);
  }
  .tk:hover {
    border-color: #14b8a6;
    transform: translateY(-2px);
  }
  .price {
    font-size: 2.6rem;
    font-weight: 700;
    line-height: 1;
    color: #0f172a;
  }
  .dark & .price {
    color: #f8fafc;
  }
  .tk small {
    display: block;
    margin-top: 0.6rem;
    font-size: 1.3rem;
    color: #64748b;
  }
  .dark & .tk small {
    color: #94a3b8;
  }
  .btn {
    padding: 0.9rem 1.6rem;
    border-radius: 99px;
    border: 1px solid #14b8a6;
    font-size: 1.4rem;
    font-weight: 600;
    white-space: nowrap;
    color: #0d9488;
  }
  .dark & .btn {
    color: #2dd4bf;
  }
  .best .btn,
  .dark & .best .btn {
    background: #2dd4bf;
    border-color: #2dd4bf;
    color: #0b1121;
  }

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

  @media (max-width: 640px) {
    .viewer {
      border-radius: 1.6rem;
    }
    .look {
      flex-direction: column;
      gap: 0.8rem;
    }
    .name {
      font-size: 3rem;
    }
    .desc {
      max-width: none;
      text-align: left;
    }
    .tickets {
      grid-template-columns: minmax(0, 1fr);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .cols button,
    .tk {
      transition: none;
    }
  }
`;

export default Shop;
