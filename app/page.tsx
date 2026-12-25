import Header from "@/components/Header";
import Feather from "@/components/Feather";
import HeroNature from "@/components/HeroNature";
import Testimonials from "@/components/Testimonials";
import EnquiryForm from "@/components/EnquiryForm";
import { Arrow, ArrowUR, Flute, Pot, Mountain, Circle } from "@/components/Icons";

const stats = [
  [4, "+", "Projects delivered"],
  [1200, "+", "Happy families"],
  [75, "+", "Team members"],
  [50, "+", "Acres developed"],
  [10, "+", "Acres under construction"],
] as const;

const leelas = [
  { Icon: Flute, deva: "बांसुरी", title: "The melody of peace", text: "Calm, green neighbourhoods planned for quiet mornings and unhurried evenings, close to the temples of Vrindavan." },
  { Icon: Pot, deva: "माखन चोर", title: "The joy of family", text: "Homes designed around togetherness, with open spaces for children to play and shaded corners for elders to rest." },
  { Icon: Mountain, deva: "गोवर्धन", title: "The promise of shelter", text: "Quality construction, transparent dealings and honest timelines that protect what matters most to you." },
  { Icon: Circle, deva: "रास लीला", title: "The circle of community", text: "A goushala, meditation centre and resort-style clubhouse that bring neighbours together every day." },
];

const projects = [
  ["Laadli Govindvan", "Vrindavan, Mathura, Uttar Pradesh", "/img/lg/govindvan.webp", "A gated residential plotted township on the prime VIP Road–Sunrakh Road corridor of Vrindavan.", "Gated Residential Plots"],
  ["Laadli Shyamavan", "Khatu Shyam Ji, Sikar, Rajasthan", "/img/lg/shyamavan.webp", "A gated plotted township on the NH-52 Jaipur–Sikar Highway, about 5 minutes from Shree Khatu Shyam Ji Mandir.", "Gated Residential Plots"],
  ["Laadli Heights", "Vrindavan, Mathura", "/img/lg/heights.webp", "Residential apartments in Vrindavan, Mathura. Speak with our team for configurations and current availability.", "Residential Apartments"],
  ["Laadli Radhavan", "Vrindavan, Mathura", "/img/lg/radhavan.webp", "Our next plotted community in Vrindavan. Register your interest and our team will share details as they are announced.", "Coming Soon"],
] as const;

const amenities = ["Gaushala", "Meditation Center", "Mini Golf Course", "Resort", "Open Gym", "Swimming Pool"];

const updates = [
  { tag: "Careers", title: "Careers at Laadli", text: "Join a purpose-driven team building sacred, thoughtfully crafted spaces in Vrindavan — where growth is rooted in devotion and care.", cta: "View openings", img: "/img/lg/careers-team.webp", href: "https://www.laadligroup.com/careers/" },
  { tag: "Media", title: "Media Hub", text: "Your go-to source for the latest updates, launches and announcements from across the Laadli Group.", cta: "Read the news", img: "/img/lg/media-hub.webp", href: "https://www.laadligroup.com/news-media/#media-hub" },
  { tag: "Blog", title: "Laadli Blog", text: "Insights, stories and perspectives on sacred living, real estate and life in Vrindavan.", cta: "Read the blog", img: "/img/lg/blog.webp", href: "https://www.laadligroup.com/news-media/#blog" },
];

export default function Home() {
  return (
    <>
      <Header />
      <main id="top">
        {/* ───────────── HERO ───────────── */}
        <section className="hero">
          <div className="hero-photo">
            <div className="hero-painting">
              <img src="/img/krishna-riverside.png" width={1440} height={920} alt="Shri Krishna playing the flute beneath a banyan tree beside the Yamuna, with peacocks, grazing cows and lotus flowers" fetchPriority="high" />
              <HeroNature />
            </div>
          </div>
          <span className="hero-shade" aria-hidden />
          <span className="stars" aria-hidden />
          <Feather className="hero-feather" />

          <div className="hero-copy">
            <p className="deva hero-rise">हरे कृष्ण · हरे राम</p>
            <p className="eyebrow hero-rise">Premium residences in Vrindavan, Mathura</p>
            <h1 data-split>Where dreams <br /><em>come home.</em></h1>
            <p className="hero-lead hero-rise">Building sanctuaries in the land of Shri Krishna, where contemporary craftsmanship meets timeless devotion. Every Laadli home is crafted with reverence for what Vrindavan means.</p>
            <div className="hero-ctas hero-rise">
              <a href="#projects" className="btn btn--gold">Explore Projects <Arrow /></a>
              <a href="#enquire" className="btn btn--ghost">Book a Site Visit</a>
            </div>
          </div>

          <div className="hero-chip-wrap">
            <a href="#projects" className="chip hero-rise">
              <span className="chip-dot"><Feather /></span>
              <span><small>Featured project</small><b>Laadli Govindvan</b><em>Residential · Vrindavan</em></span>
            </a>
          </div>

          <a href="#story" className="scroll-cue hero-rise">
            <span className="deva">आरंभ</span><i /><span>Scroll to begin your aarambh</span>
          </a>
        </section>

        {/* ───────────── STORY ───────────── */}
        <section className="story section--cream" id="story">
          <div className="wrap story-row">
            <div>
              <p className="eyebrow" data-reveal>Our story</p>
              <h2 data-split>Shaping dreams <br /><em>into masterpieces.</em></h2>
            </div>
            <div className="story-text">
              <p data-reveal>At Laadli Group, we create more than real estate. We create meaningful spaces where devotion, comfort and modern living come together. With thoughtfully planned developments in Vrindavan, our vision is to deliver lifestyle-focused communities that offer peace, connectivity, quality and long-term value.</p>
              <p data-reveal=".1">Every project reflects our commitment to trust, transparency and timeless design, because a home is not just a place to live. It is a place to belong.</p>
              <a href="#leela" className="link" data-reveal=".2">Read our story <Arrow /></a>
            </div>
          </div>
          <div className="wrap stats" data-stagger>
            {stats.map(([n, s, l]) => (
              <div className="stat" key={l}>
                <b><span data-count={n}>0</span>{s}</b>
                <small>{l}</small>
              </div>
            ))}
          </div>
        </section>

        {/* ───────────── LEELA ───────────── */}
        <section className="leela section--dark" id="leela">
          <div className="leela-bg" data-speed="-.18" aria-hidden><picture><source media="(max-width: 640px)" srcSet="/img/leela-bg-800.webp" /><source media="(max-width: 1024px)" srcSet="/img/leela-bg-1200.webp" /><img src="/img/leela-bg-1600.webp" alt="" loading="lazy" decoding="async" /></picture></div>
          <Feather seed={23} className="drift drift--leela" />
          <div className="wrap head-row">
            <div>
              <p className="eyebrow" data-reveal>Inspired by Krishna leela</p>
              <h2 data-split>Every home holds <br /><em>a little leela.</em></h2>
            </div>
            <p className="head-aside" data-reveal>The stories of Vrindavan shape how we plan, build and care for every Laadli community. Four leelas of Shri Krishna guide the way we create homes for your family.</p>
          </div>
          <div className="wrap leela-grid" data-stagger>
            {leelas.map(({ Icon, deva, title, text }, k) => (
              <article className="leela-card" key={title} data-tilt>
                <div className="leela-top"><Icon /><span>0{k + 1}</span></div>
                <p className="deva">{deva}</p>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        {/* ───────────── PROJECTS ───────────── */}
        <section className="projects section--cream" id="projects">
          <div className="wrap head-row head-row--end">
            <div>
              <p className="eyebrow" data-reveal>Our projects</p>
              <h2 data-split>Iconic <em>masterpieces</em></h2>
              <p className="sub" data-reveal>From the VIP Road corridor of Vrindavan to the land of Khatu Shyam Ji, every Laadli community is planned with patience and built on trust.</p>
            </div>
            <a href="https://www.laadligroup.com/" target="_blank" rel="noopener" className="btn btn--outline" data-reveal>View all projects <Arrow /></a>
          </div>
          <div className="wrap project-grid">
            {projects.map(([name, loc, img, line, tag], k) => (
              <a href={`https://www.laadligroup.com/projects/${name.toLowerCase().replace(/ /g, "-")}/`} target="_blank" rel="noopener" className="project" key={name} data-reveal={(k % 2) * 0.15}>
                <div className="project-media" data-clip>
                  <img src={img} alt={`${name}, ${loc}`} loading="lazy" />
                  <span className="tag">{tag}</span>
                  <p className="project-line">{line}</p>
                </div>
                <div className="project-meta">
                  <div><h3>{name}</h3><small>{loc}</small></div>
                  <span className="round-btn"><ArrowUR /></span>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* ───────────── AMENITIES ───────────── */}
        <section className="amenities section--sand" id="amenities">
          <div className="wrap amen-row">
            <div className="amen-media" data-clip>
              <img src="/img/lg/amenity-meditation.webp" alt="Meditation pavilion beside a still pool at sunrise" loading="lazy" />
              <span className="amen-label"><span className="deva">ध्यान केंद्र</span>Meditation Center</span>
            </div>
            <div className="amen-content">
              <p className="eyebrow" data-reveal>Amenities</p>
              <h2 data-split>A sanctuary for <br /><em>everyday living.</em></h2>
              <p className="sub" data-reveal>Every Laadli community is planned around the things that make a day feel complete, from a morning swim to an evening of quiet reflection. Thoughtfully curated amenities that balance devotion, wellness and leisure, so every day in Vrindavan feels like a retreat.</p>
              <ul className="amen-list" data-stagger>
                {amenities.map((a, k) => <li key={a}><small>0{k + 1}</small>{a}</li>)}
              </ul>
            </div>
          </div>
        </section>

        {/* ───────────── UPDATES ───────────── */}
        <section className="updates section--cream" id="updates">
          <div className="wrap head-row">
            <div>
              <p className="eyebrow" data-reveal>Updates</p>
              <h2 data-split>What’s trending <br /><em>at Laadli Group</em></h2>
            </div>
            <p className="head-aside" data-reveal>News, launches and stories from Vrindavan, all in one place.</p>
          </div>
          <div className="wrap update-grid" data-stagger>
            {updates.map((u, k) => (
              <a href={u.href} target="_blank" rel="noopener" className="update" key={u.title} data-tilt>
                <div className="update-img"><img src={u.img} alt="" loading="lazy" /></div>
                <div className="update-top"><small>{u.tag}</small><span>0{k + 1}</span></div>
                <h3>{u.title}</h3>
                <p>{u.text}</p>
                <span className="link">{u.cta} <ArrowUR size={15} /></span>
              </a>
            ))}
          </div>
        </section>

        {/* ───────────── TESTIMONIALS ───────────── */}
        <section className="testimonials section--dark">
          <picture className="testi-bg" aria-hidden>
            <source media="(max-width: 700px)" srcSet="/img/Laadli-Krishna-Website-Images-Home-Page-800-600px.jpg" />
            <source media="(max-width: 1300px)" srcSet="/img/Laadli-Krishna-Website-Images-Home-Page-1200-800px.jpg" />
            <img src="/img/Laadli-Krishna-Website-Images-Home-Page-1600-900px.jpg" alt="" loading="lazy" />
          </picture>
          <Feather seed={31} className="drift drift--testi" />
          <div className="wrap head-row head-row--end">
            <div>
              <p className="eyebrow" data-reveal>Client testimonials</p>
              <h2 data-split>Words from <br /><em>our families</em></h2>
            </div>
          </div>
          <div className="wrap"><Testimonials /></div>
        </section>

        {/* ───────────── ENQUIRY ───────────── */}
        <section className="enquire section--teal" id="enquire">
          <Feather seed={5} className="drift drift--enq" />
          <div className="wrap enq-row">
            <div className="enq-copy">
              <p className="deva deva--xl" data-reveal>आरंभ</p>
              <h2 data-split>Your new beginning <br /><em>in Vrindavan starts here.</em></h2>
              <p className="sub" data-reveal>Share your details and our team will call you back to plan a site visit, walk you through our projects and answer every question.</p>
              <div className="enq-contacts" data-reveal>
                <a href="tel:+917037030598"><small>Sales enquiries</small>+91 703-703-0598</a>
                <a href="mailto:sales@laadligroup.in"><small>Write to us</small>sales@laadligroup.in</a>
              </div>
            </div>
            <EnquiryForm />
          </div>
        </section>
      </main>

      {/* ───────────── FOOTER ───────────── */}
      <footer className="footer">
        <div className="wrap footer-top">
          <div className="f-brand">
            <a href="#top" className="logo"><img className="logo-mark" src="/brand/emblem.webp" width={44} height={44} alt="" /><span className="logo-text">Laadli Group</span></a>
            <p>Building sanctuaries in the land of Shri Krishna, where contemporary craftsmanship meets timeless devotion. Every home is crafted with reverence for what Vrindavan means.</p>
            <p className="deva">राधे राधे</p>
          </div>
          <div><h4>Corporate office</h4><p>Laadli Group Infra Pvt. Ltd.,<br />Near Omaxe Eternity,<br />Vrindavan, Uttar Pradesh – 281121</p></div>
          <div><h4>Noida office</h4><p>2B, Tapasya Corp Heights,<br />Noida–Greater Noida Expressway, Sector 126,<br />Noida, Uttar Pradesh – 201313</p></div>
          <div><h4>Contact</h4><a href="tel:+917037030598">+91 703-703-0598</a><a href="mailto:sales@laadligroup.in">sales@laadligroup.in</a><a href="mailto:careers@laadligroup.in">careers@laadligroup.in</a></div>
          <div><h4>Explore</h4><a href="#projects">Our Projects</a><a href="#amenities">Amenities</a><a href="#updates">What’s Trending</a><a href="#story">Our Story</a></div>
          <div><h4>Quick links</h4><a href="#updates">Careers at Laadli</a><a href="#updates">Media Hub</a><a href="#updates">Blog</a><a href="#top">Disclaimer</a></div>
        </div>
        <div className="wrap footer-legal">
          <p>Disclaimer: The contents of this website are for information only and do not constitute an offer. Images are indicative. Please verify all details, including RERA registration, with our sales team before making a decision.</p>
          <div className="footer-bottom"><span>© 2026 Laadli Infra Private Limited · All rights reserved<span className="footer-credit">Developed by <a href="https://ritzmediaworld.com" target="_blank" rel="noopener">Ritz Media World</a></span></span><span>Privacy Policy &nbsp;|&nbsp; Terms of Use</span></div>
        </div>
      </footer>
    </>
  );
}
