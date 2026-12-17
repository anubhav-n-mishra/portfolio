"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  Mail,
  Pause,
  Play,
  Terminal,
} from "lucide-react";
import {
  SiRust,
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiPython,
  SiPostgresql,
  SiDocker,
  SiSupabase,
  SiGit,
  SiCplusplus,
  SiFastapi,
  SiWebassembly,
  SiNodedotjs,
  SiLlvm,
  SiTailwindcss,
  SiPrisma,
} from "react-icons/si";
import { portfolioData } from "@/data/portfolio";
import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "@fontsource-variable/space-grotesk";
import styles from "./Atlas.module.css";

const {
  personal,
  products,
  projects,
  contact,
  skills,
  achievements,
  certifications,
} = portfolioData;
const stack = [
  ["Rust", SiRust, "#ffa078"],
  ["TypeScript", SiTypescript, "#62aaff"],
  ["React", SiReact, "#61dafb"],
  ["Next.js", SiNextdotjs, "#ffffff"],
  ["Python", SiPython, "#ffd354"],
  ["PostgreSQL", SiPostgresql, "#90bcff"],
  ["Docker", SiDocker, "#409bff"],
  ["Supabase", SiSupabase, "#42dd98"],
  ["WebAssembly", SiWebassembly, "#a597ff"],
  ["FastAPI", SiFastapi, "#50cab9"],
  ["C++", SiCplusplus, "#7cb4ef"],
  ["Node.js", SiNodedotjs, "#8bcd70"],
  ["LLVM", SiLlvm, "#e0ebf2"],
  ["Git", SiGit, "#ff6948"],
  ["Tailwind CSS", SiTailwindcss, "#38bdf8"],
  ["Prisma", SiPrisma, "#c3b7ff"],
] as const;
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
      preserveAspectRatio="xMidYMid slice"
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

const selected = products.filter((p) => Object.hasOwn(covers, p.id));
const notes: Record<string, string> = {
  rusttrail:
    "A dropped connection shouldn’t cost a student the next lesson. I put the judge and the workspace on the same side of the network as the learner.",
  "arch-it":
    "Two people. One ticket. I use that tiny race to introduce the much larger question of what a distributed system can promise.",
  sharptrail:
    "The first lesson starts with a line of C#. The compiler arrives with the course, so a learner can run it before installing a single tool.",
  terra:
    "Land records arrived in eight spreadsheet layouts. I built an import that lets operators inspect the rows before committing them, then made licence verification work offline on customer hardware.",
};

export default function Atlas() {
  const hero = useRef<HTMLElement>(null);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const el = hero.current!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (paused || reduced.matches) return;
    let frame = 0;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() =>
        el.style.setProperty(
          "--x",
          String(e.clientX / window.innerWidth - 0.5),
        ),
      );
    };
    el.addEventListener("pointermove", move);
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) =>
          entry.target.classList.toggle(styles.visible, entry.isIntersecting),
        ),
      { threshold: 0.05 },
    );
    document
      .querySelectorAll("article, ." + styles.tools)
      .forEach((node) => observer.observe(node));
    return () => {
      el.removeEventListener("pointermove", move);
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [paused]);
  return (
    <main className={styles.page} id="top" data-paused={paused}>
      <section ref={hero} className={styles.hero}>
        <div className={styles.sky} aria-hidden="true">
          {Array.from({ length: 94 }, (_, i) => (
            <i
              key={i}
              style={{
                left: ((i * 73.413) % 100) + "%",
                top: ((i * i * 1.437) % 63) + "%",
                animationDelay: -i * 0.33 + "s",
              }}
            />
          ))}
          <div className={styles.sun}>
            <div />
            <div />
          </div>
          <div className={styles.meteor} />
          {[0, 1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className={styles.ridge}
              style={{
                backgroundImage: "url(/range-" + i + ".webp)",
                transform:
                  "translateX(calc(var(--x,0) * " + (i + 1) * 7 + "px))",
              }}
            />
          ))}
        </div>
        <header>
          <a
            href="#top"
            aria-label="Anubhav Mishra home"
            className={styles.brand}
          >
            <svg
              viewBox="0 0 46 36"
              width="44"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              aria-hidden="true"
            >
              <path d="M2 32 17 5 32 32H21L15 21M23 15 29 5 44 32H36" />
            </svg>
          </a>
          <a href="#work">Work</a>
          <a href="#stack">Stack</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
          <a className={styles.ide} href="#ide">
            <Terminal size={17} />
            Open IDE
          </a>
        </header>
        <div className={styles.intro}>
          <small>
            <b /> {personal.title}
          </small>
          <h1>
            Anubhav
            <br />
            <em>Mishra</em>
          </h1>
          <p>
            I follow the work into the field. From a land office to a laptop
            without Wi-Fi, I build software for the conditions I find there.
          </p>
          <nav>
            <a href="#work">
              Explore work <ArrowDown />
            </a>
            <a href={contact.resume} download>
              Résumé <Download />
            </a>
          </nav>
        </div>
        <div className={styles.map} aria-label="Project shortcuts">
          <svg
            aria-hidden="true"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            <path
              d="M8 77L36 36L62 59L89 12"
              fill="none"
              stroke="#ffebce"
              strokeDasharray="3 5"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          {selected.map((p, i) => (
            <a
              key={p.id}
              href={"#" + p.id}
              style={{
                left: [8, 36, 62, 89][i] + "%",
                top: [77, 36, 59, 12][i] + "%",
              }}
            >
              <span />
              {p.name}
            </a>
          ))}
        </div>
        <div className={styles.axis}>
          <small>12°18′ N · 76°39′ E &nbsp; / &nbsp; Mysore, IN</small>
          <button
            aria-label={paused ? "Play motion" : "Pause motion"}
            onClick={() => setPaused(!paused)}
          >
            {paused ? <Play /> : <Pause />}
          </button>
        </div>
      </section>
      <section id="stack" className={styles.tools}>
        <small>01 &nbsp; / &nbsp; Technology</small>
        <h2>
          Tools of the <em>trade.</em>
        </h2>
        <div>
          {stack.map(([name, Icon, color], i) => (
            <figure key={name} style={{ animationDelay: i * 45 + "ms" }}>
              <Icon color={color} aria-hidden="true" />
              <figcaption>{name}</figcaption>
            </figure>
          ))}
        </div>
        <details>
          <summary>Full stack &amp; interests</summary>
          {Object.values(skills).map((group) => (
            <p key={group.label}>
              <strong>{group.label}</strong>
              <br />
              {group.items.join(" · ")}
            </p>
          ))}
        </details>
      </section>
      <section id="work" className={styles.work}>
        <small>02 &nbsp; / &nbsp; Selected work</small>
        <h2>
          Dispatches from <em>the field.</em>
        </h2>
        {selected.map((p, i) => (
          <article id={p.id} key={p.id}>
            <a
              className={styles.art}
              href={p.url}
              target="_blank"
              rel="noreferrer"
              aria-label={"Visit " + p.name}
            >
              <Cover id={p.id as keyof typeof covers} />
              <span>0{i + 1} / 04</span>
            </a>
            <div>
              <small>{p.note ?? p.tagline}</small>
              <h3>
                <a href={p.url}>
                  {p.name}
                  <ArrowUpRight />
                </a>
              </h3>
              <p>{p.description}</p>
              <small>{p.tech.slice(0, 4).join(" · ")}</small>
              <details>
                <summary>Field note</summary>
                <p>{notes[p.id]}</p>
              </details>
              <nav>
                <a href={p.url}>
                  Visit <ArrowUpRight />
                </a>
                {p.repo && (
                  <a href={p.repo}>
                    <Github /> Source
                  </a>
                )}
              </nav>
            </div>
          </article>
        ))}
        <h3>Project archive</h3>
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
                  <Github />
                  Source
                </a>
              )}
            </nav>
          </details>
        ))}
      </section>
      <section id="about" className={styles.about}>
        <div>
          <small>03 &nbsp; / &nbsp; About</small>
          <h2>
            Close to <em>the ground.</em>
          </h2>
          <p>
            At Amvelt Venture Studios, I led eight people across four products.
            For Rajasthan Police housing, I sat down with administrators to
            understand who should see which records. The answer became two
            independent permissions, one for district and one for department.
          </p>
          <p>
            I’ve also led a team building an x86 operating system and written a
            language with an LLVM backend. Today I’m at Infosys in Mysore,
            training in Java and database systems.
          </p>
          <p>
            {personal.education.degree} · {personal.education.university}
          </p>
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
        </div>
        <Image
          src={personal.avatar}
          alt="Anubhav Mishra"
          width={464}
          height={560}
        />
      </section>
      <section id="contact" className={styles.contact}>
        <small>04 &nbsp; / &nbsp; Contact</small>
        <h2>
          Where does your <em>code live?</em>
        </h2>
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
          <a href={contact.resume} download>
            Résumé <Download />
          </a>
          <a href="#top">Top ↑</a>
        </footer>
      </section>
    </main>
  );
}
