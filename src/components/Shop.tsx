import { useEffect, useState } from "react";
import styled from "styled-components";

const STORE = "https://sunkabhanu.gumroad.com";

// [name, description, photo crop position]
const LOOKS: [string, string, string][] = [
  ["Kuro", "Strong, deep black and white", "center"],
  ["Tideglow", "High contrast, teal shadows, cream highlights", "50% 71%"],
  ["Perfecto", "Clean, natural colour with an aesthetic touch", "50% 62%"],
  ["Ricordo", "Faded and bright, like an old memory, with bold reds", "50% 62%"],
  ["Bella", "Soft and natural, with richer pinks", "center"],
];

// Rupees for visitors in India, dollars for everyone else.
// ponytail: timezone guess, no geo-IP; a VPN or travel shows the other currency.
const IN_INDIA = /Asia\/(Kolkata|Calcutta)/.test(Intl.DateTimeFormat().resolvedOptions().timeZone);
const PRICE = IN_INDIA
  ? { one: "₹999", pack: "₹1,799", perLook: "₹360" }
  : { one: "$10", pack: "$20", perLook: "$4" };

const Shop = () => {
  // A click only opens a look wide. Buying happens on the two tickets.
  const [active, setActive] = useState(0);
  // Auto-advance every 4s until the visitor clicks a look; never with reduced motion.
  const [auto, setAuto] = useState(() => !window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  useEffect(() => {
    if (!auto) return;
    const id = setInterval(() => setActive((i) => (i + 1) % LOOKS.length), 4000);
    return () => clearInterval(id);
  }, [auto]);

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
          I shoot photos too. Click a look to open it.
        </p>
      </header>

      <div className="strip" role="tablist" aria-label="LUT looks" {...aos(0)}>
        {LOOKS.map(([name, desc, pos], i) => (
          <button
            key={name}
            type="button"
            role="tab"
            aria-selected={i === active}
            className={i === active ? "panel on" : "panel"}
            onClick={() => {
              setAuto(false);
              setActive(i);
            }}
          >
            <img
              src={`/presets/${name.toLowerCase()}.jpg`}
              alt={`Graded with ${name}`}
              style={{ objectPosition: pos }}
              loading="lazy"
            />
            <span className="tab">{name}</span>
            <span className="cap">
              <span className="name">{name}</span>
              <span className="desc">{desc}</span>
            </span>
          </button>
        ))}
      </div>

      <div className="tickets" {...aos(1)}>
        <a className="tk" href={`${STORE}/l/perfecto`} target="_blank" rel="noreferrer">
          <div>
            <span className="price">{PRICE.one}</span>
            <small>Perfecto only · 1 LUT</small>
          </div>
          <span className="btn">Get it</span>
        </a>
        <a className="tk best" href={`${STORE}/l/everything-pack`} target="_blank" rel="noreferrer">
          <div>
            <span className="price">{PRICE.pack}</span>
            <small>All 5 looks · {PRICE.perLook} a look</small>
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

  /* Accordion of 5 photos: the open one takes most of the width */
  .strip {
    display: flex;
    gap: 0.8rem;
    height: 52rem;
  }
  .panel {
    position: relative;
    flex: 1 1 0;
    min-width: 0;
    overflow: hidden;
    border-radius: 2rem;
    cursor: pointer;
    transition: flex-grow 0.6s cubic-bezier(0.22, 1, 0.36, 1);
  }
  .panel.on {
    flex-grow: 6;
    cursor: default;
  }
  .panel img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    filter: brightness(0.6);
    transition: filter 0.4s, transform 0.6s;
  }
  .panel:hover img {
    filter: brightness(0.85);
  }
  .panel.on img {
    filter: none;
  }
  .panel:focus-visible {
    outline: 3px solid #2dd4bf;
    outline-offset: 2px;
  }

  /* Closed: vertical name. Open: name and description at the bottom. */
  .tab {
    position: absolute;
    left: 50%;
    bottom: 2rem;
    transform: translateX(-50%) rotate(180deg);
    writing-mode: vertical-rl;
    font-size: 1.3rem;
    font-weight: 600;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: #fff;
    transition: opacity 0.3s;
  }
  .panel.on .tab {
    opacity: 0;
  }
  .cap {
    position: absolute;
    inset: auto 0 0 0;
    display: flex;
    flex-direction: column;
    gap: 0.6rem;
    padding: 6rem 2.4rem 2.4rem;
    text-align: left;
    background: linear-gradient(to top, rgba(5, 8, 15, 0.85), transparent);
    opacity: 0;
    transform: translateY(1rem);
    transition: opacity 0.3s, transform 0.3s;
  }
  .panel.on .cap {
    opacity: 1;
    transform: none;
    transition-delay: 0.25s;
  }
  .name {
    font: italic 400 3.6rem/1 Georgia, "Times New Roman", serif;
    color: #fff;
  }
  .desc {
    font-size: 1.5rem;
    color: #e2e8f0;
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
    .strip {
      height: 42rem;
      gap: 0.5rem;
    }
    .panel {
      border-radius: 1.4rem;
    }
    .cap {
      padding: 4rem 1.6rem 1.6rem;
    }
    .name {
      font-size: 2.8rem;
    }
    .desc {
      font-size: 1.3rem;
    }
    .tickets {
      grid-template-columns: minmax(0, 1fr);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .panel,
    .panel img,
    .cap,
    .tk {
      transition: none;
    }
  }
`;

export default Shop;
