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
  <LogoImg src="assets/logos/perpetuals.svg" alt="Perpetuals.com" h={22} />
);

window.LogoMPX = () => (
  <LogoImg src="assets/logos/mpx.jpeg" alt="MPX" h={36} />
);

window.LogoWIN = () => (
  <LogoImg src="assets/logos/win.webp" alt="WIN" h={30} />
);

window.LogoArcams = () => (
  <LogoImg src="assets/logos/arcams.jpeg" alt="Arcams" h={28} />
);

window.LogoCurrency = () => (
  <LogoImg src="assets/logos/currency.png" alt="Currency.com" h={20} />
);

window.LogoGator = () => (
  <LogoImg src="assets/logos/gator.webp" alt="Gator Mining" h={32} />
);

// ADI removed — keep export as a no-op so any stale references don't crash.
window.LogoADI = () => null;
