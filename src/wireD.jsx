/* Wireframe D — Modular asymmetric tiles, animated token flow */
function WireD() {
  const { NavRow, FooterCTA, NetworkGraph, TokenFlow, IsoStack, cases, areas, howWeWork } = window.wfShared;

  return (
    <div className="frame">
      <div className="frame-label">DIRECTION <b>D</b> · MODULAR TILES</div>

      <NavRow />

      {/* HERO — asymmetric grid */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "1.6fr 1fr",
        gridTemplateRows: "auto auto auto",
        gap: 0,
        borderBottom: "2px solid var(--ink)"
      }}>
        {/* big hero text tile */}
        <div style={{
          gridColumn: "1 / 2", gridRow: "1 / 3",
          padding: "64px 48px", borderRight: "2px solid var(--ink)",
          display: "flex", flexDirection: "column", justifyContent: "space-between"
        }}>
          <div className="chip" style={{ alignSelf: "flex-start" }}>
            <span className="dot"></span>TOKENIZATION · ADVISORY · EXECUTION
          </div>
          <h1 style={{
            margin: "32px 0 0", fontFamily: "var(--hand)", fontWeight: 700,
            fontSize: 86, lineHeight: 0.95, letterSpacing: -2
          }}>
            Helping financial firms<br/>
            grow revenue through<br/>
            digital assets &amp;<br/>
            <span style={{
              borderBottom: "6px solid var(--accent)", paddingBottom: 2
            }}>tokenization.</span>
          </h1>
          <p style={{ fontFamily: "var(--hand)", fontSize: 20, color: "var(--ink-2)", maxWidth: 540, margin: "32px 0 0" }}>
            Strategy, then execution. We're the crypto lead on your team — from MiCA paperwork to live token markets.
          </p>
          <div style={{ display: "flex", gap: 16, marginTop: 36 }}>
            <button className="btn">Book a Strategy Call →</button>
            <button className="btn ghost">View Cases</button>
          </div>
        </div>

        {/* network graph tile */}
        <div style={{
          padding: 28, borderBottom: "2px solid var(--ink)",
          background: "rgba(43,179,217,0.08)",
          display: "flex", flexDirection: "column"
        }}>
          <div style={{ fontFamily: "var(--mono)", fontSize: 10, letterSpacing: 1.5, color: "var(--ink-2)", marginBottom: 8 }}>
            ✦ COINSTRUCT.ALPHA · LIVE
          </div>
          <NetworkGraph width={380} height={280} />
        </div>

        {/* iso stack tile */}
        <div style={{ padding: 24, display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <div style={{ fontFamily: "var(--mono)", fontSize: 10, letterSpacing: 1.5, color: "var(--ink-2)", marginBottom: 4 }}>
            ARCHITECTURE
          </div>
          <IsoStack width={360} height={240} />
        </div>

        {/* metric strip across full bottom */}
        <div style={{
          gridColumn: "1 / 3",
          display: "grid", gridTemplateColumns: "repeat(4, 1fr)",
          borderTop: "2px solid var(--ink)",
          background: "var(--ink)", color: "var(--paper)"
        }}>
          {[
            ["$240B+", "client backers"],
            ["$7.4M", "AUM tokenized"],
            ["11.7B+", "trades modelled"],
            ["50K+", "users onboarded"]
          ].map(([n, l], i) => (
            <div key={i} style={{
              padding: "18px 24px",
              borderRight: i < 3 ? "1px dashed #4a5260" : "none"
            }}>
              <div style={{ fontFamily: "var(--hand)", fontWeight: 700, fontSize: 32, color: "var(--accent)" }}>{n}</div>
              <div style={{ fontFamily: "var(--mono)", fontSize: 10, color: "#cfcabb", letterSpacing: 1, textTransform: "uppercase" }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* AREAS — three asymmetric tiles, middle one taller / accent */}
      <div className="section" style={{ padding: "72px 64px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "end", marginBottom: 32 }}>
          <div>
            <span className="eyebrow">Areas of Expertise</span>
            <h2 style={{ fontSize: 56, lineHeight: 1 }}>Pick a lane. We'll<br/>build the runway.</h2>
          </div>
          <div className="annot" style={{ fontSize: 16, maxWidth: 280 }}>
            most engagements blend two lanes
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr 1fr", gap: 24, alignItems: "stretch" }}>
          {areas.map((a, i) => {
            const featured = i === 1;
            return (
              <div key={i} style={{
                border: "2px solid var(--ink)",
                background: featured ? "var(--ink)" : "var(--paper)",
                color: featured ? "var(--paper)" : "var(--ink)",
                padding: 28, position: "relative",
                transform: featured ? "translateY(-12px)" : "none",
                boxShadow: featured ? "6px 6px 0 var(--accent)" : "4px 4px 0 var(--ink)"
              }}>
                <div style={{
                  fontFamily: "var(--hand)", fontWeight: 700, fontSize: 86,
                  lineHeight: 0.8, color: featured ? "var(--accent)" : "var(--accent-2)"
                }}>
                  {a.n}
                </div>
                <div style={{ fontFamily: "var(--hand)", fontWeight: 700, fontSize: 30, marginTop: 10, lineHeight: 1.05 }}>
                  {a.title}
                </div>
                <p style={{ fontFamily: "var(--hand)", fontSize: 17, marginTop: 10, lineHeight: 1.4, opacity: 0.85 }}>
                  {a.body}
                </p>
                <div style={{
                  marginTop: 18, paddingTop: 14,
                  borderTop: "1px dashed " + (featured ? "#4a5260" : "var(--ink-2)")
                }}>
                  {a.points.map((p, j) => (
                    <div key={j} style={{ fontFamily: "var(--mono)", fontSize: 11, padding: "3px 0", letterSpacing: 0.4 }}>
                      <span style={{ color: featured ? "var(--accent)" : "var(--accent-2)", marginRight: 6 }}>+</span>{p}
                    </div>
                  ))}
                </div>
                <div style={{
                  position: "absolute", bottom: 12, right: 16,
                  fontFamily: "var(--mono)", fontSize: 11
                }}>
                  →
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* CASES — alternating row tiles with side image area */}
      <div className="section" style={{ background: "var(--paper-2)", borderTop: "2px solid var(--ink)", padding: "72px 64px" }}>
        <span className="eyebrow">Selected Cases</span>
        <h2 style={{ fontSize: 56, lineHeight: 1, marginBottom: 36 }}>Built · launched · operating.</h2>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 28 }}>
          {cases.map((c, i) => (
            <div key={i} style={{
              border: "2px solid var(--ink)", background: "var(--paper)",
              display: "grid", gridTemplateColumns: "140px 1fr",
              minHeight: 200
            }}>
              <div style={{
                borderRight: "2px solid var(--ink)",
                background: "var(--paper-2)",
                display: "flex", alignItems: "center", justifyContent: "center",
                padding: 14
              }}>
                <div className="placeholder accent" style={{ width: "100%", height: "100%" }}>
                  <span style={{ fontFamily: "var(--hand)", fontWeight: 700, fontSize: 16 }}>{c.logo}</span>
                </div>
              </div>
              <div style={{ padding: 22 }}>
                <div style={{ fontFamily: "var(--mono)", fontSize: 10, letterSpacing: 1.5, color: "var(--accent-2)" }}>{c.tag}</div>
                <div style={{ fontFamily: "var(--hand)", fontWeight: 700, fontSize: 28, marginTop: 4, lineHeight: 1 }}>
                  {c.name}
                </div>
                <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--ink-2)", marginTop: 4 }}>
                  {c.sector}
                </div>
                <p style={{ fontFamily: "var(--hand)", fontSize: 17, color: "var(--ink-2)", marginTop: 12, lineHeight: 1.35 }}>
                  {c.summary}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* HOW WE WORK — horizontal phases with token-flow strip */}
      <div className="section" style={{ padding: "72px 64px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "end", marginBottom: 24 }}>
          <div>
            <span className="eyebrow">How We Work</span>
            <h2 style={{ fontSize: 56, lineHeight: 1 }}>Strategy, then<br/>execution.</h2>
          </div>
          <div className="annot" style={{ fontSize: 16, maxWidth: 280 }}>
            most clients move into Phase 02 in 6–8 wks
          </div>
        </div>

        <div style={{ border: "2px solid var(--ink)", padding: 18, marginBottom: 28, background: "rgba(43,179,217,0.06)" }}>
          <TokenFlow width={1100} height={160} />
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
          {howWeWork.map((p, i) => (
            <div key={i} style={{
              border: "2px solid var(--ink)",
              padding: 28,
              background: i === 0 ? "var(--paper)" : "var(--ink)",
              color: i === 0 ? "var(--ink)" : "var(--paper)"
            }}>
              <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
                <div style={{ fontFamily: "var(--mono)", fontSize: 11, letterSpacing: 2, color: i === 0 ? "var(--ink-2)" : "var(--accent)" }}>
                  {p.phase}
                </div>
                <div style={{ fontFamily: "var(--mono)", fontSize: 11, letterSpacing: 1 }}>
                  {i === 0 ? "WEEKS 1–6" : "WEEKS 6–24+"}
                </div>
              </div>
              <div style={{ fontFamily: "var(--hand)", fontWeight: 700, fontSize: 56, lineHeight: 0.95, marginTop: 6 }}>
                {p.title}
              </div>
              <div style={{ fontFamily: "var(--hand)", fontSize: 20, marginTop: 8, opacity: 0.85 }}>
                {p.sub}
              </div>
              <p style={{ fontFamily: "var(--hand)", fontSize: 16, marginTop: 12, lineHeight: 1.4, opacity: 0.85 }}>
                {p.body}
              </p>
              <div style={{
                marginTop: 18, paddingTop: 14,
                borderTop: "1px dashed " + (i === 0 ? "var(--ink-2)" : "#4a5260"),
                display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px 18px",
                fontFamily: "var(--mono)", fontSize: 11
              }}>
                {p.items.map((it, j) => (
                  <div key={j}>
                    <span style={{ color: i === 0 ? "var(--accent-2)" : "var(--accent)", marginRight: 6 }}>0{j + 1}</span>{it}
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
window.WireD = WireD;
