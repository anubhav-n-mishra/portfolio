"use client";
import Print, { prints } from "./Print";
import Overture from "./Overture";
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
const selected = products.filter((p) => Object.hasOwn(prints, p.id));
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
    const scene = el.parentElement!;
    const page = scene.parentElement!;
    // Only reserve scroll distance once the scroll handler can drive the scene.
    scene.dataset.ready = "";
    const controls = el.querySelectorAll<HTMLElement>(
      "header, ." + styles.intro + ", ." + styles.map,
    );
    let scrollFrame = 0;
    const paint = () => {
      scrollFrame = 0;
      const travel = scene.offsetHeight - el.offsetHeight;
      const offset = Math.max(0, el.offsetHeight - innerHeight);
      const progress =
        travel > 0 ? Math.min(1, Math.max(0, (scrollY - offset) / travel)) : 0;
      page.style.setProperty(
        "--read",
        String(
          scrollY /
            Math.max(1, document.documentElement.scrollHeight - innerHeight),
        ),
      );
      el.style.setProperty("--offset", -offset + "px");
      el.style.setProperty("--p", String(progress));
      controls.forEach((node) => {
        const hidden = progress > 0.4;
        if (node.inert !== hidden) node.inert = hidden;
      });
    };
    const scroll = () => {
      if (!scrollFrame) scrollFrame = requestAnimationFrame(paint);
    };
    paint();
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("resize", scroll);
    reduced.addEventListener("change", scroll);
    let frame = 0;
    const move = (e: PointerEvent) => {
      if (paused || reduced.matches || e.pointerType !== "mouse") return;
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
      { threshold: 0.09, rootMargin: "0px 0px -6% 0px" },
    );
    document
      .querySelectorAll("article, h2, figure, section img")
      .forEach((node) => observer.observe(node));
    return () => {
      el.removeEventListener("pointermove", move);
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("resize", scroll);
      reduced.removeEventListener("change", scroll);
      cancelAnimationFrame(scrollFrame);
    };
  }, [paused]);
  return (
    <main className={styles.page} id="top" data-paused={paused}>
      <Overture />
      <div className={styles.read} aria-hidden="true" />
      <div className={styles.scene}>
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
              <span className={styles.eclipse} />
              <div />
              <div />
            </div>
            <div className={styles.meteor} />
            <svg className={styles.flock} viewBox="0 0 200 80">
              {[
                [25, 63],
                [52, 47],
                [91, 35],
                [130, 17],
                [159, 39],
                [181, 54],
                [98, 61],
              ].map(([x, y], i) => (
                <g
                  key={x}
                  transform={`translate(${x} ${y}) scale(${0.55 + (i % 3) * 0.18})`}
                >
                  <path
                    d="M-13 -6Q-6 -7 0 0Q6 -7 13 -6Q6 -4 0 3Q-6 -4 -13 -6"
                    style={{ animationDelay: -i * 0.14 + "s" }}
                  />
                </g>
              ))}
            </svg>
            {[0, 1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className={styles.ridge}
                style={{
                  scale: "calc(1 + var(--p,0) * " + (0.12 + i * 0.22) + ")",
                  translate: "0 calc(var(--p,0) * " + (26 - i * 6) + "%)",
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
              <span>
                <strong>Anubhav</strong>
              </span>
              <span>
                <em>Mishra</em>
              </span>
            </h1>
            <p>
              I build software where it’s used. Sometimes that’s a land office
              with patchy internet. Sometimes it’s a Rust compiler in a browser
              tab.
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
          <div className={styles.poem}>
            <span>Where the signal ends,</span>
            <em>the code keeps running.</em>
          </div>
          <div className={styles.axis}>
            <a
              href="#stack"
              className={styles.cue}
              aria-label="Scroll to technology"
            >
              <ArrowDown />
            </a>
            <small>12°18′ N · 76°39′ E &nbsp; / &nbsp; Mysore, IN</small>
            <button
              aria-label={paused ? "Play motion" : "Pause motion"}
              onClick={() => {
                // Keep the controls in view when changing the scroll runway.
                const bottom = Math.max(0, hero.current!.offsetHeight - innerHeight);
                window.scrollTo({top: Math.min(scrollY, bottom), behavior: "instant"});
                setPaused(!paused);
              }}
            >
              {paused ? <Play /> : <Pause />}
            </button>
          </div>
        </section>
      </div>
      <section id="stack" className={styles.tools}>
        <small>01 &nbsp; / &nbsp; Technology</small>
        <h2>
          Tools of the <em>trade.</em>
        </h2>
        <div>
          {stack.map(([name, Icon, color], i) => (
            <figure key={name} style={{ animationDelay: (i % 4) * 80 + "ms" }}>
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
              <Print id={p.id as keyof typeof prints} />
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
          ...products.filter((p) => !Object.hasOwn(prints, p.id)),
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
