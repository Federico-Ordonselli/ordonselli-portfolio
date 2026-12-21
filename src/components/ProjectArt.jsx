import { covers } from '../data/covers';

// Le schermate verticali restano intere e centrate, come su un telefono;
// quelle orizzontali riempiono il riquadro.
export default function ProjectArt({ slug }) {
  const shot = covers[slug];
  const phone = shot.height > shot.width * 1.2;
  return <div className={`project-art art-shot${phone ? ' art-shot--phone' : ''}`} style={{ background: shot.bg }} aria-hidden="true">
    <img src={shot.src} width={shot.width} height={shot.height} alt="" loading="lazy" decoding="async" />
  </div>;
}
