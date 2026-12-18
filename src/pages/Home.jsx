import {
  ArrowUpRight,
  FileDown,
  Clapperboard,
  PanelsTopLeft,
  Users,
  Mail,
  Search,
  Megaphone,
  BookOpen,
  GraduationCap,
  Flag,
  MousePointerClick,
  Mic,
  PenLine,
} from "lucide-react";
import { useState } from "react";
import { portfolio } from "../data/portfolioData";
import SectionDeck from "../components/SectionDeck";

const cvUrl = __HAS_CV__ ? import.meta.env.BASE_URL + portfolio.cv : null;

function CvBadge() {
  const icon = <FileDown aria-hidden="true" />;
  const label = cvUrl
    ? "Download Tiyasha Sen's CV (PDF)"
    : "CV currently unavailable";
  return cvUrl ? (
    <a
      className="cv-badge"
      href={cvUrl}
      download
      aria-label={label}
      title={label}
    >
      {icon}
    </a>
  ) : (
    <span className="cv-badge" role="img" aria-label={label} title={label}>
      {icon}
    </span>
  );
}

const categories = [Clapperboard, PanelsTopLeft, Users, Mail, Search];
const gallery = [
  [
    Megaphone,
    "Billboard",
    "Billboard copy",
    "Few words, big job, a few seconds of attention.",
  ],
  [
    BookOpen,
    "Brochure",
    "Brochures & pamphlets",
    "Course and campaign collateral.",
  ],
  [
    GraduationCap,
    "Collab brochure",
    "University collab brochure",
    "Written and built with Claude Code.",
  ],
  [Flag, "Standee", "Banners & standees", "Office and event branding."],
  [
    MousePointerClick,
    "Meta ad",
    "Meta ad creatives",
    "Copy for paid social statics.",
  ],
  [
    Mic,
    "Podcast post",
    "Podcast communication",
    "Episode promos and announcements.",
  ],
  [PenLine, "Article", "Blogs & Substack", "Long-form writing with a point."],
];

function Artwork({ icon: Icon, label, image }) {
  return (
    <div className="ph">
      {image?.src ? (
        <img src={image.src} alt={image.alt} loading="lazy" decoding="async" />
      ) : (
        <>
          <Icon aria-hidden="true" strokeWidth={1.25} />
          <span>{label}</span>
        </>
      )}
    </div>
  );
}

function CaseStudy({ project: p, number }) {
  return (
    <article className="case" id={p.id} aria-labelledby={p.id + "-title"}>
      <div>
        <div className="eye">{p.category}</div>
        <h3 id={p.id + "-title"}>
          {p.title} <em>{p.accent}</em>
        </h3>
        <p className="tags">{p.tags}</p>
        <h4>The brief</h4>
        <p>{p.brief}</p>
        {p.flow.length > 0 && (
          <>
            <h4>Campaign process</h4>
            <ol className="flow">
              {p.flow.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </>
        )}
      </div>
      <div className="receipt">
        <header>
          <h4>What I did</h4>
          <span aria-hidden="true">No. {String(number).padStart(3, "0")}</span>
        </header>
        <ol>
          {p.tasks.map((task) => (
            <li key={task}>{task}</li>
          ))}
        </ol>
        {p.results && (
          <dl aria-label="Results">
            {p.results.map(({ value, label }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd className="big">{value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </article>
  );
}

export default function Home() {
  const [showDetails, setShowDetails] = useState(false);
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <CvBadge />
      <SectionDeck>
        <div id="landing">
          <header className="hero">
            <div className="w">
              <div>
                <div className="status">
                  <i></i>Open to content, brand and influencer marketing roles
                </div>
                <h1>
                  Tiyasha <br />
                  Sen
                </h1>
                <div className="script tagline">
                  Marketer who writes. Writer who markets.
                </div>
                <p>
                  I turn a brief into the work people actually see: the content
                  idea, the copy, the creator brief, the landing page and the
                  message that lands in the right inbox. Close to two years in
                  marketing, including almost a year at a finance EdTech brand.
                </p>
                <div className="cta">
                  <a className="btn fill" href="#work">
                    See the work <ArrowUpRight aria-hidden="true" size={18} />
                  </a>
                  {cvUrl && (
                    <a className="btn" href={cvUrl} download>
                      Download CV
                    </a>
                  )}
                  <a className="btn" href="#contact">
                    Say hello
                  </a>
                </div>
              </div>
              <div className="portrait">
                <div className="ph">
                  <span className="script" aria-hidden="true">
                    TS
                  </span>
                  Portrait
                  <small>
                    A warm, natural photo. Plain background, looking at the
                    camera, shoulders up.
                  </small>
                </div>
              </div>
            </div>
          </header>

          <section className="nums">
            <div className="w">
              <h2 className="eye">The numbers, honestly</h2>
              <div className="grid">
                <div className="n">
                  <div className="big">174,052</div>
                  <span>
                    LinkedIn impressions on brand content I helped create
                  </span>
                  <b>SSEI</b>
                </div>
                <div className="n">
                  <div className="big">~10K</div>
                  <span>
                    organisational social following my content was made for
                  </span>
                  <b>SSEI</b>
                </div>
                <div className="n">
                  <div className="big">10–12</div>
                  <span>campaign and initiative landing pages written</span>
                  <b>SSEI</b>
                </div>
                <div className="n">
                  <div className="big">240+</div>
                  <span>
                    SEO articles, blogs and web pages for 8+ client brands
                  </span>
                  <b>Digital Crescent</b>
                </div>
                <div className="n">
                  <div className="big">25%</div>
                  <span>lift in client website traffic and engagement</span>
                  <b>Digital Crescent</b>
                </div>
              </div>
              <p className="foot">
                Every number here sits with the company it came from. Team
                results are credited as team results.
              </p>
            </div>
          </section>
        </div>
        <section id="about">
          <div className="circle-r"></div>
          <div className="w">
            <div className="eye">Know me professionally</div>
            <h2>
              The person behind <em>the posts</em>
            </h2>
            <div
              className="cols"
              id="about-content"
              data-expanded={showDetails}
            >
              <div className="about">
                <p className="lede">
                  I started as a writer, and that is still my strongest tool.
                  Then I got curious about everything around the words: who
                  reads them, where they show up and what makes someone click,
                  register or reply.
                </p>
                <p>
                  That curiosity took me from writing SEO content for travel,
                  healthcare and manufacturing brands to working across almost
                  the whole marketing desk at a finance education company. On a
                  normal week I could be adapting a trend into a Reel idea,
                  writing a scholarship landing page, briefing a creator and
                  drafting the WhatsApp message that tells students a webinar
                  starts in an hour.
                </p>
                <p>
                  I am not a specialist in one channel. I understand how the
                  channels connect, and I can take an idea all the way to
                  something live.
                </p>
              </div>
              <div>
                <h3 className="eye">Where I've worked</h3>
                <div className="tl">
                  <div>
                    <span className="d">FEB 2026 – DEC 2026</span>
                    <h4>Marketing Associate · SSEI</h4>
                    <p>
                      Finance EdTech for CA, CFA, ACCA and FRM students. Social,
                      influencer outreach, campaign pages, email and WhatsApp
                      automation, community and offline collateral.
                    </p>
                  </div>
                  <div>
                    <span className="d">DEC 2024 – FEB 2026</span>
                    <h4>Content Writer &amp; Editor · Digital Crescent</h4>
                    <p>
                      240+ SEO content assets for 8+ client brands. Mentored 6
                      junior writers and handled editing and quality checks.
                    </p>
                  </div>
                </div>
              </div>
              <div>
                <h3 className="eye">What I bring to a team</h3>
                <ul className="caps">
                  <li>
                    <b>Content &amp; copy that fits the platform</b>
                    <span>
                      Reels, carousels, Shorts, blogs, landing pages,
                      newsletters, scripts and ad copy.
                    </span>
                  </li>
                  <li>
                    <b>Influencer &amp; creator communication</b>
                    <span>
                      Finding the right creators, writing outreach and briefs,
                      drafting collab content.
                    </span>
                  </li>
                  <li>
                    <b>Campaigns that run end to end</b>
                    <span>
                      Scholarships, lead magnets, webinars and meet-ups, from
                      message to landing page to distribution.
                    </span>
                  </li>
                  <li>
                    <b>Lifecycle &amp; community messaging</b>
                    <span>
                      Email in LeadSquared, WhatsApp automation in Gupshup,
                      student communities and comment replies.
                    </span>
                  </li>
                  <li>
                    <b>SEO &amp; research</b>
                    <span>
                      Keyword research, content-gap analysis and competitor
                      research, tracked in GA4 and Search Console.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
            <button
              className="btn about-toggle"
              aria-expanded={showDetails}
              aria-controls="about-content"
              onClick={() => setShowDetails(!showDetails)}
            >
              {showDetails ? "Show less" : "Read full details"}
            </button>
          </div>
        </section>

        <section className="map" id="map">
          <div className="w">
            <div>
              <p className="lede">
                Five rooms, one marketer. Pick the one you're hiring for, or
                walk through all of them.
              </p>
              <nav aria-label="Case studies" className="tiles">
                {portfolio.projects.map((p, i) => (
                  <a key={p.id} className="tile" href={"#" + p.id}>
                    <Artwork
                      icon={categories[i]}
                      label={p.thumbnail}
                      image={p.cover}
                    />
                    <div className="k">
                      <span className="big">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span>{p.label}</span>
                      <ArrowUpRight aria-hidden="true" size={18} />
                    </div>
                  </a>
                ))}
              </nav>
            </div>
            <h2 className="vert">Portfolio map</h2>
          </div>
        </section>

        <section className="work" id="work">
          <div className="w">
            <div className="eye">Case studies</div>
            <h2>
              Work, with <em>receipts</em>
            </h2>
            {portfolio.projects.map((project, index) => (
              <CaseStudy
                key={project.id}
                project={project}
                number={index + 1}
              />
            ))}
          </div>
        </section>

        <section className="off" id="offfeed">
          <div className="w">
            <div className="eye">Creative work</div>
            <h2>
              Beyond <em>the feed</em>
            </h2>
            <p className="lede">
              Not everything I write lives on a phone screen. Some of it is ten
              feet tall on a billboard.
            </p>
            <div className="wall">
              {gallery.map(([icon, label, title, caption, image]) => (
                <figure key={title}>
                  <Artwork icon={icon} label={label} image={image} />
                  <figcaption>
                    <h3>{title}</h3>
                    <p>{caption}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section id="process" className="how">
          <div className="w">
            <div className="eye">How I work</div>
            <h2>
              <span>Curious by nature.</span> <em>Audience-first</em> by design.
            </h2>
            <div className="grid">
              <div>
                <div className="big">01</div>
                <h3>Start with the reader</h3>
                <p>Who is this for, and what do they need to hear today?</p>
              </div>
              <div>
                <div className="big">02</div>
                <h3>Make one point well</h3>
                <p>One clear idea, shaped for the channel it lives on.</p>
              </div>
              <div>
                <div className="big">03</div>
                <h3>Connect the dots</h3>
                <p>
                  A post, a page and a message should feel like one campaign.
                </p>
              </div>
              <div>
                <div className="big">04</div>
                <h3>Check what worked</h3>
                <p>
                  Look at the numbers, keep what works and change what doesn't.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="tools" className="tools">
          <div className="w">
            <div className="eye">Toolkit</div>
            <h2>
              What's on <em>my desk</em>
            </h2>
            <div className="trow">
              <b>Marketing ops</b>
              <div className="chips">
                <span>LeadSquared</span>
                <span>Gupshup</span>
                <span>beehiiv</span>
                <span>Luma</span>
                <span>Google Sheets</span>
                <span>Excel</span>
              </div>
            </div>
            <div className="trow">
              <b>SEO &amp; analytics</b>
              <div className="chips">
                <span>Semrush</span>
                <span>Ahrefs</span>
                <span>Screaming Frog</span>
                <span>GA4</span>
                <span>Google Tag Manager</span>
                <span>Search Console</span>
              </div>
            </div>
            <div className="trow">
              <b>Publishing</b>
              <div className="chips">
                <span>Instagram</span>
                <span>LinkedIn</span>
                <span>YouTube</span>
                <span>X</span>
                <span>Substack</span>
                <span>WordPress</span>
                <span>WhatsApp</span>
              </div>
            </div>
            <div className="trow">
              <b>AI &amp; productivity</b>
              <div className="chips">
                <span>Claude Code</span>
                <span>ChatGPT</span>
                <span>Perplexity</span>
                <span>NotebookLM</span>
                <span>TurboScribe</span>
                <span>Wispr Flow</span>
                <span>Grammarly</span>
              </div>
            </div>
          </div>
        </section>

        <section id="recommendation">
          <div className="w">
            <h2 className="eye">Kind words</h2>
            <figure className="quote">
              <span aria-hidden="true">“</span>
              {portfolio.recommendation ? (
                <>
                  <blockquote>{portfolio.recommendation.quote}</blockquote>
                  <figcaption>
                    {portfolio.recommendation.attribution}
                  </figcaption>
                </>
              ) : (
                <p>Recommendation pending.</p>
              )}
            </figure>
          </div>
        </section>

        <div className="closing">
          <section className="contact" id="contact">
            <div className="w">
              <div className="ph">
                <span className="script" aria-hidden="true">
                  TS
                </span>
                Second photo
                <small>A candid shot, different from the hero</small>
              </div>
              <div>
                <div className="eye">Get in touch</div>
                <h2>
                  Got a brief? <em>I'm listening.</em>
                </h2>
                <p className="lede">
                  I'm looking for content, brand and influencer marketing roles,
                  and I'm always happy to talk about a good idea.
                </p>
                <div className="links">
                  <a href="mailto:sentiyasha222@gmail.com">
                    Email <span>sentiyasha222@gmail.com ↗</span>
                  </a>
                  <a
                    href="https://linkedin.com/in/tiyasha-sen"
                    target="_blank"
                    rel="noopener"
                  >
                    LinkedIn <span>/in/tiyasha-sen ↗</span>
                  </a>
                  <div className="pending">
                    Instagram <span>Handle pending</span>
                  </div>
                  {cvUrl && (
                    <a href={cvUrl} download>
                      CV <span>Download PDF ↓</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </section>

          <footer>
            <div className="w">
              <span className="logo">Tiyasha Sen</span>
              <span>© 2026 Tiyasha Sen · Kolkata, India</span>
              <a href="#landing">Back to intro ↑</a>
            </div>
          </footer>
        </div>
      </SectionDeck>
    </>
  );
}
