import React, { useEffect, useState, useRef } from "react";

/* -- content ------------------------------------------------------- */

const ME = "Aditya Anirudh Jonnalagadda";

const links = {
  email: "mailto:adi.anirudh1610@gmail.com",
  scholar: "https://scholar.google.com/citations?hl=en&user=42ePXTsAAAAJ",
  github: "https://github.com/adi-anirudh",
  linkedin: "https://www.linkedin.com/in/aditya-anirudh-jonnalagadda-297555253/",
  // x: "https://x.com/...",
  // cv: "/cv.pdf",
};

const interests = [
  "computer architecture",
  "ml systems",
  "dataflow architectures",
  "memory systems",
  "emerging memories",
  "hw–sw co-design",
];

const publications = [
  {
    year: "2026",
    title: "Repurposing Microcontroller Graphics Engines for Deep Learning Inference",
    authors:
      "Savitha Viswanadh Kandala, Rajashekar Reddy Chinthalapani, Supun Kuruppu, Aditya Anirudh Jonnalagadda, Ambuj Varshney",
    venue: "arXiv 2026",
    link: "https://arxiv.org/abs/2612.10988",
  },
  {
    year: "2026",
    title: "SPLASH: Co-Designing Flash-Aware Sparse Attention with a Virtualized HBM-HBF Hierarchy",
    authors:
      "Aditya Anirudh Jonnalagadda, Rohan Juneja, Pranav Dangi, Agasthi Haputhanthri, Wenshuo Yue, Aritra Bagchi, Bin Gao, Anurag Agrawal, Tulika Mitra",
    venue: "arXiv 2026",
    link: "https://arxiv.org/abs/2609.23816",
  },
  {
    year: "2026",
    title: "LLM-based Hardware Development with Hierarchical IRs and End-to-End Multi-Agent Workflow",
    authors:
      "Chenyang Yin, Agasthi Haputhanthri, Aditya Anirudh Jonnalagadda, Zhenyu Bai, Yuanming Song, Saranyu Chattopadhyay, Mohammad Fadiheh, Tom Zelazny, Subhasish Mitra, Tulika Mitra",
    venue: "arXiv 2026",
    link: "https://arxiv.org/abs/2608.30659",
  },
  {
    year: "2026",
    title: "Closing the Gap Between Float and Posit Hardware Efficiency",
    authors: "Aditya Anirudh Jonnalagadda, Rishi Thotli, John L. Gustafson",
    venue: "Conference on Next Generation Arithmetic 2025 · arXiv 2026",
    link: "https://arxiv.org/abs/2603.01615",
  },
  {
    year: "2025",
    title: "An Energy-Efficient Approximate Posit Multiply–Divide Unit",
    authors:
      "Rishi Thotli, Aditya Anirudh Jonnalagadda, Rushabh Hulsurkar, Uppugunduru Anil Kumar, Sreehari Veeramachaneni, Syed Ershad Ahmed, John L. Gustafson",
    venue: "Conference on Next Generation Arithmetic 2025",
    link: "https://posithub.org/An%20Energy-Efficient%20Approximate%20Posit%20Multiply%E2%80%93Divide%20Unit.pdf",
  },
  {
    year: "2025",
    title: "Energy-Efficient Decoding and Encoding Hardware for Optimized Posit Arithmetic",
    authors:
      "Aditya Anirudh Jonnalagadda, Rishi Thotli, Sreehari Veeramachaneni, Uppugunduru Anil Kumar, Syed Ershad Ahmed",
    venue: "IEEE Embedded Systems Letters 2025",
    link: "https://doi.org/10.1109/LES.2024.3485002",
  },
  {
    year: "2024",
    title: "ADEPNET: A Dynamic-Precision Efficient Posit Multiplier for Neural Networks",
    authors:
      "Aditya Anirudh Jonnalagadda, Uppugunduru Anil Kumar, Rishi Thotli, Satvik Sardesai, Sreehari Veeramachaneni, Syed Ershad Ahmed",
    venue: "IEEE Access 2024",
    link: "https://doi.org/10.1109/ACCESS.2024.3369695",
  },
  {
    year: "2023",
    title: "Design of Energy-Efficient Posit Multiplier",
    authors:
      "Aditya Anirudh Jonnalagadda, Uppugunduru Anil Kumar, Sreehari Veeramachaneni, Syed Ershad Ahmed",
    venue: "ACM GLSVLSI 2023",
    link: "https://dl.acm.org/doi/10.1145/3583781.3590227",
  },
];

const patents = [
  { title: "Oscillator Self-Calibration", status: "filed", org: "Texas Instruments" },
  { title: "On-chip Time-to-Digital Conversion Based Calibration of RC Oscillators", status: "accepted for filing", org: "Texas Instruments" },
  { title: "Efficient Off-Chip Transfer of Alpha Pixels", status: "accepted for filing", org: "Qualcomm" },
];

const experience = [
  {
    period: "2026 — now",
    org: "National University of Singapore",
    role: "PhD Student, Computer Science",
    desc: "Research in computer architecture and machine learning systems for efficient LLM inference, advised by Prof. Tulika Mitra.",
  },
  {
    period: "2024 — 2026",
    org: "Qualcomm",
    role: "Associate RTL Design Engineer",
    desc: "RTL design and microarchitectural development for XR and compute SoCs.",
  },
  {
    period: "2023 — 2024",
    org: "Texas Instruments",
    role: "Digital Design Intern",
    desc: "Architected an oscillator-trim subsystem and carried it from RTL through synthesis, physical design, SPICE characterization, timing closure, and SoC integration onto a test chip.",
  },
  {
    period: "2020 — 2024",
    org: "BITS Pilani, Hyderabad",
    role: "B.E. Electronics & Communication Engineering",
    desc: "Undergraduate research in computer architecture, low-power VLSI, FPGA systems, and computer arithmetic, resulting in peer-reviewed publications and research grants.",
  },
];

const sections = [
  ["about", "about"],
  ["research", "research"],
  ["publications", "publications"],
  ["patents", "patents"],
  ["experience", "experience"],
];

/* -- icons --------------------------------------------------------- */

const Icons = {
  email: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 3.2-8 5-8-5V6l8 5 8-5v1.2z" />
    </svg>
  ),
  x: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  ),
  scholar: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5.242 13.769 0 9.5 12 0l12 9.5-5.242 4.269C17.548 11.249 14.978 9.5 12 9.5c-2.977 0-5.548 1.748-6.758 4.269zM12 10a7 7 0 1 0 0 14 7 7 0 0 0 0-14z" />
    </svg>
  ),
  github: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 .5a11.5 11.5 0 0 0-3.636 22.41c.575.106.786-.25.786-.554 0-.273-.01-1.178-.015-2.137-3.196.694-3.87-1.356-3.87-1.356-.523-1.328-1.277-1.682-1.277-1.682-1.044-.714.079-.7.079-.7 1.154.082 1.762 1.186 1.762 1.186 1.026 1.758 2.692 1.25 3.348.956.104-.743.402-1.25.73-1.538-2.551-.29-5.234-1.276-5.234-5.678 0-1.254.448-2.28 1.183-3.084-.119-.29-.513-1.458.112-3.04 0 0 .965-.31 3.162 1.178a10.97 10.97 0 0 1 5.758 0c2.196-1.488 3.16-1.178 3.16-1.178.627 1.582.233 2.75.114 3.04.737.804 1.182 1.83 1.182 3.084 0 4.413-2.687 5.385-5.246 5.669.413.356.78 1.057.78 2.13 0 1.538-.014 2.778-.014 3.156 0 .307.208.665.792.552A11.5 11.5 0 0 0 12 .5z" />
    </svg>
  ),
  linkedin: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  ),
  cv: <span className="icon-cv" aria-hidden="true">CV</span>,
};

function SocialLinks({ className }) {
  const items = [
    { key: "email", label: "Email", href: links.email, external: false },
    { key: "x", label: "X", href: links.x, external: true },
    { key: "scholar", label: "Google Scholar", href: links.scholar, external: true },
    { key: "github", label: "GitHub", href: links.github, external: true },
    { key: "linkedin", label: "LinkedIn", href: links.linkedin, external: true },
    { key: "cv", label: "CV", href: links.cv, external: true },
  ].filter((item) => item.href);

  return (
    <div className={`icon-links ${className || ""}`}>
      {items.map((item) => (
        <a
          key={item.key}
          href={item.href}
          aria-label={item.label}
          title={item.label}
          {...(item.external ? { target: "_blank", rel: "noreferrer" } : {})}
        >
          {Icons[item.key]}
        </a>
      ))}
    </div>
  );
}

/* -- helpers ------------------------------------------------------- */

function Authors({ list }) {
  const parts = list.split(ME);
  return (
    <span>
      {parts.map((part, i) => (
        <React.Fragment key={i}>
          {part}
          {i < parts.length - 1 && <span className="me">{ME}</span>}
        </React.Fragment>
      ))}
    </span>
  );
}

function useScrollSpy(ids) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    const onScroll = () => {
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24
      ) {
        setActive(ids[ids.length - 1]);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      obs.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [ids]);
  return active;
}

/* -- app ----------------------------------------------------------- */

export default function App() {
  const [theme, setTheme] = useState(
    () => document.documentElement.getAttribute("data-theme") || "dark"
  );
  const [hasPhoto, setHasPhoto] = useState(true);
  const active = useScrollSpy(useRef(sections.map((s) => s[0])).current);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "light" ? "#f6f4ee" : "#0b0e14");
    try {
      localStorage.setItem("theme", theme);
    } catch (e) {
      /* private mode — ignore */
    }
  }, [theme]);

  return (
    <>
      <header className="topbar">
        <div className="topbar__inner">
          <span className="topbar__id">
            <b>aditya</b>@nus:~$
          </span>
          <nav className="nav">
            {sections.map(([id, label]) => (
              <a key={id} href={`#${id}`} className={active === id ? "active" : ""}>
                {label}
              </a>
            ))}
            <button
              className="toggle"
              onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
              aria-label="Toggle color theme"
            >
              {theme === "dark" ? "light" : "dark"}
            </button>
          </nav>
        </div>
      </header>

      <main>
        {/* hero */}
        <section className="hero">
          <div className="hero__top">
            <div>
              <div className="hero__cmd">
                <span className="prompt">aditya@nus</span>:~$ whoami
              </div>
              <h1>
                Aditya Anirudh
                <br />
                Jonnalagadda
                <span className="cursor" aria-hidden="true" />
              </h1>
              <p className="hero__role">
                PhD Student · Computer Architecture &amp; Machine Learning Systems · National University of Singapore
              </p>
            </div>

            {hasPhoto && (
              <img
                className="avatar"
                src="/aditya.jpg"
                alt="Aditya Anirudh Jonnalagadda"
                onError={() => setHasPhoto(false)}
              />
            )}
          </div>

          <p className="hero__tagline">
            I work on <b>computer architecture and systems for efficient AI
            inference</b>, addressing the memory and data-movement bottlenecks
            of modern models.
          </p>

          <SocialLinks className="hero__links" />
        </section>

        {/* about */}
        <section id="about" className="sec prose">
          <h2 className="sec-head">
            <span className="prompt">&gt;</span> about
          </h2>
          <p>
            I am a PhD student in Computer Science at the National University of
            Singapore, advised by Prof. Tulika Mitra, working at the
            intersection of{" "}
            <b>computer architecture and machine learning systems</b>. As models
            scale, LLM inference performance and energy are increasingly
            dictated by memory bandwidth and data movement rather than
            arithmetic throughput. My research addresses this through{" "}
            <b>dataflow architectures, custom memory systems, and architectures
            for emerging technologies such as 3D-stacked memory</b>, alongside
            hardware–software co-design to accelerate modern ML workloads.
          </p>
          <p>
            Before my PhD, I worked at <b>Qualcomm</b> as an RTL design
            engineer on the architecture and microarchitecture of XR and compute
            SoCs. Earlier, at <b>Texas Instruments</b>, I architected an
            oscillator-trim subsystem and carried it through the full ASIC
            design flow into a test chip, resulting in multiple patent filings.
            I hold a B.E. in Electronics and Communication Engineering from BITS
            Pilani, Hyderabad, where I also researched hardware-efficient{" "}
            <b>posit arithmetic</b> in collaboration with Dr.{" "}
            <a href="https://en.wikipedia.org/wiki/John_Gustafson_(scientist)" target="_blank" rel="noreferrer">
              John Gustafson
            </a>
            .
          </p>
        </section>

        {/* research */}
        <section id="research" className="sec">
          <h2 className="sec-head">
            <span className="prompt">&gt;</span> research
          </h2>
          <ul className="tags">
            {interests.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </section>

        {/* publications */}
        <section id="publications" className="sec">
          <h2 className="sec-head">
            <span className="prompt">&gt;</span> publications
          </h2>
          <div className="pubs">
            {publications.map((p, i) => {
              const showYear = i === 0 || p.year !== publications[i - 1].year;
              return (
                <article className="pub" key={p.title}>
                  <div className="pub__year">{showYear ? p.year || "·" : ""}</div>
                  <div>
                    {p.link ? (
                      <a className="pub__title" href={p.link} target="_blank" rel="noreferrer">
                        {p.title} <span className="arrow">↗</span>
                      </a>
                    ) : (
                      <span className="pub__title">{p.title}</span>
                    )}
                    <div className="pub__authors">
                      <Authors list={p.authors} />
                    </div>
                    <div className="pub__venue">{p.venue}</div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* patents */}
        <section id="patents" className="sec">
          <h2 className="sec-head">
            <span className="prompt">&gt;</span> patents
          </h2>
          <div className="patents">
            {patents.map((p) => (
              <article className="patent" key={p.title}>
                <div className="patent__title">{p.title}</div>
                <div className="patent__meta">
                  <span className="patent__status">{p.status}</span>
                  <span>{p.org}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* experience */}
        <section id="experience" className="sec">
          <h2 className="sec-head">
            <span className="prompt">&gt;</span> experience
          </h2>
          <div className="xp">
            {experience.map((e) => (
              <article className="job" key={e.org}>
                <div className="job__period">{e.period}</div>
                <div>
                  <div className="job__org">{e.org}</div>
                  <div className="job__role">{e.role}</div>
                  <div className="job__desc">{e.desc}</div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* contact */}
        <footer className="footer">
          <h2 className="sec-head">
            <span className="prompt">&gt;</span> contact
          </h2>
          <SocialLinks className="footer__links" />
          <div className="footer__prompt">
            <span className="prompt">aditya@nus</span>:~$ <span className="cursor" aria-hidden="true" />
          </div>
          <div className="footer__copy">© 2026 Aditya Anirudh Jonnalagadda</div>
        </footer>
      </main>
    </>
  );
}
