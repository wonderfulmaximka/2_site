/* App shell: tab control + global tweaks */
const { useState, useEffect } = React;

function App() {
  const [tab, setTab] = useState("A");
  const [tweaks, setTweak] = window.useTweaks
    ? window.useTweaks(/*EDITMODE-BEGIN*/{
        "grain": 0.55,
        "accent": "#2bb3d9",
        "accentDeep": "#1d6fb0",
        "paper": "#f7f5ef"
      }/*EDITMODE-END*/)
    : [{ grain: 0.55, accent: "#2bb3d9", accentDeep: "#1d6fb0", paper: "#f7f5ef" }, () => {}];

  useEffect(() => {
    const r = document.documentElement.style;
    r.setProperty("--grain", tweaks.grain);
    r.setProperty("--accent", tweaks.accent);
    r.setProperty("--accent-2", tweaks.accentDeep);
    r.setProperty("--paper", tweaks.paper);
  }, [tweaks]);

  const tabs = [
    { id: "A", label: "A · Editorial Grid" },
    { id: "B", label: "B · Big-Type Statement" },
    { id: "C", label: "C · Research Report" },
    { id: "D", label: "D · Modular Tiles" },
  ];

  const Wire = { A: window.WireA, B: window.WireB, C: window.WireC, D: window.WireD }[tab];

  return (
    <>
      <div className="tabbar">
        <span className="brand">Coinstruct <b>·</b> Landing Wireframes</span>
        <span className="meta">v0.1 · low-fi exploration</span>
        <span className="sep"></span>
        <div className="tabs">
          {tabs.map(t => (
            <button key={t.id}
              className={"tab " + (tab === t.id ? "active" : "")}
              onClick={() => setTab(t.id)}>
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {Wire && <Wire />}

      {window.TweaksPanel && (
        <window.TweaksPanel title="Tweaks">
          <window.TweakSection title="Paper">
            <window.TweakSlider label="Grain"
              value={tweaks.grain} min={0} max={1} step={0.05}
              onChange={v => setTweak('grain', v)} />
            <window.TweakColor label="Paper"
              value={tweaks.paper}
              onChange={v => setTweak('paper', v)} />
          </window.TweakSection>
          <window.TweakSection title="Accent">
            <window.TweakColor label="Cyan"
              value={tweaks.accent}
              onChange={v => setTweak('accent', v)} />
            <window.TweakColor label="Deep blue"
              value={tweaks.accentDeep}
              onChange={v => setTweak('accentDeep', v)} />
          </window.TweakSection>
        </window.TweaksPanel>
      )}
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
