/* Wireframe B — Big-Type Statement (Gauntlet-style monolithic hero, lots of whitespace) */
function WireB() {
  const { NavRow, FooterCTA, IsoStack, cases, areas, howWeWork } = window.wfShared;

  return (
    <div className="frame">
      <div className="frame-label">DIRECTION <b>B</b> · BIG-TYPE STATEMENT</div>

      <NavRow />

      {/* HERO — oversized type, single isometric motif right */}
      <div style={{ padding: "100px 64px 80px", borderBottom: "2px solid var(--ink)", position: "relative" }}>
        {/* corner index */}
        <div style={{ position: "absolute", top: 32, right: 64, fontFamily: "var(--mono)", fontSize: 11, letterSpacing: 2, color: "var(--ink-2)" }}>
          [001] / HERO
        </div>
        <div style={{ fontFamily: "var(--mono)", fontSize: 12, letterSpacing: 2, marginBottom: 24, color: "var(--ink-2)" }}>
          ✦&nbsp;&nbsp;COINSTRUCT — TOKENIZATION ADVISORY &amp; EXECUTION
        </div>
        <h1 style={{
          margin: 0, fontFamily: "var(--hand)", fontWeight: 700,
          fontSize: 124, lineHeight: 0.92, letterSpacing: -3, maxWidth: 1100
        }}>
          Helping financial<br/>
          firms <span style={{
            background: "linear-gradient(transparent 60%, rgba(43,179,217,0.4) 60%)",
            padding: "0 4px"
          }}>grow revenue</span><br/>
          through digital assets<br/>
          &amp; tokenization.
        </h1>

        <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 40, marginTop: 56, alignItems: "end" }}>
          <div>
            <p style={{ fontFamily: "var(--hand)", fontSize: 24, color: "var(--ink-2)", maxWidth: 600, lineHeight: 1.3, margin: 0 }}>
              For banks, brokers, fintechs and asset owners — we shape the strategy, then execute as the crypto lead on your team.
            </p>
            <div style={{ display: "flex", gap: 16, marginTop: 28 }}>
              <button className="btn accent" style={{ fontSize: 20, padding: "14px 22px" }}>
                Book a Strategy Call →
              </button>
              <div className="annot" style={{ fontSize: 16 }}>
                or read the one-pager
              </div>
            </div>
          </div>
          <div style={{ display: "flex", justifyContent: "flex-end" }}>
            <IsoStack width={420} height={320} />
          </div>
        </div>
      </div>

      {/* MARQUEE-STYLE CLIENT BAR */}
      <div style={{
        padding: "22px 64px",
        background: "var(--ink)", color: "var(--paper)",
        display: "flex", alignItems: "center", gap: 56,
        fontFamily: "var(--mono)", fontSize: 13, letterSpacing: 2
      }}>
        <span style={{ color: "var(--accent)" }}>✦ TRUSTED BY</span>
        <span>PERPETUALS.COM</span>
        <span style={{ opacity: 0.4 }}>/</span>
        <span>ADI FOUNDATION</span>
        <span style={{ opacity: 0.4 }}>/</span>
        <span>WIN INVESTMENTS</span>
        <span style={{ opacity: 0.4 }}>/</span>
        <span>ARCAMS</span>
        <span style={{ opacity: 0.4 }}>/</span>
        <span>MARCO POLO SECURITIES</span>
      </div>

      {/* AREAS — vertical list w/ giant numbers */}
      <div className="section" style={{ padding: "100px 64px" }}>
        <span className="eyebrow">Areas of Expertise</span>
        <h2 style={{ fontSize: 68, maxWidth: 900, lineHeight: 1 }}>
          Three lanes into digital&nbsp;assets.
        </h2>

        <div style={{ marginTop: 56 }}>
          {areas.map((a, i) => (
            <div key={i} style={{
              display: "grid", gridTemplateColumns: "200px 1fr 1fr",
              gap: 40, padding: "44px 0",
              borderTop: "2px solid var(--ink)",
              borderBottom: i === areas.length - 1 ? "2px solid var(--ink)" : "none",
              alignItems: "start"
            }}>
              <div style={{
                fontFamily: "var(--hand)", fontWeight: 700, fontSize: 140,
                lineHeight: 0.8, color: "var(--accent-2)", letterSpacing: -4
              }}>
                {a.n}
              </div>
              <div>
                <div style={{ fontFamily: "var(--hand)", fontWeight: 700, fontSize: 44, lineHeight: 1.05 }}>
                  {a.title}
                </div>
                <p style={{ fontFamily: "var(--hand)", fontSize: 20, color: "var(--ink-2)", marginTop: 14, lineHeight: 1.4 }}>
                  {a.body}
                </p>
              </div>
              <div>
                <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--ink-2)", letterSpacing: 2, marginBottom: 12 }}>
                  WE COVER
                </div>
                {a.points.map((p, j) => (
                  <div key={j} style={{
                    fontFamily: "var(--hand)", fontSize: 18,
                    padding: "10px 0", borderBottom: "1px dashed var(--ink-2)"
                  }}>
                    <span style={{ color: "var(--accent-2)", marginRight: 8, fontFamily: "var(--mono)", fontSize: 12 }}>
                      —
                    </span>
                    {p}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CASES — large card grid */}
      <div className="section" style={{ background: "var(--paper-2)", borderTop: "2px solid var(--ink)", padding: "100px 64px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "end", marginBottom: 48 }}>
          <div>
            <span className="eyebrow">Selected Cases</span>
            <h2 style={{ fontSize: 64, lineHeight: 1 }}>Cases.</h2>
          </div>
          <div style={{ fontFamily: "var(--hand)", fontSize: 20, color: "var(--ink-2)", maxWidth: 380, textAlign: "right" }}>
            From utility tokens to on-chain carbon — selected work where we shaped the strategy and shipped.
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32 }}>
          {cases.map((c, i) => (
            <div key={i} style={{
              border: "2px solid var(--ink)", background: "var(--paper)",
              padding: 32, position: "relative", minHeight: 240
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: 24 }}>
                <div className="placeholder" style={{ width: 140, height: 56 }}>
                  <span style={{ fontFamily: "var(--hand)", fontWeight: 700, fontSize: 18 }}>{c.logo}</span>
                </div>
                <div style={{ fontFamily: "var(--mono)", fontSize: 10, letterSpacing: 1.5, color: "var(--accent-2)" }}>
                  {c.tag}
                </div>
              </div>
              <div style={{ fontFamily: "var(--hand)", fontWeight: 700, fontSize: 36, lineHeight: 1 }}>
                {c.name}
              </div>
              <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--ink-2)", marginTop: 4, letterSpacing: 0.5 }}>
                {c.sector}
              </div>
              <p style={{ fontFamily: "var(--hand)", fontSize: 18, color: "var(--ink-2)", marginTop: 20, lineHeight: 1.4 }}>
                {c.summary}
              </p>
              <div style={{
                position: "absolute", bottom: 24, right: 24,
                fontFamily: "var(--mono)", fontSize: 12, letterSpacing: 1
              }}>
                READ CASE →
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* HOW WE WORK — two giant numbered columns */}
      <div className="section" style={{ padding: "100px 64px" }}>
        <span className="eyebrow">How We Work</span>
        <h2 style={{ fontSize: 68, maxWidth: 900, lineHeight: 1 }}>
          Two phases. One&nbsp;team.
        </h2>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 0, marginTop: 56, border: "2px solid var(--ink)" }}>
          {howWeWork.map((p, i) => (
            <div key={i} style={{
              padding: 36,
              borderRight: i === 0 ? "2px solid var(--ink)" : "none",
              background: i === 0 ? "var(--paper)" : "var(--paper-2)"
            }}>
              <div style={{ display: "flex", alignItems: "baseline", gap: 16, marginBottom: 24 }}>
                <span style={{ fontFamily: "var(--hand)", fontWeight: 700, fontSize: 96, lineHeight: 0.8, color: "var(--accent-2)" }}>
                  {i + 1}
                </span>
                <div>
                  <div style={{ fontFamily: "var(--mono)", fontSize: 11, letterSpacing: 2, color: "var(--ink-2)" }}>{p.phase}</div>
                  <div style={{ fontFamily: "var(--hand)", fontWeight: 700, fontSize: 52, lineHeight: 0.95 }}>{p.title}</div>
                </div>
              </div>
              <div style={{ fontFamily: "var(--hand)", fontSize: 22, lineHeight: 1.3 }}>{p.sub}</div>
              <p style={{ fontFamily: "var(--hand)", fontSize: 17, color: "var(--ink-2)", marginTop: 14, lineHeight: 1.45 }}>
                {p.body}
              </p>
              <div style={{ marginTop: 22, paddingTop: 20, borderTop: "1px dashed var(--ink-2)" }}>
                <div style={{ fontFamily: "var(--mono)", fontSize: 11, letterSpacing: 1.5, color: "var(--ink-2)", marginBottom: 10 }}>
                  WORKSTREAMS
                </div>
                {p.items.map((it, j) => (
                  <div key={j} style={{ fontFamily: "var(--hand)", fontSize: 17, padding: "6px 0" }}>
                    <span style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--accent-2)", marginRight: 10 }}>
                      0{j + 1}
                    </span>
                    {it}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <FooterCTA />
    </div>
  );
}
window.WireB = WireB;
