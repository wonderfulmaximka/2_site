/* Wireframe C — Document / Research Report (institutional, columnar, footnoted) */
function WireC() {
  const { NavRow, FooterCTA, TokenFlow, BarChart, cases, areas, howWeWork } = window.wfShared;

  return (
    <div className="frame">
      <div className="frame-label">DIRECTION <b>C</b> · RESEARCH REPORT</div>

      {/* slimmer institutional nav */}
      <div style={{
        display: "flex", justifyContent: "space-between", alignItems: "center",
        padding: "14px 64px", borderBottom: "1px solid var(--ink)",
        fontFamily: "var(--mono)", fontSize: 11, letterSpacing: 1.5
      }}>
        <span><span style={{ color: "var(--accent-2)" }}>✦</span> COINSTRUCT / TOKENIZATION ADVISORY</span>
        <span>VOL.04 · APRIL 2026</span>
        <span>EXPERTISE · CASES · METHOD · PLATFORM</span>
      </div>

      {/* HERO — masthead style */}
      <div style={{ padding: "64px 64px 40px", borderBottom: "2px solid var(--ink)" }}>
        <div style={{
          display: "flex", justifyContent: "space-between",
          fontFamily: "var(--mono)", fontSize: 11, letterSpacing: 1.5, color: "var(--ink-2)",
          marginBottom: 18
        }}>
          <span>FOR FINANCIAL EXECUTIVES &amp; INSTITUTIONAL ALLOCATORS</span>
          <span>ISSUE Nº 2026—04</span>
        </div>
        <hr className="h-rule" />
        <div style={{ marginTop: 32, display: "grid", gridTemplateColumns: "2.4fr 1fr", gap: 56 }}>
          <div>
            <h1 style={{
              margin: 0, fontFamily: "var(--hand)", fontWeight: 700,
              fontSize: 88, lineHeight: 0.95, letterSpacing: -2
            }}>
              Helping financial firms grow revenue<sup style={{
                fontSize: 22, color: "var(--accent-2)", verticalAlign: "super"
              }}>¹</sup> through digital assets and tokenization.
            </h1>
            <div style={{
              marginTop: 32, columnCount: 2, columnGap: 32,
              fontFamily: "var(--hand)", fontSize: 19, lineHeight: 1.4, color: "var(--ink-2)"
            }}>
              <p style={{ marginTop: 0 }}>
                Coinstruct is a tokenization advisory and execution firm.
                We design digital asset strategies for banks, brokers, and fintechs — backed by our
                own intelligence platform that tracks how firms globally adopt blockchain.
              </p>
              <p>
                We then act as the crypto lead on your team: coordinating regulators, vendors,
                custody and liquidity, all the way to a live revenue-generating product.
              </p>
            </div>
            <div style={{ display: "flex", gap: 16, marginTop: 32, alignItems: "center" }}>
              <button className="btn">Book a Strategy Call →</button>
              <span className="annot">15 min · with Maxim, Founder</span>
            </div>
          </div>
          <div>
            <div style={{ border: "2px solid var(--ink)", padding: 16 }}>
              <div style={{ fontFamily: "var(--mono)", fontSize: 10, letterSpacing: 1.5, color: "var(--ink-2)" }}>
                FIG.A — TOKENIZATION ADOPTION INDEX
              </div>
              <BarChart width={260} height={140} />
              <div style={{ fontFamily: "var(--hand)", fontSize: 14, color: "var(--ink-2)", borderTop: "1px dashed var(--ink-2)", paddingTop: 8, marginTop: 8 }}>
                Tracked across 300+ firms, weekly.
              </div>
            </div>
            <div style={{
              marginTop: 18, fontFamily: "var(--mono)", fontSize: 10, color: "var(--ink-2)",
              borderTop: "1px solid var(--ink-2)", paddingTop: 12, lineHeight: 1.6, letterSpacing: 0.5
            }}>
              ¹ Revenue lift modelled across MiCA-licensed brokers expanding into spot, derivatives, and
              tokenized instruments. Based on our internal Coinstruct.Alpha dataset.
            </div>
          </div>
        </div>
      </div>

      {/* AREAS — three columns */}
      <div className="section" style={{ padding: "72px 64px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 36 }}>
          <span className="eyebrow">§ I — Areas of Expertise</span>
          <span style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--ink-2)", letterSpacing: 1.5 }}>p. 02</span>
        </div>
        <h2 style={{ fontSize: 52 }}>Three directions of work.</h2>
        <hr className="h-rule" style={{ marginTop: 24 }} />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 0 }}>
          {areas.map((a, i) => (
            <div key={i} style={{
              padding: "32px 24px",
              borderRight: i < areas.length - 1 ? "1px solid var(--ink)" : "none"
            }}>
              <div style={{
                display: "flex", justifyContent: "space-between", alignItems: "baseline",
                fontFamily: "var(--mono)", fontSize: 11, letterSpacing: 1.5, color: "var(--accent-2)"
              }}>
                <span>{a.n}</span>
                <span style={{ color: "var(--ink-2)" }}>↗</span>
              </div>
              <div style={{
                fontFamily: "var(--hand)", fontWeight: 700, fontSize: 32, lineHeight: 1.05,
                marginTop: 14
              }}>
                {a.title}
              </div>
              <p style={{ fontFamily: "var(--hand)", fontSize: 17, color: "var(--ink-2)", marginTop: 12, lineHeight: 1.4 }}>
                {a.body}
              </p>
              <div style={{ borderTop: "1px dashed var(--ink-2)", paddingTop: 12, marginTop: 16 }}>
                {a.points.map((p, j) => (
                  <div key={j} style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--ink-2)", padding: "4px 0", letterSpacing: 0.4 }}>
                    <span style={{ color: "var(--accent-2)" }}>—</span> {p}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <hr className="h-rule" />
      </div>

      {/* CASES — newspaper-y two-column with logo bar */}
      <div className="section" style={{ background: "var(--paper-2)", borderTop: "2px solid var(--ink)", padding: "72px 64px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 36 }}>
          <span className="eyebrow">§ II — Cases</span>
          <span style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--ink-2)", letterSpacing: 1.5 }}>p. 04</span>
        </div>
        <h2 style={{ fontSize: 52 }}>Where the strategy met execution.</h2>

        {/* logo bar */}
        <div style={{
          display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16,
          margin: "32px 0", padding: "20px 0",
          borderTop: "2px solid var(--ink)", borderBottom: "2px solid var(--ink)"
        }}>
          {cases.map((c, i) => (
            <div key={i} className="placeholder" style={{ height: 56 }}>
              <span style={{ fontFamily: "var(--hand)", fontWeight: 700, fontSize: 16 }}>{c.logo}</span>
            </div>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32 }}>
          {cases.map((c, i) => (
            <div key={i} style={{
              borderTop: "1px dashed var(--ink-2)", paddingTop: 20
            }}>
              <div style={{ fontFamily: "var(--mono)", fontSize: 10, letterSpacing: 1.5, color: "var(--accent-2)" }}>
                CASE {String(i + 1).padStart(2, "0")} · {c.tag}
              </div>
              <div style={{ fontFamily: "var(--hand)", fontWeight: 700, fontSize: 30, lineHeight: 1.05, marginTop: 6 }}>
                {c.name}
              </div>
              <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--ink-2)", letterSpacing: 0.5, marginTop: 4 }}>
                {c.sector}
              </div>
              <p style={{ fontFamily: "var(--hand)", fontSize: 17, color: "var(--ink-2)", marginTop: 14, lineHeight: 1.4 }}>
                {c.summary}
              </p>
              <div style={{ fontFamily: "var(--mono)", fontSize: 11, marginTop: 12, letterSpacing: 1 }}>
                CONTINUE READING →
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* HOW WE WORK — horizontal pipeline + two strategy/execution rows */}
      <div className="section" style={{ padding: "72px 64px" }}>
        <span className="eyebrow">§ III — How We Work</span>
        <h2 style={{ fontSize: 52 }}>From strategy to live product.</h2>

        <div style={{ margin: "32px 0", border: "2px solid var(--ink)", padding: 24, background: "rgba(43,179,217,0.06)" }}>
          <TokenFlow width={900} height={180} />
        </div>

        {howWeWork.map((p, i) => (
          <div key={i} style={{
            display: "grid", gridTemplateColumns: "120px 1.4fr 1fr 1fr",
            gap: 32, padding: "32px 0",
            borderTop: "2px solid var(--ink)",
            borderBottom: i === howWeWork.length - 1 ? "2px solid var(--ink)" : "none"
          }}>
            <div className="step-num">0{i + 1}</div>
            <div>
              <div style={{ fontFamily: "var(--mono)", fontSize: 11, letterSpacing: 2, color: "var(--ink-2)" }}>{p.phase}</div>
              <div style={{ fontFamily: "var(--hand)", fontWeight: 700, fontSize: 38, lineHeight: 1, marginTop: 4 }}>
                {p.title}
              </div>
              <div style={{ fontFamily: "var(--hand)", fontSize: 18, color: "var(--ink-2)", marginTop: 10, maxWidth: 400 }}>
                {p.sub}
              </div>
            </div>
            <div>
              <div style={{ fontFamily: "var(--mono)", fontSize: 10, letterSpacing: 1.5, color: "var(--ink-2)", marginBottom: 8 }}>
                NARRATIVE
              </div>
              <p style={{ fontFamily: "var(--hand)", fontSize: 16, color: "var(--ink-2)", margin: 0, lineHeight: 1.4 }}>
                {p.body}
              </p>
            </div>
            <div>
              <div style={{ fontFamily: "var(--mono)", fontSize: 10, letterSpacing: 1.5, color: "var(--ink-2)", marginBottom: 8 }}>
                WORKSTREAMS
              </div>
              <ul style={{ margin: 0, padding: 0, listStyle: "none", fontFamily: "var(--mono)", fontSize: 11, lineHeight: 1.8 }}>
                {p.items.map((it, j) => (
                  <li key={j}>
                    <span style={{ color: "var(--accent-2)", marginRight: 6 }}>—</span>{it}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      <FooterCTA />
    </div>
  );
}
window.WireC = WireC;
