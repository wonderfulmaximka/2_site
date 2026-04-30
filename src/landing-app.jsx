/* Coinstruct landing page — main app */

const Logo = () =>
<img src="assets/coinstruct-logo.png" alt="Coinstruct"
style={{ height: 26, width: 'auto', display: 'block' }} />;


const ArrowRight = ({ size = 16 }) =>
<svg width={size} height={size} viewBox="0 0 16 16" fill="none" className="arr">
    <path d="M3 8 L13 8 M9 4 L13 8 L9 12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>;


const Nav = () =>
<nav className="top">
    <div className="container">
      <div className="row">
        <a className="logo" href="#" aria-label="Coinstruct">
          <Logo />
        </a>
        <div className="links">
          <a href="#expertise">Expertise</a>
          <a href="#cases">Cases</a>
          <a href="#how">How we work</a>
          <a href="#platform">Platform</a>
        </div>
        <div className="spacer"></div>
        <a className="login" href="#">
</a>
        <a href="https://calendly.com/max-coinstruct/30min?back=1&month=2025-11" target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ fontSize: "13px", textDecoration: "none" }}>
          Book a Strategy Call
          <ArrowRight />
        </a>
      </div>
    </div>
  </nav>;

const Hero = () =>
<section className="hero">
    <div className="container">
      <div className="grid">
        <div>
          <span className="eyebrow" style={{ fontFamily: "Inter" }}>Tokenization Advisory &amp; Execution</span>
          <h1 className="display-1" style={{ marginTop: 22, color: "rgb(0, 0, 0)", fontFamily: "Inter" }}>
            Helping financial firms<br /><span className="accent">grow revenue</span><br className="mobile-only-br" /> <span className="desktop-only-with">with</span><span className="mobile-only-through">through</span> tokenization
          </h1>
          <p className="lead" style={{ marginTop: 26 }}>We design and execute digital asset strategies for banks, brokers, and fintechs: backed by our own intelligence platform that tracks how firms globally adopt blockchain.

        </p>
          <div className="cta-row">
            <a href="https://calendly.com/max-coinstruct/30min?back=1&month=2025-11" target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ textDecoration: "none" }}>Book a Strategy Call <ArrowRight /></a>
            <a href="#cases" className="btn btn-secondary" style={{ textDecoration: "none" }}>See our cases <ArrowRight /></a>
          </div>

          <div className="trust">
            <div className="label">Trusted by financial institutions and asset owners</div>
            <div className="marquee">
              <div className="marquee-track">
                {[0, 1].map((dup) =>
              <div className="marquee-group" key={dup} aria-hidden={dup === 1}>
                    <window.LogoPerpetuals />
                    <window.LogoMPX />
                    <window.LogoWIN />
                    <window.LogoArcams />
                    <window.LogoCurrency />
                    <window.LogoGator />
                  </div>
              )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>;


const areas = [
{
  n: '01',
  Icon: window.IconExpand,
  title: 'Crypto Expansion',
  body: 'For trading firms, brokers, and financial platforms looking to add digital assets to their offering.',
  points: [
  'Spot, derivatives, staking, custody',
  'MiCA / CySEC / FCA pathway mapping',
  'Custody and wallet infrastructure',
  'Liquidity and market-making setup']

},
{
  n: '02',
  Icon: window.IconToken,
  title: 'Asset Tokenization',
  body: 'For businesses looking to tokenize and unlock liquidity from real-world assets.',
  points: [
  'Real estate, carbon, transfer rights',
  'Token economics and supply design',
  'Primary and secondary markets',
  'Investor onboarding and KYC']

},
{
  n: '03',
  Icon: window.IconChain,
  title: 'Blockchain Integration',
  body: 'For companies looking to integrate blockchain into their existing infrastructure.',
  points: [
  'On-chain data anchoring',
  'Smart-contract architecture',
  'Hybrid cloud and chain stacks',
  'Regulatory and audit alignment']

}];


const Areas = () =>
<section id="expertise">
    <div className="container">
      <div className="section-head">
        <div>
          <span className="eyebrow" style={{ fontFamily: "Inter" }}>Areas of Expertise</span>
          <h2 className="display-2" style={{ marginTop: 18 }}>Three directions 
of our work
        </h2>
        </div>
        <div className="right">
          <p className="lead">We act as your internal Blockchain & Digital Assets team. Covering Strategic, Legal and Technical parts of Tokenization.

        </p>
        </div>
      </div>

      <div className="areas">
        {areas.map((a) =>
      <div className="area" key={a.n}>
            <div className="num" style={{ fontFamily: "Inter" }}>
              <span style={{ fontFamily: "Inter" }}>— {a.n}</span>
              <ArrowRight size={14} />
            </div>
            <div className="icon"><a.Icon /></div>
            <h3>{a.title}</h3>
            <p>{a.body}</p>
            <ul>
              {a.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
          </div>
      )}
      </div>
    </div>
  </section>;


const cases = [
{
  tag: 'Utility Token Launch',
  name: 'Perpetuals.com',
  nameSub: 'NASDAQ: PDC',
  sector: 'Broker · Tokenized financial products',
  summary: 'Tokenomics audit and utility token launch design for an AI trained on 11.7B+ trades — targeting retail investor activation.'
},
{
  tag: 'Utility Token Launch',
  name: 'WIN Investments',
  nameSub: 'NASDAQ: PDC',
  sector: '$7.4M AUM · 50,000+ users · 16 clubs',
  summary: 'Designed the secondary market of tokenized transfer rights and the full economics of the $WINS token.'
},
{
  tag: 'Utility Token Launch',
  name: 'Arcams',
  nameSub: 'NASDAQ: PDC',
  sector: 'On-chain layer over Siemens SCADA',
  summary: 'Architected a third-layer on-chain record bringing kilograms of transformed waste verifiably on-chain — enabling tokenized carbon credits.'
},
{
  tag: 'Utility Token Launch',
  name: 'ADI Foundation',
  nameSub: 'NASDAQ: PDC',
  sector: 'Governmental blockchain foundation',
  summary: 'Token positioning and a comprehensive go-to-market roadmap, ensuring institutional credibility for ADI’s entry into Web3.'
}];


const Cases = () =>
<section id="cases" className="cases-bg">
    <div className="container">
      <div className="section-head">
        <div>
          <span className="eyebrow" style={{ fontFamily: "Inter" }}>Selected Cases</span>
          <h2 className="display-2" style={{ marginTop: 18 }}>
            Where the strategy met execution.
          </h2>
        </div>
        <div className="right">
          <p className="lead">Selected work across fintech, sport, sustainability, and sovereign foundations.

        </p>
        </div>
      </div>

      <div className="case-list">
        {cases.map((c) =>
      <div className="case" key={c.name}>
            <div className="logo-cell">
              <window.CaseLogo name={c.name.split(' ')[0]} sub={c.nameSub} />
            </div>
            <div>
              <div className="tag" style={{ fontFamily: "Inter" }}>{c.tag}</div>
              <div className="name">{c.name}</div>
              <div className="sector">{c.sector}</div>
            </div>
            <div className="summary">{c.summary}</div>
          </div>
      )}
      </div>
    </div>
  </section>;


const phases = [
{
  num: 'Phase 01',
  title: 'Strategy',
  sub: 'We design your tokenization strategy, backed by our intelligence platform.',
  body: 'Our platform tracks how firms globally adopt digital assets — what works, how it’s structured, and what the ROI is. We use that data to shape an executable strategy for your firm.',
  items: [
  'Business and market assessment',
  'Regulatory pathway mapping (MiCA, CASP)',
  'Target operating model and tech architecture',
  'Liquidity and go-to-market sequencing'],

  deliv: 'A board-ready strategy document, commercial models, compliance plan, and executive presentation.',
  dark: false
},
{
  num: 'Phase 02',
  title: 'Execution',
  sub: 'We execute as the crypto lead on your team.',
  body: 'From technical integration to product buildout and regulatory compliance. We coordinate every workstream and ensure nothing falls through the gaps between legal, technology, and operations.',
  items: [
  'Regulatory & compliance execution (CASP, AML/CFT)',
  'Technology & infrastructure partner management',
  'Liquidity & market-making setup',
  'Operational readiness & launch support'],

  deliv: 'A live product, an internally trained team, and a documented operational playbook.',
  dark: true
}];


const HowWeWork = () =>
<section id="how">
    <div className="container">
      <div className="section-head">
        <div>
          <span className="eyebrow" style={{ fontFamily: "Inter" }}>How We Work</span>
          <h2 className="display-2" style={{ marginTop: 18 }}>Two Phases

        </h2>
        </div>
        <div className="right">
          <p className="lead">Two phases, one team. 
Scaling tour Tokenization project to pilot and beyond.
        </p>
        </div>
      </div>

      <div className="how">
        {phases.map((p) =>
      <div className={"phase" + (p.dark ? " dark" : "")} key={p.num}>
            <div className="phase-num" style={{ fontFamily: "Inter", color: "rgb(52, 197, 232)" }}>{p.num}</div>
            <h3>{p.title}</h3>
            <div className="sub">{p.sub}</div>
            <div className="body-text">{p.body}</div>
            <ul className="streams">
              {p.items.map((it, i) =>
          <li key={it}>
                  <span className="n" style={{ fontFamily: "Inter" }}>0{i + 1}</span>
                  <span>{it}</span>
                </li>
          )}
            </ul>
            <div className="deliverable">
              <span className="label" style={{ fontFamily: "Inter" }}>Deliverable</span>
              <span>{p.deliv}</span>
            </div>
          </div>
      )}
      </div>
    </div>
  </section>;


const FooterCTA = () =>
<>
    <section className="footer-cta">
      <div className="container">
        <div className="grid">
          <div>
            <div className="meta" style={{ fontFamily: "Inter" }}>Let’s talk</div>
            <h2>
              Let’s discover your <span className="light">blockchain</span> strategy.
            </h2>
            <p>Whether you’re exploring crypto expansion, planning a token launch, or tokenizing real-world assets - Coinstruct is ready to guide you from strategy to live product.

          </p>
          </div>
          <div className="contact">
            <div className="contact-head">
              <div>
                <div className="who">Maxim Krasnov</div>
                <div className="role">Founder &amp; CEO</div>
                <a
                href="https://www.linkedin.com/in/maxim-krasnov-484574246/"
                target="_blank"
                rel="noopener noreferrer"
                className="linkedin-link"
                aria-label="Maxim Krasnov on LinkedIn" style={{ fontFamily: "Inter" }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.37V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45C23.2 24 24 23.23 24 22.28V1.72C24 .77 23.2 0 22.22 0z" />
                  </svg>
                  <span>LinkedIn</span>
                </a>
              </div>
              <img className="avatar" src="assets/maxim.jpg" alt="Maxim Krasnov" />
            </div>
            <div className="email" style={{ fontFamily: "Inter" }}>max@coinstruct.tech</div>
            <a href="https://calendly.com/max-coinstruct/30min?back=1&month=2025-11" target="_blank" rel="noopener noreferrer" className="btn btn-blue" style={{ textDecoration: "none" }}>Book a Strategy Call <ArrowRight /></a>
          </div>
        </div>
      </div>
    </section>
    <footer className="footer-bar">
      <div className="container">
        <div className="row" style={{ fontFamily: "Inter" }}>
          <span>© 2026 Coinstruct</span>
          <span>Tokenization Advisory &amp; Execution</span>
          <span>Privacy · Terms</span>
        </div>
      </div>
    </footer>
  </>;


function App() {
  return (
    <>
      <Nav />
      <Hero />
      <Areas />
      <Cases />
      <HowWeWork />
      <FooterCTA />
    </>);

}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);