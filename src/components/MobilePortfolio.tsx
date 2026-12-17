import Image from "next/image";
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  Mail,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import styles from "./MobilePortfolio.module.css";

const {
  personal,
  products,
  projects,
  contact,
  skills,
  certifications,
  achievements,
} = portfolioData;
const covers = {
  rusttrail: [
    "#ff7749",
    "RUST",
    "M0 134 65 90 103 105 193 24 245 81 285 67 360 131",
  ],
  "arch-it": [
    "#8bc2ff",
    "SYS",
    "M0 104H55V60H97V98H160V25H212V78H276V48H318V114H360",
  ],
  sharptrail: ["#bd9bff", "C#", "M0 100Q48 8 107 89T212 78T360 109"],
  terra: ["#bcda82", "GIS", "M0 42Q55 117 142 64T265 72T360 66"],
} as const;

function Cover({ id }: { id: keyof typeof covers }) {
  const [color, label, ridge] = covers[id];
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 360 148"
      className={styles.cover}
      style={{ background: color }}
    >
      <circle cx="273" cy="52" r="33" fill="#fff2cb" />
      <text
        x="16"
        y="26"
        fontFamily="monospace"
        fontSize="11"
        letterSpacing="2"
        fill="#201f1c"
      >
        {label}
      </text>
      {Array.from({ length: 24 }, (_, i) => (
        <path
          key={i}
          d={ridge + "V220H0Z"}
          transform={`translate(${-i * 3} ${i * 5}) scale(1.2 1)`}
          stroke="#201f1c"
          strokeWidth={1 + i * 0.11}
          fill={color}
        />
      ))}
    </svg>
  );
}

export default function MobilePortfolio() {
  return (
    <main className={styles.page} id="top">
      <header>
        <Image src={personal.avatar} alt="" width={42} height={42} />
        <a href="#work">Work</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </header>
      <section className={styles.hero}>
        <small>Product engineer · {personal.location}</small>
        <h1>
          Anubhav
          <br />
          <em>Mishra</em>
          <span>.</span>
        </h1>
        <p>
          I build software for the browser, from offline programming courses to
          maps that help energy teams manage land.
        </p>
        <nav>
          <a href="#work">
            View work <ArrowDown />
          </a>
          <a href={contact.resume} download>
            Résumé <Download />
          </a>
        </nav>
      </section>
      <section id="work">
        <h2>Selected work</h2>
        {products
          .filter((p) => Object.hasOwn(covers, p.id))
          .map((p) => (
            <article key={p.id}>
              <a href={p.url} target="_blank" rel="noreferrer">
                <Cover id={p.id as keyof typeof covers} />
                <h3>
                  {p.name} <ArrowUpRight />
                </h3>
              </a>
              <p>{p.description}</p>
              <footer>
                <small>{p.note ?? p.tech.slice(0, 3).join(" · ")}</small>
                {p.repo && (
                  <a href={p.repo}>
                    <Github /> Source
                  </a>
                )}
              </footer>
            </article>
          ))}
        <h2>More projects</h2>
        {[
          ...products.filter((p) => !Object.hasOwn(covers, p.id)),
          ...projects,
        ].map((p) => (
          <details key={p.id}>
            <summary>{p.name}</summary>
            <p>{p.description}</p>
            <nav>
              {"url" in p && p.url && (
                <a href={p.url}>
                  Visit <ArrowUpRight />
                </a>
              )}
              {p.repo && (
                <a href={p.repo}>
                  Source <Github />
                </a>
              )}
            </nav>
          </details>
        ))}
      </section>
      <section id="about">
        <h2>About me</h2>
        <p>
          I’m a trainee at Infosys in Mysore, working with Java and databases.
          At Amvelt Venture Studios, I led eight people across four products,
          including Terra and a housing portal for Rajasthan Police.
        </p>
        <p>
          {personal.education.degree} · {personal.education.university}
        </p>
        <details>
          <summary>Skills</summary>
          {Object.values(skills).map((group) => (
            <p key={group.label}>
              <strong>{group.label}</strong>
              <br />
              {group.items.join(", ")}
            </p>
          ))}
        </details>
        <details>
          <summary>Awards &amp; certifications</summary>
          {achievements.map((a) => (
            <p key={a.title}>
              {a.year} · {a.title}
            </p>
          ))}
          {certifications.map((c) => (
            <p key={c}>{c}</p>
          ))}
        </details>
      </section>
      <section id="contact">
        <h2>Get in touch</h2>
        <a href={"mailto:" + contact.email}>
          <Mail />
          {contact.email}
        </a>
        <footer>
          <a href={contact.github}>
            <Github />
            GitHub
          </a>
          <a href={contact.linkedin}>
            <Linkedin />
            LinkedIn
          </a>
          <a href="#top">Top ↑</a>
        </footer>
      </section>
    </main>
  );
}
