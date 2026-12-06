import britishCouncil from '../assets/logo-british-council.png';
import lush from '../assets/logo-lush.jpg';
import medlog from '../assets/logo-medlog.png';
import friesland from '../assets/logo-friesland.webp';
import schlumberger from '../assets/logo-schlumberger.png';
import './LogoWall.css';

const LOGOS = [
  { src: schlumberger, alt: 'Schlumberger logo' },
  { src: friesland, alt: 'FrieslandCampina logo' },
  { src: medlog, alt: 'Medlog logo' },
  { src: britishCouncil, alt: 'British Council logo' },
  { src: lush, alt: 'Lush Cosmetics logo' },
];

export default function LogoWall() {
  return (
    <div className="logo-wall-wrap">
      <div className="logos">
        <span className="eb logos-label">Leadership Experience From</span>
        {LOGOS.map((l) => (
          <img key={l.alt} src={l.src} alt={l.alt} width={140} height={36} loading="lazy" decoding="async" className={`lg-img${l.alt === 'FrieslandCampina logo' ? ' lg-img-lg' : ''}`} />
        ))}
      </div>
    </div>
  );
}
