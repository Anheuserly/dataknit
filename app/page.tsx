import { ArrowRight, Check, ChevronRight, CircleCheck, Code2, Copy, Database, Github, Globe2, MoveRight, Play, Radio, Server, ShieldCheck, TerminalSquare, Zap } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { ConsoleDemo } from "@/components/console-demo";
import { productItems } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { Logo } from "@/components/logo";

export default function Home() {
  return (
    <main>
      <Navbar />
      <section className="hero" id="start">
        <div className="hero-glow" />
        <div className="container hero-inner">
          <div className="eyebrow"><span><i /> Now in public beta</span><ChevronRight size={14} /></div>
          <h1>The backend cloud<br />for <span>builders.</span></h1>
          <p className="hero-copy">Ship faster with a complete backend platform. Postgres, authentication, instant APIs, storage and realtime—beautifully woven together.</p>
          <div className="hero-actions">
            <a className="button" href="/signup">Start building for free <ArrowRight size={16} /></a>
            <a className="button button-ghost" href="#docs"><Github size={16} /> Star on GitHub <span className="stars">12.8k</span></a>
          </div>
          <p className="microcopy"><CircleCheck size={14} /> No credit card <span /> Free projects <span /> Set up in 60 seconds</p>
          <ConsoleDemo />
        </div>
      </section>

      <section className="logo-strip">
        <div className="container">
          <p>THE BACKEND BEHIND AMBITIOUS TEAMS</p>
          <div className="company-logos"><b>northstar</b><b>vertex</b><b>ACME</b><b>orbit<span>°</span></b><b>Lightbox</b><b>nexus</b></div>
        </div>
      </section>

      <section className="section product" id="platform">
        <div className="container">
          <Reveal className="section-heading"><span className="kicker">EVERYTHING YOU NEED</span><h2>Your whole backend.<br /><i>One thoughtful platform.</i></h2><p>DataKnit gives every team a production-grade foundation, without the patchwork of tools and infrastructure.</p></Reveal>
          <div className="feature-grid">
            {productItems.map(({ icon: Icon, title, copy }, i) => (
              <Reveal className="feature-card" key={title}>
                <div className={`icon-box tone-${i}`}><Icon /></div><h3>{title}</h3><p>{copy}</p><a href="#docs">Explore <ArrowRight /></a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section build-section" id="developers">
        <div className="container split">
          <Reveal className="build-copy"><span className="kicker">BUILT FOR DEVELOPERS</span><h2>From idea to API<br />in a few lines.</h2><p>Use the tools you already love. Connect to DataKnit from any framework, ship with type-safe SDKs, and inspect everything from one calm interface.</p>
            <ul><li><Check /> Auto-generated, typed APIs</li><li><Check /> Local development workflow</li><li><Check /> First-class JavaScript, Python and Flutter SDKs</li></ul>
            <a className="text-link" href="/docs">Read the documentation <MoveRight /></a>
          </Reveal>
          <Reveal className="code-window">
            <div className="code-tabs"><span className="selected">JavaScript</span><span>Python</span><span>cURL</span><Copy size={15} /></div>
            <pre><code><span className="purple">import</span> {'{ createClient }'} <span className="purple">from</span> <span className="green">'@dataknit/sdk'</span>{'\n\n'}<span className="muted">// Connect to your project</span>{'\n'}<span className="purple">const</span> knit = createClient({'{'}{'\n  '}url: <span className="green">'https://api.dataknit.in'</span>,{'\n  '}key: process.env.<span className="blue">DATAKNIT_KEY</span>{'\n'}{'}'}){'\n\n'}<span className="muted">// Query your database</span>{'\n'}<span className="purple">const</span> {'{ data: users }'} = <span className="purple">await</span> knit{'\n  '}.from(<span className="green">'users'</span>){'\n  '}.select(<span className="green">'name, email, plan'</span>){'\n  '}.eq(<span className="green">'active'</span>, <span className="blue">true</span>)</code></pre>
            <div className="code-result"><span><i /> 200 OK</span><span>38 ms</span></div>
          </Reveal>
        </div>
      </section>

      <section className="section infra-section">
        <div className="container">
          <Reveal className="section-heading light"><span className="kicker">GLOBAL BY DEFAULT</span><h2>Built for the moments<br />when everything clicks.</h2><p>Scale from your first user to your first million. We keep your infrastructure fast, available and secure everywhere.</p></Reveal>
          <div className="world-card">
            <div className="world-grid" /><div className="orb orb-1" /><div className="orb orb-2" /><div className="orb orb-3" /><div className="orb orb-4" />
            <div className="map-copy"><Globe2 /><b>12 global regions</b><span>Deploy close to your users</span></div>
          </div>
          <div className="infra-stats"><div><b>99.99%</b><span>Platform uptime</span></div><div><b>&lt; 40ms</b><span>Average API latency</span></div><div><b>24/7</b><span>Infrastructure monitoring</span></div><div><b>SOC 2</b><span>Controls ready</span></div></div>
        </div>
      </section>

      <section className="section realtime-section">
        <div className="container split reverse">
          <Reveal className="event-panel"><div className="event-title"><span><i /> Live events</span><small>Connected</small></div>{[
            ["INSERT", "users", "#b6f5d1"], ["UPDATE", "projects", "#bfdcff"], ["INSERT", "messages", "#b6f5d1"], ["DELETE", "sessions", "#ffc8cb"]
          ].map((e, i) => <div className="event" key={i}><Radio size={15} /><span style={{ color: e[2] }}>{e[0]}</span><b>{e[1]}</b><small>{i + 1}s ago</small></div>)}</Reveal>
          <Reveal className="build-copy"><span className="kicker">REALTIME, NATURALLY</span><h2>Every change.<br />Everywhere. Instantly.</h2><p>Power collaborative tools, live dashboards and multiplayer experiences with low-latency database subscriptions.</p><a className="text-link" href="/dashboard/realtime">Explore realtime <MoveRight /></a></Reveal>
        </div>
      </section>

      <section className="section pricing" id="pricing">
        <div className="container">
          <Reveal className="section-heading"><span className="kicker">SIMPLE PRICING</span><h2>Start free. Scale smoothly.</h2><p>Generous limits for side projects. Predictable pricing when you grow.</p></Reveal>
          <div className="price-grid">
            <Reveal className="price-card"><span>FREE</span><h3>₹0<small>/month</small></h3><p>For experiments and side projects.</p><a className="button button-ghost" href="#start">Start building</a><ul><li><Check /> 2 projects</li><li><Check /> 500 MB database</li><li><Check /> 1 GB file storage</li><li><Check /> 50K monthly API requests</li></ul></Reveal>
            <Reveal className="price-card featured"><div className="popular">MOST POPULAR</div><span>PRO</span><h3>₹1,499<small>/month</small></h3><p>For production apps and growing teams.</p><a className="button" href="#start">Start free trial</a><ul><li><Check /> Unlimited projects</li><li><Check /> 8 GB database per project</li><li><Check /> 100 GB file storage</li><li><Check /> 5M monthly API requests</li></ul></Reveal>
            <Reveal className="price-card"><span>ENTERPRISE</span><h3>Let’s talk</h3><p>For organizations with custom needs.</p><a className="button button-ghost" href="mailto:hello@dataknit.in">Contact us</a><ul><li><Check /> Dedicated infrastructure</li><li><Check /> Custom regions & scaling</li><li><Check /> SSO and audit controls</li><li><Check /> Priority support & SLA</li></ul></Reveal>
          </div>
        </div>
      </section>

      <section className="cta-section"><div className="container"><Reveal><div className="cta-box"><div><span className="kicker">YOUR NEXT IDEA IS WAITING</span><h2>Build something remarkable.</h2><p>Your database is ready before your coffee is.</p></div><a className="button button-light" href="/signup">Start building for free <ArrowRight /></a></div></Reveal></div></section>

      <footer id="company"><div className="container"><div className="footer-main"><div className="footer-brand"><Logo /><p>The backend cloud for builders.</p><div className="socials"><a href="#"><Github /></a><a href="#"><Globe2 /></a><a href="#"><TerminalSquare /></a></div></div>{[
        ["Product", "Database", "Authentication", "Storage", "Realtime", "Functions", "Pricing"], ["Developers", "Documentation", "API reference", "SDKs", "Examples", "Changelog", "Status"], ["Company", "About", "Blog", "Careers", "Contact", "Security", "Legal"]
      ].map((col) => <div className="footer-col" key={col[0]}><b>{col[0]}</b>{col.slice(1).map(x => <a href="#" key={x}>{x}</a>)}</div>)}</div><div className="footer-bottom"><span>© 2026 DataKnit Technologies Pvt. Ltd.</span><span><i /> All systems operational</span><span>Made with care in India 🇮🇳</span></div></div></footer>
    </main>
  );
}
