import { useState } from 'react';
import { ArtworkKind } from '../types/catalog';

interface ProductVisualProps {
  name: string;
  image?: string;
  artwork?: ArtworkKind;
  className?: string;
  size?: 'card' | 'modal' | 'thumb';
}

function StudioArtwork({ kind }: { kind: ArtworkKind }) {
  switch (kind) {
    case 'acrylic-powder':
      return (
        <svg viewBox="0 0 240 240" className="w-full h-full" aria-hidden="true">
          <defs>
            <radialGradient id="bg-ap" cx="50%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#FDFBF9" />
              <stop offset="100%" stopColor="#ECE6F2" />
            </radialGradient>
            <linearGradient id="gold-ap" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#B8902D" />
              <stop offset="45%" stopColor="#EBD07E" />
              <stop offset="100%" stopColor="#9A761E" />
            </linearGradient>
            <linearGradient id="jar-ap" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#1D1626" />
              <stop offset="50%" stopColor="#322342" />
              <stop offset="100%" stopColor="#150F1D" />
            </linearGradient>
          </defs>
          <rect width="240" height="240" fill="url(#bg-ap)" />
          <ellipse cx="120" cy="184" rx="58" ry="12" fill="#2B0F47" opacity="0.12" />
          {/* Acrylic powder jar */}
          <rect x="64" y="102" width="112" height="78" rx="14" fill="url(#jar-ap)" />
          <rect x="64" y="102" width="112" height="14" rx="4" fill="#0F0B14" opacity="0.35" />
          {/* Brushed gold cap */}
          <rect x="68" y="76" width="104" height="28" rx="8" fill="url(#gold-ap)" />
          <rect x="74" y="79" width="92" height="3" rx="1.5" fill="#FFF7DA" opacity="0.45" />
          {/* Minimalist label */}
          <rect x="78" y="122" width="84" height="40" rx="4" fill="#FAF8FC" opacity="0.94" />
          <line x1="94" y1="136" x2="146" y2="136" stroke="#2B0F47" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="104" y1="145" x2="136" y2="145" stroke="#C89D3C" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="120" cy="154" r="3" fill="#DFA6A8" />
          {/* Powder scoop accent */}
          <ellipse cx="170" cy="180" rx="22" ry="7" fill="#DFA6A8" opacity="0.7" />
        </svg>
      );

    case 'monomer':
      return (
        <svg viewBox="0 0 240 240" className="w-full h-full" aria-hidden="true">
          <defs>
            <radialGradient id="bg-mn" cx="50%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#FDFBF9" />
              <stop offset="100%" stopColor="#EBE5F1" />
            </radialGradient>
            <linearGradient id="glass-mn" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#2A1242" />
              <stop offset="40%" stopColor="#52267A" />
              <stop offset="75%" stopColor="#33154F" />
              <stop offset="100%" stopColor="#1D0B2E" />
            </linearGradient>
            <linearGradient id="gold-mn" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#B28A26" />
              <stop offset="50%" stopColor="#EBD07E" />
              <stop offset="100%" stopColor="#94711A" />
            </linearGradient>
          </defs>
          <rect width="240" height="240" fill="url(#bg-mn)" />
          <ellipse cx="120" cy="196" rx="48" ry="10" fill="#2B0F47" opacity="0.13" />
          {/* Bottle body */}
          <path d="M84 96 C84 82, 102 74, 104 68 L136 68 C138 74, 156 82, 156 96 L156 184 C156 191, 150 196, 143 196 L97 196 C90 196, 84 191, 84 184 Z" fill="url(#glass-mn)" />
          {/* Specular highlight */}
          <rect x="93" y="96" width="8" height="86" rx="4" fill="#FFFFFF" opacity="0.16" />
          {/* Cap */}
          <rect x="101" y="42" width="38" height="28" rx="5" fill="url(#gold-mn)" />
          {/* Label */}
          <rect x="92" y="114" width="56" height="58" rx="3" fill="#FAF8FC" opacity="0.95" />
          <line x1="103" y1="132" x2="137" y2="132" stroke="#1E142B" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="109" y1="143" x2="131" y2="143" stroke="#D4AF37" strokeWidth="2" strokeLinecap="round" />
          <line x1="105" y1="154" x2="135" y2="154" stroke="#8C7E9E" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case 'dehydrator':
      return (
        <svg viewBox="0 0 240 240" className="w-full h-full" aria-hidden="true">
          <defs>
            <radialGradient id="bg-dh" cx="50%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#FDFCFA" />
              <stop offset="100%" stopColor="#EAE5F0" />
            </radialGradient>
            <linearGradient id="bottle-dh" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#EAE6F2" />
              <stop offset="50%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#D7CFE3" />
            </linearGradient>
            <linearGradient id="cap-dh" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#240D3B" />
              <stop offset="55%" stopColor="#461E6E" />
              <stop offset="100%" stopColor="#1A092B" />
            </linearGradient>
          </defs>
          <rect width="240" height="240" fill="url(#bg-dh)" />
          <ellipse cx="120" cy="192" rx="44" ry="9" fill="#2B0F47" opacity="0.12" />
          {/* Frosted white bottle */}
          <rect x="86" y="102" width="68" height="86" rx="14" fill="url(#bottle-dh)" stroke="#D5CCE0" strokeWidth="1.5" />
          {/* Gold collar */}
          <rect x="103" y="92" width="34" height="12" rx="2" fill="#D4AF37" />
          {/* Deep plum cap */}
          <rect x="105" y="48" width="30" height="46" rx="6" fill="url(#cap-dh)" />
          <rect x="110" y="54" width="4" height="34" rx="2" fill="#FFFFFF" opacity="0.18" />
          {/* Typography accent */}
          <line x1="102" y1="136" x2="138" y2="136" stroke="#2B0F47" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="109" y1="147" x2="131" y2="147" stroke="#C89D3C" strokeWidth="2" strokeLinecap="round" />
          <circle cx="120" cy="162" r="5" fill="none" stroke="#2B0F47" strokeWidth="1.5" opacity="0.5" />
        </svg>
      );

    case 'cuticle-oil':
      return (
        <svg viewBox="0 0 240 240" className="w-full h-full" aria-hidden="true">
          <defs>
            <radialGradient id="bg-co" cx="50%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#FDFBF8" />
              <stop offset="100%" stopColor="#EDE6F0" />
            </radialGradient>
            <linearGradient id="oil-co" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F4DA8E" />
              <stop offset="55%" stopColor="#D9A842" />
              <stop offset="100%" stopColor="#A97920" />
            </linearGradient>
          </defs>
          <rect width="240" height="240" fill="url(#bg-co)" />
          <ellipse cx="120" cy="194" rx="44" ry="9" fill="#432818" opacity="0.12" />
          {/* Clear glass bottle with golden oil */}
          <rect x="86" y="106" width="68" height="84" rx="16" fill="#FFFFFF" opacity="0.7" stroke="#E0D6C5" strokeWidth="1.5" />
          <rect x="92" y="118" width="56" height="66" rx="11" fill="url(#oil-co)" opacity="0.88" />
          {/* Botanical stem inside */}
          <path d="M120 176 Q116 148 124 126" stroke="#7A4C8F" strokeWidth="2" fill="none" opacity="0.65" />
          <ellipse cx="115" cy="146" rx="4" ry="2.2" transform="rotate(-30 115 146)" fill="#6C3B82" opacity="0.6" />
          <ellipse cx="125" cy="136" rx="4" ry="2.2" transform="rotate(28 125 136)" fill="#6C3B82" opacity="0.6" />
          {/* Dropper collar + bulb */}
          <rect x="104" y="90" width="32" height="18" rx="3" fill="#D4AF37" />
          <path d="M109 90 L109 62 C109 52, 131 52, 131 62 L131 90 Z" fill="#231233" />
          <rect x="97" y="122" width="6" height="54" rx="3" fill="#FFFFFF" opacity="0.35" />
        </svg>
      );

    case 'dust-collector':
      return (
        <svg viewBox="0 0 240 240" className="w-full h-full" aria-hidden="true">
          <defs>
            <radialGradient id="bg-dc" cx="50%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#FDFCFA" />
              <stop offset="100%" stopColor="#EAE5F1" />
            </radialGradient>
            <linearGradient id="body-dc" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#DFDAE6" />
            </linearGradient>
          </defs>
          <rect width="240" height="240" fill="url(#bg-dc)" />
          <ellipse cx="120" cy="176" rx="76" ry="15" fill="#2B0F47" opacity="0.12" />
          {/* Main ergonomic sloped chassis */}
          <path d="M44 134 C44 108, 66 94, 120 94 C174 94, 196 108, 196 134 L190 162 C188 171, 178 176, 166 176 L74 176 C62 176, 52 171, 50 162 Z" fill="url(#body-dc)" stroke="#D4CDDF" strokeWidth="1.5" />
          {/* Gold trim ring */}
          <ellipse cx="120" cy="128" rx="44" ry="20" fill="#1E1729" stroke="#D4AF37" strokeWidth="3.5" />
          {/* Fan vents */}
          <ellipse cx="120" cy="128" rx="32" ry="14" fill="none" stroke="#D4AF37" strokeWidth="1.2" opacity="0.55" />
          <ellipse cx="120" cy="128" rx="18" ry="8" fill="none" stroke="#D4AF37" strokeWidth="1.2" opacity="0.55" />
          <circle cx="120" cy="128" r="5" fill="#D4AF37" />
          {/* Power knob */}
          <circle cx="174" cy="148" r="7" fill="#D4AF37" />
          <circle cx="174" cy="148" r="3" fill="#2B0F47" />
        </svg>
      );

    case 'kolinsky-brush':
      return (
        <svg viewBox="0 0 240 240" className="w-full h-full" aria-hidden="true">
          <defs>
            <radialGradient id="bg-kb" cx="50%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#FDFCFA" />
              <stop offset="100%" stopColor="#ECE6F2" />
            </radialGradient>
            <linearGradient id="handle-kb" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#4F1E7D" />
              <stop offset="50%" stopColor="#2B0F47" />
              <stop offset="100%" stopColor="#160924" />
            </linearGradient>
            <linearGradient id="ferrule-kb" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#EBD07E" />
              <stop offset="50%" stopColor="#C89D3C" />
              <stop offset="100%" stopColor="#8E6C19" />
            </linearGradient>
          </defs>
          <rect width="240" height="240" fill="url(#bg-kb)" />
          <ellipse cx="120" cy="186" rx="70" ry="10" fill="#2B0F47" opacity="0.1" />
          <g transform="rotate(-38 120 120)">
            {/* Metallic handle */}
            <rect x="34" y="112" width="112" height="16" rx="8" fill="url(#handle-kb)" />
            <rect x="44" y="115" width="90" height="3" rx="1.5" fill="#FFFFFF" opacity="0.22" />
            {/* Gold ferrule */}
            <rect x="142" y="111" width="32" height="18" rx="3" fill="url(#ferrule-kb)" />
            <line x1="150" y1="111" x2="150" y2="129" stroke="#7A5B14" strokeWidth="1" opacity="0.5" />
            <line x1="166" y1="111" x2="166" y2="129" stroke="#7A5B14" strokeWidth="1" opacity="0.5" />
            {/* Kolinsky tapered natural bristles */}
            <path d="M174 113 C188 113, 200 116, 212 120 C200 124, 188 127, 174 127 Z" fill="#8C5934" />
            <path d="M174 116 C188 116, 198 118, 210 120 C198 121, 188 120, 174 119 Z" fill="#C48F5E" opacity="0.65" />
          </g>
        </svg>
      );

    case 'nail-files':
      return (
        <svg viewBox="0 0 240 240" className="w-full h-full" aria-hidden="true">
          <defs>
            <radialGradient id="bg-nf" cx="50%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#FDFCFA" />
              <stop offset="100%" stopColor="#EBE6F2" />
            </radialGradient>
          </defs>
          <rect width="240" height="240" fill="url(#bg-nf)" />
          <ellipse cx="122" cy="190" rx="64" ry="11" fill="#2B0F47" opacity="0.11" />
          {/* Three fanned boomerang nail files */}
          <g transform="rotate(-18 120 130)">
            <path d="M96 48 C118 82, 118 158, 96 192 C86 196, 76 190, 76 180 C94 152, 94 88, 76 60 C76 50, 86 44, 96 48 Z" fill="#463E52" />
            <path d="M93 52 C113 84, 113 156, 93 188" stroke="#D4AF37" strokeWidth="2.5" fill="none" />
          </g>
          <g transform="rotate(4 120 130)">
            <path d="M114 44 C138 80, 138 160, 114 196 C103 200, 92 194, 92 183 C112 153, 112 87, 92 57 C92 46, 103 40, 114 44 Z" fill="#2E263B" />
            <path d="M111 49 C132 82, 132 158, 111 191" stroke="#E5C567" strokeWidth="2.5" fill="none" />
          </g>
          <g transform="rotate(24 120 130)">
            <path d="M132 50 C154 84, 154 156, 132 190 C122 194, 112 188, 112 178 C130 150, 130 90, 112 62 C112 52, 122 46, 132 50 Z" fill="#5D546B" />
            <path d="M129 54 C149 86, 149 154, 129 186" stroke="#C89D3C" strokeWidth="2.2" fill="none" />
          </g>
        </svg>
      );

    case 'lash-tray':
      return (
        <svg viewBox="0 0 240 240" className="w-full h-full" aria-hidden="true">
          <defs>
            <radialGradient id="bg-lt" cx="50%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#FDFCFA" />
              <stop offset="100%" stopColor="#ECE6F2" />
            </radialGradient>
          </defs>
          <rect width="240" height="240" fill="url(#bg-lt)" />
          <ellipse cx="120" cy="192" rx="64" ry="10" fill="#2B0F47" opacity="0.12" />
          {/* Luxury lash box */}
          <rect x="64" y="48" width="112" height="140" rx="10" fill="#181221" stroke="#D4AF37" strokeWidth="2" />
          <rect x="74" y="60" width="92" height="116" rx="5" fill="#FAF8FC" />
          {/* Lash strips */}
          {[76, 94, 112, 130, 148, 164].map((y) => (
            <g key={y}>
              <line x1="84" y1={y} x2="156" y2={y} stroke="#191321" strokeWidth="3.2" strokeLinecap="round" />
              <line x1="86" y1={y - 4} x2="154" y2={y - 4} stroke="#191321" strokeWidth="1.5" strokeDasharray="2 3" />
            </g>
          ))}
          <rect x="92" y="52" width="56" height="5" rx="2.5" fill="#D4AF37" />
        </svg>
      );

    case 'brow-henna':
      return (
        <svg viewBox="0 0 240 240" className="w-full h-full" aria-hidden="true">
          <defs>
            <radialGradient id="bg-bh" cx="50%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#FDFBF9" />
              <stop offset="100%" stopColor="#ECE6F2" />
            </radialGradient>
            <linearGradient id="gold-bh" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#B8902D" />
              <stop offset="50%" stopColor="#EBD07E" />
              <stop offset="100%" stopColor="#94711A" />
            </linearGradient>
          </defs>
          <rect width="240" height="240" fill="url(#bg-bh)" />
          <ellipse cx="120" cy="188" rx="62" ry="11" fill="#2B0F47" opacity="0.12" />
          {/* Henna bottle */}
          <rect x="68" y="96" width="50" height="86" rx="9" fill="#3B2519" />
          <rect x="75" y="72" width="36" height="24" rx="4" fill="url(#gold-bh)" />
          <rect x="75" y="118" width="36" height="44" rx="3" fill="#FAF8FC" />
          <line x1="82" y1="134" x2="104" y2="134" stroke="#3B2519" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="85" y1="145" x2="101" y2="145" stroke="#D4AF37" strokeWidth="2" strokeLinecap="round" />
          {/* Fixer dropper bottle */}
          <rect x="130" y="110" width="42" height="72" rx="8" fill="#2A0F45" />
          <rect x="137" y="90" width="28" height="20" rx="4" fill="url(#gold-bh)" />
          <rect x="136" y="130" width="30" height="32" rx="3" fill="#FAF8FC" opacity="0.92" />
          <circle cx="151" cy="146" r="5" fill="#D4AF37" />
        </svg>
      );

    case 'fiberglass':
      return (
        <svg viewBox="0 0 240 240" className="w-full h-full" aria-hidden="true">
          <defs>
            <radialGradient id="bg-fg" cx="50%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#FDFCFA" />
              <stop offset="100%" stopColor="#ECE6F2" />
            </radialGradient>
            <linearGradient id="silk-fg" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#EDEAF2" />
              <stop offset="50%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#DDD6E8" />
            </linearGradient>
          </defs>
          <rect width="240" height="240" fill="url(#bg-fg)" />
          <ellipse cx="120" cy="186" rx="64" ry="11" fill="#2B0F47" opacity="0.11" />
          {/* Silk fiberglass spool */}
          <circle cx="110" cy="118" r="54" fill="url(#silk-fg)" stroke="#D4AF37" strokeWidth="3" />
          <circle cx="110" cy="118" r="42" fill="none" stroke="#E2D9EC" strokeWidth="6" strokeDasharray="3 2" />
          <circle cx="110" cy="118" r="22" fill="#2B0F47" />
          <circle cx="110" cy="118" r="14" fill="#FAF8FC" />
          {/* Trailing delicate silk strand */}
          <path d="M150 154 C170 164, 186 164, 200 156" stroke="#FFFFFF" strokeWidth="10" strokeLinecap="round" opacity="0.95" />
          <path d="M150 154 C170 164, 186 164, 200 156" stroke="#D4AF37" strokeWidth="1.4" strokeDasharray="4 4" fill="none" />
        </svg>
      );

    case 'pinch-clips':
      return (
        <svg viewBox="0 0 240 240" className="w-full h-full" aria-hidden="true">
          <defs>
            <radialGradient id="bg-pc" cx="50%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#FDFCFA" />
              <stop offset="100%" stopColor="#ECE6F2" />
            </radialGradient>
            <linearGradient id="gold-pc" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F0D889" />
              <stop offset="50%" stopColor="#C89D3C" />
              <stop offset="100%" stopColor="#8F6B17" />
            </linearGradient>
          </defs>
          <rect width="240" height="240" fill="url(#bg-pc)" />
          <ellipse cx="120" cy="186" rx="64" ry="10" fill="#2B0F47" opacity="0.11" />
          {/* Pair of luxury gold C-curve nail pinch clips */}
          <g transform="translate(58 76) rotate(-12)">
            <rect x="10" y="14" width="54" height="22" rx="6" fill="url(#gold-pc)" />
            <rect x="6" y="48" width="54" height="22" rx="6" fill="url(#gold-pc)" />
            <rect x="26" y="34" width="16" height="16" rx="3" fill="#2B0F47" />
            <circle cx="34" cy="42" r="3" fill="#EBD07E" />
          </g>
          <g transform="translate(122 92) rotate(14)">
            <rect x="10" y="14" width="54" height="22" rx="6" fill="url(#gold-pc)" />
            <rect x="6" y="48" width="54" height="22" rx="6" fill="url(#gold-pc)" />
            <rect x="26" y="34" width="16" height="16" rx="3" fill="#2B0F47" />
            <circle cx="34" cy="42" r="3" fill="#EBD07E" />
          </g>
        </svg>
      );
  }
}

export function ProductVisual({
  name,
  image,
  artwork,
  className = '',
  size = 'card',
}: ProductVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (image && !imgFailed) {
    return (
      <img
        src={image}
        alt={name}
        referrerPolicy="no-referrer"
        loading={size === 'card' ? 'lazy' : 'eager'}
        onError={() => setImgFailed(true)}
        className={`w-full h-full object-cover ${className}`}
      />
    );
  }

  if (artwork) {
    return (
      <div className={`w-full h-full bg-[#F3EEF7] flex items-center justify-center ${className}`}>
        <StudioArtwork kind={artwork} />
      </div>
    );
  }

  return (
    <div
      className={`w-full h-full bg-gradient-to-br from-[#F4EFF9] to-[#E6DDF0] flex flex-col items-center justify-center p-4 text-center ${className}`}
    >
      <span className="font-editorial text-lg font-semibold text-[#2B0F47] leading-tight">
        Store da Manicure
      </span>
      <span className="text-xs text-[#5C526B] mt-1 line-clamp-2">{name}</span>
    </div>
  );
}
