/* Logo wordmarks for the trusted-by marquee — real client logos */

const LogoImg = ({ src, alt, h = 28, style }) => (
  <div className="logo-mark" title={alt}>
    <img
      src={src}
      alt={alt}
      style={{
        height: h,
        width: "auto",
        display: "block",
        objectFit: "contain",
        ...style,
      }} />
  </div>
);

window.LogoPerpetuals = () => (
  <LogoImg src={window.__resources.logoPerpetuals} alt="Perpetuals.com" h={22} />
);

window.LogoMPX = () => (
  <LogoImg src={window.__resources.logoMpx} alt="MPX" h={36} />
);

window.LogoWIN = () => (
  <LogoImg src={window.__resources.logoWin} alt="WIN" h={30} />
);

window.LogoArcams = () => (
  <LogoImg src={window.__resources.logoArcams} alt="Arcams" h={28} />
);

window.LogoCurrency = () => (
  <LogoImg src={window.__resources.logoCurrency} alt="Currency.com" h={20} />
);

window.LogoGator = () => (
  <LogoImg src={window.__resources.logoGator} alt="Gator Mining" h={32} />
);

// ADI removed — keep export as a no-op so any stale references don't crash.
window.LogoADI = () => null;
