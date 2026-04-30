/* Wireframe A — Editorial Grid (Ramp-inspired dense IA) */
function WireA() {
  const { NavRow, FooterCTA, NetworkGraph, BarChart, cases, areas, howWeWork } = window.wfShared;

  return (
    <div className="frame" style={{ "--grid-opacity": 0 }}>
      <div className="frame-label">DIRECTION <b>A</b> · EDITORIAL GRID</div>

      <NavRow />

      {/* HERO */}
      <div style={{ position: "relative", padding: "60px 64px 40px", borderBottom: "2px solid var(--ink)" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr", gap: 60, alignItems: "center" }}>
          <div>
            <div className="chip" style={{ marginBottom: 22 }}>
              <span className="dot"></span>
              TOKENIZATION ADVISORY &amp; EXECUTION FIRM
            </div>
            <h1 style={{
              margin: "0 0 22px", fontFamily: "var(--hand)", fontWeight: 700,
              fontSize: 76, lineHeight: 0.98, letterSpacing: -1.5
            }}>
              Helping financial firms<br/>
              <span style={{ color: "var(--accent-2)" }}>grow revenue</span> through<br/>
              digital assets &amp; tokenization.
            </h1>
            <p style={{ fontFamily: "var(--hand)", fontSize: 22, color: "var(--ink-2)", maxWidth: 540, lineHeight: 1.35 }}>
              We design and execute digital asset strategies for banks, brokers, and fintechs — backed by our own intelligence platform.
            </p>
            <div style={{ display: "flex", gap: 16, marginTop: 28 }}>
              <button className="btn">Book a Strategy Call →</button>
              <button className="btn ghost">See our cases</button>
            </div>
            {/* hero footer stats */}
            <div style={{
              marginTop: 54, display: "grid", gridTemplateColumns: "repeat(4, 1fr)",
              borderTop: "2px solid var(--ink)", paddingTop: 16
            }}>
              {[
                ["$240B+", "client backers"],
                ["$7.4M", "AUM tokenized"],
                ["11.7B+", "trades modelled"],
                ["50K+", "onboarded users"]
              ].map(([n, l], i) => (
                <div key={i} style={{ borderRight: i < 3 ? "1px dashed var(--ink-2)" : "none", paddingRight: 16 }}>
                  <div style={{ fontFamily: "var(--hand)", fontSize: 32, fontWeight: 700, color: "var(--ink)" }}>{n}</div>
                  <div style={{ fontFamily: "var(--mono)", fontSize: 10, color: "var(--ink-2)", letterSpacing: 1, textTransform: "uppercase" }}>{l}</div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ position: "relative" }}>
            {/* network graph + label */}
            <div style={{ border: "2px solid var(--ink)", padding: 18, background: "rgba(43,179,217,0.06)" }}>
              <div style={{ display: "flex", justifyContent: "space-between",
                fontFamily: "var(--mono)", fontSize: 10, color: "var(--ink-2)", letterSpacing: 1, marginBottom: 8 }}>
                <span>COINSTRUCT.ALPHA</span>
                <span>LIVE ✦</span>
              </div>
              <NetworkGraph width={460} height={340} />
              <div style={{
                fontFamily: "var(--hand)", fontSize: 14, color: "var(--ink-2)",
                borderTop: "1px dashed var(--ink-2)", paddingTop: 10, marginTop: 6
              }}>
                tokenization adoption · mapped weekly across {`>`}300 firms
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* AREAS OF EXPERTISE */}
      <div className="section" style={{ paddingBottom: 24 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: 60, alignItems: "start" }}>
          <div>
            <span className="eyebrow">§ 01 — Areas of Expertise</span>
            <h2>Three directions of work.</h2>
            <p className="lead">
              Each engagement starts where you are — license, infrastructure, market — and ends with a live, revenue-generating product.
            </p>
            <BarChart width={260} height={140} />
          </div>
          <div style={{ borderLeft: "2px solid var(--ink)" }}>
            {areas.map((a, i) => (
              <div key={i} style={{
                display: "grid", gridTemplateColumns: "60px 1fr 220px",
                gap: 24, padding: "26px 28px",
                borderBottom: i < areas.length - 1 ? "1px dashed var(--ink-2)" : "none"
              }}>
                <div style={{ fontFamily: "var(--mono)", fontSize: 12, color: "var(--accent-2)", letterSpacing: 1 }}>
                  {a.n}
                </div>
                <div>
                  <div style={{ fontFamily: "var(--hand)", fontWeight: 700, fontSize: 30, lineHeight: 1.1 }}>
                    {a.title}
                  </div>
                  <div style={{ fontFamily: "var(--hand)", fontSize: 17, color: "var(--ink-2)", marginTop: 6, maxWidth: 480 }}>
                    {a.body}
                  </div>
                </div>
                <ul style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--ink-2)", margin: 0, padding: 0, listStyle: "none", letterSpacing: 0.5 }}>
                  {a.points.map((p, j) => (
                    <li key={j} style={{ padding: "3px 0", borderBottom: "1px dotted var(--ink-2)" }}>
                      <span style={{ color: "var(--accent-2)", marginRight: 6 }}>+</span>{p}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CASES */}
      <div className="section" style={{ background: "var(--paper-2)", borderTop: "2px solid var(--ink)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "end", marginBottom: 36 }}>
          <div>
            <span className="eyebrow">§ 02 — Selected Cases</span>
            <h2>Where we've executed.</h2>
          </div>
          <div className="annot">all cases →</div>
        </div>

        {cases.map((c, i) => (
          <div key={i} className="case-row" style={{
            borderBottom: i === cases.length - 1 ? "2px solid var(--ink)" : "none",
            gridTemplateColumns: "180px 1.2fr 1.2fr 60px"
          }}>
            <div className="placeholder" style={{ height: 64 }}>
              <span style={{ fontFamily: "var(--hand)", fontWeight: 700, fontSize: 18, color: "var(--ink)" }}>
                {c.logo}
              </span>
            </div>
            <div>
              <div style={{ fontFamily: "var(--mono)", fontSize: 10, color: "var(--accent-2)", letterSpacing: 1.5 }}>
                {c.tag}
              </div>
              <div style={{ fontFamily: "var(--hand)", fontWeight: 700, fontSize: 26, marginTop: 4 }}>
                {c.name}
              </div>
              <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--ink-2)", letterSpacing: 0.5 }}>
                {c.sector}
              </div>
            </div>
            <div style={{ fontFamily: "var(--hand)", fontSize: 17, color: "var(--ink-2)", lineHeight: 1.35 }}>
              {c.summary}
            </div>
            <div style={{ fontFamily: "var(--mono)", fontSize: 22, color: "var(--ink)", textAlign: "right" }}>
              →
            </div>
          </div>
        ))}
      </div>

      {/* HOW WE WORK */}
      <div className="section">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: 60, alignItems: "start" }}>
          <div>
            <span className="eyebrow">§ 03 — How We Work</span>
            <h2>Strategy, then execution.</h2>
            <p className="lead">
              Two phases, one team. We stay through both — the data and the doing.
            </p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 28 }}>
            {howWeWork.map((p, i) => (
              <div key={i} style={{
                border: "2px solid var(--ink)",
                padding: 24,
                background: i === 0 ? "var(--paper)" : "var(--ink)",
                color: i === 0 ? "var(--ink)" : "var(--paper)",
                position: "relative"
              }}>
                <div style={{
                  fontFamily: "var(--mono)", fontSize: 11, letterSpacing: 2,
                  color: i === 0 ? "var(--ink-2)" : "var(--accent)"
                }}>
                  {p.phase}
                </div>
                <div style={{ fontFamily: "var(--hand)", fontWeight: 700, fontSize: 42, lineHeight: 1, marginTop: 4 }}>
                  {p.title}
                </div>
                <div style={{ fontFamily: "var(--hand)", fontSize: 18, marginTop: 8, opacity: 0.85 }}>
                  {p.sub}
                </div>
                <div style={{
                  marginTop: 18, paddingTop: 14,
                  borderTop: i === 0 ? "1px dashed var(--ink-2)" : "1px dashed #4a5260",
                  fontFamily: "var(--hand)", fontSize: 16, lineHeight: 1.4
                }}>
                  {p.body}
                </div>
                <ul style={{
                  margin: "16px 0 0", padding: 0, listStyle: "none",
                  fontFamily: "var(--mono)", fontSize: 11, letterSpacing: 0.4, lineHeight: 1.9
                }}>
                  {p.items.map((it, j) => (
                    <li key={j} style={{ display: "flex", gap: 8 }}>
                      <span style={{ color: "var(--accent)" }}>▸</span>
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
                <div style={{
                  marginTop: 18, padding: "10px 12px",
                  border: "1px dashed " + (i === 0 ? "var(--ink-2)" : "#4a5260"),
                  fontFamily: "var(--hand)", fontSize: 14, fontStyle: "italic", lineHeight: 1.3
                }}>
                  ↳ deliverable: {p.deliv}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <FooterCTA />
    </div>
  );
}
window.WireA = WireA;
