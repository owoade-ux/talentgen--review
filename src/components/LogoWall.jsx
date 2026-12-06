import tsl from '../assets/logo-tsl.png';
import medlog from '../assets/logo-medlog.png';
import friesland from '../assets/logo-friesland.webp';
import schlumberger from '../assets/logo-schlumberger.png';
import './LogoWall.css';

const LOGOS = [
  { src: schlumberger, alt: 'Schlumberger logo' },
  { src: friesland, alt: 'FrieslandCampina logo' },
  { src: medlog, alt: 'Medlog logo' },
  { src: tsl, alt: 'TSL logo', cls: ' lg-img-tall' },
];

export default function LogoWall() {
  return (
    <div className="logo-wall-wrap">
      <div className="logos">
        <span className="eb logos-label">Leadership Experience From</span>
        {LOGOS.map((l) => (
          <img key={l.alt} src={l.src} alt={l.alt} width={160} height={44} loading="lazy" decoding="async" className={`lg-img${l.alt === 'FrieslandCampina logo' ? ' lg-img-lg' : ''}${l.cls || ''}`} />
        ))}
      </div>
    </div>
  );
}
