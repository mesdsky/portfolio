import Image from "next/image";
import { ArrowDownRight, ArrowUpRight, Download, Copy } from "lucide-react";
import { profile, interests, facts, mfc, experience, awards, education, toolkit, sites } from "@/content";
import { Nav } from "@/components/Nav";
import { Motion } from "@/components/Motion";
import { HeroScene } from "@/components/HeroScene";
import { Pipeline, StackCalc } from "@/components/Mfc";

const Diamond = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 1 23 12 12 23 1 12Z" fill="currentColor" />
  </svg>
);

// Manila-folder tab + headline. `num` is the file number, `label` the folder name.
function SectionHead({ num, label, title, children }: { num: string; label: string; title: React.ReactNode; children?: React.ReactNode }) {
  return (
    <header className="section-head">
      <div>
        <FileTab num={num} label={label} />
        <h2 className="display-xl" data-lines>{title}</h2>
      </div>
      {children && <p className="lead" data-reveal>{children}</p>}
    </header>
  );
}

const FileTab = ({ num, label }: { num: string; label: string }) => (
  <p className="file-tab" data-reveal>
    <span>File {num}</span>
    {label}
  </p>
);

const Rule = () => <div className="container-page" aria-hidden="true"><div className="file-rule" /></div>;

// Sparkline from start→end; shape only, endpoints are the paper's values.
function sparkPath(trend: string) {
  return trend === "down" ? "M4 10 C 60 12, 120 22, 196 50" : "M4 50 C 80 46, 130 34, 196 8";
}

export default function Home() {
  const loop = [...interests, ...interests];
  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>

      <div className="preloader" aria-hidden="true">
        <div className="preloader-screen">
          <p className="boot-line">NHZ/OS · ELECTRICAL DIVISION</p>
          <p className="boot-line">&gt; LOCATING SUBJECT ...... DEPOK, ID</p>
          <p className="boot-line">&gt; RETRIEVING FILE ....... EE-24</p>
          <p className="boot-line">&gt; CHARGING CELLS ........ 0.255 V EACH</p>
          <div className="preloader-count">0%</div>
          <div className="preloader-bar"><i /></div>
        </div>
      </div>

      <div className="scroll-progress" aria-hidden="true" />
      <div className="cursor-ring" aria-hidden="true" />
      <div className="paper-grain" aria-hidden="true" />
      <div className="crt-lines" aria-hidden="true" />

      <Nav />
      <Motion />

      <main id="main">
        {/* ---------------- HERO ---------------- */}
        <section className="hero" id="top">
          <HeroScene />
          <div className="hero-fade" />

          <div className="container-page hero-strip" data-hero>
            <span>Personnel record<span className="hide-sm">· Electrical Eng.</span></span>
            <span className="hide-sm">Subject · {profile.name}</span>
            <span><span className="pulse-dot" /> Status · Active</span>
          </div>

          <div className="container-page hero-grid">
            <div>
              <span className="status-chip" data-hero>
                Electrical Engineering · Universitas Indonesia
              </span>
              <h1 className="hero-name" aria-label={profile.name}>
                <span className="line-mask" aria-hidden="true"><span data-chars>Nabil</span></span>
                <span className="line-mask" aria-hidden="true"><span data-chars>Haniya</span></span>
                <span className="line-mask" aria-hidden="true"><span data-chars className="ital">Zafri</span></span>
              </h1>
              <p className="lead" data-hero>{profile.intro}</p>
              <div className="mt-8 flex flex-wrap gap-4" data-hero>
                <a href="#work" className="btn btn-solid" data-magnetic>
                  Open the file <ArrowDownRight size={18} />
                </a>
                <a href={profile.cv} className="btn" target="_blank" rel="noreferrer" data-magnetic>
                  Download CV <Download size={16} />
                </a>
              </div>
            </div>

            <div className="monitor-wrap" data-hero>
              <div className="monitor" data-tilt>
                <div className="monitor-screen">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/profile.jpg" alt="Nabil Haniya Zafri in a dark suit and white shirt" width={1333} height={2000} />
                  <span className="screen-fx" />
                  <span className="screen-hud screen-hud-top"><span><i className="rec" /> REC</span><span>SUBJECT_01</span></span>
                  <span className="screen-hud screen-hud-bottom"><span>{profile.name}</span><span>DEPOK, ID</span></span>
                </div>
                <div className="monitor-chin">
                  <span className="monitor-brand">NHZ·24</span>
                  <span className="monitor-vents" />
                  <span className="monitor-knob" />
                  <span className="monitor-knob" />
                  <span className="monitor-led" />
                </div>
              </div>
              <div className="orbit-badge" aria-hidden="true">
                <svg viewBox="0 0 100 100">
                  <defs><path id="orbit" d="M50 50 m-37 0 a37 37 0 1 1 74 0 a37 37 0 1 1 -74 0" /></defs>
                  <text><textPath href="#orbit">EE UI &apos;24 · TEKNIK ELEKTRO · FTUI ·</textPath></text>
                </svg>
                <b>&apos;24</b>
              </div>
              <span className="sticker" style={{ left: "-1.5rem", top: "18%", rotate: "-6deg" }} data-float>
                GPA {education.gpa}
              </span>
              <span className="sticker sticker-alt" style={{ right: "-1.25rem", top: "62%", rotate: "4deg" }} data-float>
                Vice Head of R&amp;D
              </span>
            </div>
          </div>

          <div className="container-page hero-meta">
            <span className="scroll-cue"><i /> Scroll to read</span>
            <span>Depok · <span data-clock>--:--</span> WIB</span>
          </div>
        </section>

        {/* ---------------- TICKER ---------------- */}
        <div className="marquee" aria-label="Interests">
          <div className="marquee-track">
            {loop.map((t, i) => (
              <span className="marquee-item" key={i} aria-hidden={i >= interests.length}>
                {t} <Diamond />
              </span>
            ))}
          </div>
        </div>

        {/* ---------------- ABOUT ---------------- */}
        <section className="section" id="about">
          <div className="container-page">
            <FileTab num="01" label="Subject profile" />
            <p className="manifesto" data-typewriter>
              I&apos;m an Electrical Engineering undergraduate at Universitas Indonesia, drawn to <em>power systems</em>,
              electrical equipment and <em>data-driven problem solving</em>. I&apos;ve led teams, managed technical projects
              and worked across academic and organisational life — and I&apos;m eager to contribute to impactful projects in
              the electrical industry.
            </p>
            <div className="fact-grid" data-stagger>
              {facts.map((f, i) => (
                <div className="fact" key={f.label}>
                  <span className="fact-idx">No. 0{i + 1}</span>
                  <span className="fact-value">
                    {f.value > 1900 ? f.value : <span data-count={f.value} data-decimals={f.decimals}>{f.value.toFixed(f.decimals)}</span>}{f.suffix}
                  </span>
                  <span className="fact-label">{f.label}</span>
                  <span className="fact-sub">{f.sub}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Rule />

        {/* ---------------- WORK ---------------- */}
        <section className="section" id="work">
          <div className="container-page">
            <SectionHead num="02" label="Selected work" title={<>Eco-Power <span className="ital">from Waste</span></>}>
              {mfc.subtitle}
            </SectionHead>

            <div className="case-top">
              <div className="cover-frame" data-reveal data-speed="-0.06">
                <span className="folder-back" aria-hidden="true"><b>EE-24 / MFC</b></span>
                <span className="paperclip" aria-hidden="true" />
                <div className="frame">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={mfc.cover} alt="Cover of the Eco-Power from Waste paper by team artWorker" width={911} height={1287} />
                </div>
                <div className="stamp" data-stamp>
                  <small>Innovation Idea · 2025</small>
                  <strong>Favorable Idea</strong>
                  <small>PT Pertamina Hulu Energi</small>
                </div>
              </div>

              <div>
                <p className="poster-title" data-lines>
                  Food waste in.<br />Electricity out.<br /><span className="accent-orange">Heavy metals down.</span>
                </p>
                <dl className="meta-list" data-stagger>
                  <div className="meta-row"><dt>Team</dt><dd>{mfc.team}</dd></div>
                  <div className="meta-row"><dt>Competition</dt><dd>{mfc.competition}</dd></div>
                  <div className="meta-row"><dt>Result</dt><dd>Favorable Idea — PT Pertamina Hulu Energi</dd></div>
                  <div className="meta-row"><dt>My part</dt><dd>{mfc.role}</dd></div>
                  <div className="meta-row"><dt>Method</dt><dd>MATLAB/Simulink model with modified Monod kinetics, then series–parallel stacking design</dd></div>
                </dl>
                <div className="mt-8 flex flex-wrap gap-4" data-reveal>
                  <a href={mfc.paper} target="_blank" rel="noreferrer" className="btn btn-solid" data-magnetic data-cursor="Read">
                    Read the paper <ArrowUpRight size={18} />
                  </a>
                </div>
              </div>
            </div>

            <Pipeline steps={mfc.steps} />

            <div className="results" data-stagger>
              {mfc.results.map((r) => (
                <div className="result" key={r.label}>
                  <span className="fact-label">{r.label}</span>
                  <span className="result-value">
                    {r.prefix}<span data-count={r.value} data-decimals={r.value % 1 ? 2 : 0}>{r.value}</span>{r.suffix}
                  </span>
                  <svg viewBox="0 0 200 58" aria-hidden="true">
                    <line className="spark-base" x1="4" y1="56" x2="196" y2="56" />
                    <path className="spark-path" d={sparkPath(r.trend)} data-draw />
                    <circle className="spark-dot" cx="196" cy={r.trend === "down" ? 50 : 8} r="4.5" />
                  </svg>
                  <span className="meta">{r.detail}</span>
                </div>
              ))}
            </div>
            <p className="fine-print">
              All figures are simulation results reported in the paper (MATLAB/Simulink). Lab validation is listed as future work.
            </p>

            <StackCalc cell={mfc.cell} design={mfc.design} />
          </div>
        </section>

        <Rule />

        {/* ---------------- WEB WORK ---------------- */}
        <section className="section" id="web">
          <div className="container-page">
            <SectionHead num="03" label="Web work" title={<>Landing pages, <span className="ital">built to convert.</span></>}>
              Beyond engineering, I design and build fast, animated landing pages for brands and products, from first sketch to a live domain.
            </SectionHead>
            <div className="sites">
              {sites.map((s, i) => (
                <article className="site-card" key={s.name} data-reveal>
                  <a href={s.href} target="_blank" rel="noreferrer" className="site-shot" data-cursor="Visit">
                    <span className="site-bar" aria-hidden="true">
                      <span>CH-0{i + 1}</span>
                      <span className="site-url">{s.url}</span>
                      <span className="site-live"><i /> Live</span>
                    </span>
                    <span className="site-screen">
                      <Image src={s.img} alt={`Homepage of ${s.name}`} width={1440} height={900} sizes="(min-width: 900px) 45vw, 100vw" />
                      <span className="screen-fx" />
                    </span>
                  </a>
                  <div className="site-body">
                    <p className="eyebrow">{s.kind}</p>
                    <h3>{s.name}</h3>
                    <p>{s.blurb}</p>
                    <div className="site-foot">
                      <div className="flex flex-wrap gap-2">{s.stack.map((t) => <span className="tag" key={t}>{t}</span>)}</div>
                      <a href={s.href} target="_blank" rel="noreferrer" className="link-border-underline meta">
                        Visit live site <ArrowUpRight size={14} className="inline" />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <Rule />

        {/* ---------------- EXPERIENCE ---------------- */}
        <section className="section" id="experience">
          <div className="container-page">
            <SectionHead num="04" label="Experience" title={<>Growing through <span className="ital">responsibility.</span></>}>
              From reviving a dormant high-school robotics team to leading R&amp;D staff at IME FTUI.
            </SectionHead>
            <div className="timeline">
              <div className="timeline-rail" aria-hidden="true"><div /></div>
              {experience.map((r) => (
                <article className="role" key={r.title}>
                  <span className="role-dot" aria-hidden="true" />
                  <p className="role-date">{r.period}</p>
                  <div className="role-card" data-reveal>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="role-org">{r.org}</span>
                      {r.current ? (
                        <span className="tag tag-orange now-tag"><span className="pulse-dot" /> Now</span>
                      ) : (
                        <span className="tag">{r.kind}</span>
                      )}
                    </div>
                    <h3>{r.title}</h3>
                    {r.blurb && <p className="role-blurb">{r.blurb}</p>}
                    <ul>{r.points.map((p) => <li key={p}>{p}</li>)}</ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------- RECOGNITION ---------------- */}
        <section className="section section-orange" id="recognition">
          <div className="container-page">
            <SectionHead num="05" label="Recognition" title={<>Proof, <span className="ital">on paper.</span></>}>
              Two innovation awards at university; robotics podiums at two competitions with the team I led in high school.
            </SectionHead>
            <div className="awards">
              {awards.map((a) => (
                <article className="award" key={a.title} data-stamp data-tilt>
                  <span className="award-mark">{a.mark}</span>
                  <h3>{a.title}</h3>
                  <span className="award-by">{a.by}</span>
                  <div className="award-foot">
                    <span>{a.note}</span>
                    <b>{a.year}</b>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------- EDUCATION + TOOLKIT ---------------- */}
        <section className="section" id="education">
          <div className="container-page">
            <SectionHead num="06" label="Education & toolkit" title={<>Learning the <span className="ital">fundamentals.</span></>}>
              Currently studying Electrical Engineering at Universitas Indonesia&apos;s Faculty of Engineering.
            </SectionHead>

            <div className="edu-card" data-reveal>
              <div>
                <p className="eyebrow">{education.school} · {education.location}</p>
                <h3 className="edu-degree">{education.degree}</h3>
                <p className="meta mt-1">{education.period}</p>
                <div className="mt-8">
                  <div className="range-head mb-2" style={{ fontSize: ".85rem" }}>
                    <span>Degree timeline</span>
                    <output data-progress-label>&nbsp;</output>
                  </div>
                  <div className="progress-track">
                    <div className="progress-fill" data-progress-start={education.start} data-progress-end={education.end} />
                  </div>
                  <div className="progress-labels"><span>Aug 2024</span><span>Aug 2028</span></div>
                </div>
              </div>
              <div className="gpa-screen">
                <p>Cumulative GPA</p>
                <p className="edu-gpa">
                  <span data-count={education.gpa} data-decimals="2">{education.gpa}</span><small> / 4.00</small>
                </p>
                <span className="screen-fx" />
              </div>
            </div>

            <div className="desk" data-desk>
              <span className="desk-hint">psst — they&apos;re draggable</span>
              {toolkit.map((g) => (
                <div className="desk-group" key={g.group}>
                  <h3>{g.group}</h3>
                  <div className="chips">
                    {g.items.map((s) => (
                      <span className="chip" data-tone={g.tone} data-drag key={s}>{s}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------- CONTACT ---------------- */}
        <section className="section contact" id="contact">
          <div className="container-page contact-grid">
            <div>
              <p className="file-tab file-tab-dark" data-reveal><span>File 07</span>Open a channel</p>
              <h2 data-lines>
                Let&apos;s build the<br /><span className="ital">next thing.</span>
              </h2>
              <p className="lead mt-6" data-reveal>Have an idea, opportunity, or good question? The door&apos;s open.</p>
              <div className="mt-10 flex flex-wrap gap-3" data-reveal>
                {profile.socials.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="btn btn-light" data-magnetic>
                    {s.label} <ArrowUpRight size={16} />
                  </a>
                ))}
                <a href={profile.cv} target="_blank" rel="noreferrer" className="btn btn-solid" data-magnetic>
                  CV <Download size={16} />
                </a>
              </div>
            </div>

            <div className="door-wrap" data-reveal>
              <a className="door" href={`mailto:${profile.email}`} data-cursor="Write">
                <span className="door-label">Write to</span>
                <span className="door-mail">{profile.email}</span>
                <span className="door-arrow"><ArrowUpRight size={22} /></span>
              </a>
              <button type="button" className="icon-btn door-copy" data-copy={profile.email} aria-label="Copy email address" title="Copy email">
                <Copy size={16} />
              </button>
            </div>
          </div>
          <p className="container-page meta contact-meta">Based in {profile.location} · <span data-clock>--:--</span> WIB</p>
        </section>
      </main>

      <footer className="container-page site-footer">
        <a href="#top" className="nav-logo"><span>NHZ</span></a>
        <p className="meta">© {new Date().getFullYear()} {profile.name} · Built with Next.js, three.js &amp; GSAP</p>
        <a href="#top" className="link-border-underline meta">Back to top ↑</a>
      </footer>
    </>
  );
}
