import React from 'react';
import { QuestionVisual, RacerId, RacerProfile } from '../game/types';

/* ============================================================================
   1. PILOT AVATARS (Custom expressive portraits for all 6 pilots)
   ============================================================================ */

export const RacerAvatar: React.FC<{ racerId: RacerId; className?: string }> = ({
  racerId,
  className = 'w-12 h-12',
}) => {
  switch (racerId) {
    case 'vanellope':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <circle cx="40" cy="40" r="38" fill="#CCFBF1" stroke="#0D9488" strokeWidth="3" />
          {/* Ponytail */}
          <path d="M24 22 C16 10 30 6 38 14" fill="#18181B" />
          <circle cx="29" cy="17" r="4" fill="#F43F5E" />
          {/* Hair back */}
          <ellipse cx="40" cy="36" rx="22" ry="20" fill="#18181B" />
          {/* Hoodie */}
          <path d="M18 68 C20 53 60 53 62 68 Z" fill="#14B8A6" />
          <path d="M32 56 L32 67 M48 56 L48 67" stroke="#EC4899" strokeWidth="3" strokeLinecap="round" />
          {/* Face */}
          <circle cx="40" cy="40" r="16" fill="#FDE4CF" />
          {/* Bangs */}
          <path d="M23 36 C25 22 55 22 57 36 C50 29 31 29 23 36 Z" fill="#18181B" />
          {/* Candy clips */}
          <circle cx="31" cy="27" r="2.6" fill="#F43F5E" />
          <circle cx="48" cy="26" r="2.6" fill="#FACC15" />
          {/* Eyes & Smile */}
          <circle cx="34" cy="40" r="2.6" fill="#18181B" />
          <circle cx="46" cy="40" r="2.6" fill="#18181B" />
          <circle cx="35" cy="39" r="0.9" fill="#FFF" />
          <circle cx="47" cy="39" r="0.9" fill="#FFF" />
          <circle cx="29.5" cy="44" r="2.5" fill="#FB7185" opacity="0.45" />
          <circle cx="50.5" cy="44" r="2.5" fill="#FB7185" opacity="0.45" />
          <path d="M34 46 Q40 52 46 46" fill="none" stroke="#9F1239" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );

    case 'ralph':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <circle cx="40" cy="40" r="38" fill="#FFEDD5" stroke="#EA580C" strokeWidth="3" />
          {/* Shoulders / Overalls */}
          <path d="M12 72 C14 54 66 54 68 72 Z" fill="#F97316" />
          <rect x="26" y="57" width="8" height="15" fill="#7C2D12" />
          <rect x="46" y="57" width="8" height="15" fill="#7C2D12" />
          {/* Spiky hair */}
          <path d="M20 34 L18 22 L28 24 L34 14 L42 22 L52 15 L54 25 L62 24 L59 36 Z" fill="#7C2D12" />
          {/* Broad Face */}
          <rect x="23" y="26" width="34" height="31" rx="12" fill="#FDBA8C" />
          {/* Eyebrows */}
          <path d="M28 35 L37 37 M52 35 L43 37" stroke="#5C200C" strokeWidth="3" strokeLinecap="round" />
          {/* Eyes */}
          <circle cx="33" cy="41" r="2.5" fill="#1C1917" />
          <circle cx="47" cy="41" r="2.5" fill="#1C1917" />
          {/* Big Nose */}
          <ellipse cx="40" cy="45" rx="5.5" ry="4" fill="#F97316" opacity="0.65" />
          {/* Grin */}
          <path d="M32 51 Q40 56 48 51" fill="none" stroke="#7C2D12" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      );

    case 'felix':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <circle cx="40" cy="40" r="38" fill="#DBEAFE" stroke="#2563EB" strokeWidth="3" />
          {/* Shirt */}
          <path d="M16 70 C18 54 62 54 64 70 Z" fill="#2563EB" />
          <path d="M32 56 L40 65 L48 56" fill="#60A5FA" />
          {/* Face */}
          <circle cx="40" cy="41" r="16" fill="#FDE4CF" />
          {/* Cap */}
          <path d="M22 33 C23 18 57 18 58 33 Z" fill="#1D4ED8" />
          <path d="M20 33 L62 33 C62 37 56 38 40 37 C24 38 20 37 20 33 Z" fill="#1E40AF" />
          <circle cx="40" cy="25" r="5" fill="#FACC15" />
          <text x="40" y="28" textAnchor="middle" fontSize="8" fontWeight="900" fill="#1E3A8A">F</text>
          {/* Eyes & Smile */}
          <circle cx="34" cy="42" r="2.4" fill="#1E293B" />
          <circle cx="46" cy="42" r="2.4" fill="#1E293B" />
          <path d="M33 48 Q40 54 47 48" fill="none" stroke="#1E3A8A" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );

    case 'calhoun':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <circle cx="40" cy="40" r="38" fill="#E2E8F0" stroke="#475569" strokeWidth="3" />
          {/* Armor */}
          <path d="M14 70 C18 52 62 52 66 70 Z" fill="#334155" />
          <path d="M28 57 L40 66 L52 57" fill="#38BDF8" />
          {/* Hair */}
          <path d="M21 39 C20 18 58 18 59 39 C54 32 26 32 21 39 Z" fill="#FDE047" />
          {/* Face */}
          <circle cx="40" cy="41" r="15.5" fill="#FDE4CF" />
          {/* Hair swoosh */}
          <path d="M23 36 C28 24 52 24 57 35 C46 28 32 28 23 36 Z" fill="#FACC15" />
          {/* Visor */}
          <rect x="27" y="36" width="26" height="8" rx="4" fill="#0EA5E9" opacity="0.88" stroke="#0369A1" strokeWidth="1.5" />
          <line x1="31" y1="39" x2="40" y2="39" stroke="#E0F2FE" strokeWidth="2" strokeLinecap="round" />
          {/* Determined Smile */}
          <path d="M35 49 L45 48" stroke="#475569" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );

    case 'taffyta':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <circle cx="40" cy="40" r="38" fill="#FCE7F3" stroke="#EC4899" strokeWidth="3" />
          {/* Suit */}
          <path d="M16 70 C18 54 62 54 64 70 Z" fill="#EC4899" />
          <path d="M34 56 L40 64 L46 56" fill="#FFF" />
          {/* Helmet / Hair */}
          <circle cx="40" cy="39" r="19" fill="#F472B6" />
          <circle cx="40" cy="42" r="15" fill="#FDE4CF" />
          {/* Racing Helmet Cap */}
          <path d="M21 38 C21 20 59 20 59 38 Z" fill="#EC4899" />
          <circle cx="40" cy="27" r="5" fill="#FFFFFF" />
          <circle cx="40" cy="27" r="2.6" fill="#DB2777" />
          {/* Eyes & Confident Smile */}
          <circle cx="34" cy="43" r="2.4" fill="#1F2937" />
          <circle cx="46" cy="43" r="2.4" fill="#1F2937" />
          <path d="M34 49 Q40 53 46 48" fill="none" stroke="#9D174D" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );

    case 'reidoce':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <circle cx="40" cy="40" r="38" fill="#F3E8FF" stroke="#7E22CE" strokeWidth="3" />
          {/* Royal Jacket */}
          <path d="M14 70 C18 54 62 54 66 70 Z" fill="#9333EA" />
          <path d="M35 58 L40 63 L45 58 L40 54 Z" fill="#FACC15" />
          {/* Face */}
          <circle cx="40" cy="42" r="16" fill="#FEF3C7" />
          {/* Crown */}
          <path d="M27 29 L30 16 L37 24 L40 14 L43 24 L50 16 L53 29 Z" fill="#FACC15" stroke="#B45309" strokeWidth="1.5" />
          <circle cx="40" cy="24" r="2" fill="#EF4444" />
          {/* Eyes & Rosy Cheeks */}
          <circle cx="34" cy="41" r="2.5" fill="#1E1B4B" />
          <circle cx="46" cy="41" r="2.5" fill="#1E1B4B" />
          <ellipse cx="40" cy="45" rx="4" ry="3" fill="#F472B6" />
          <path d="M33 50 Q40 55 47 50" fill="none" stroke="#6B21A8" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
  }
};

/* ============================================================================
   2. SIDE-VIEW RACING KART SPRITE (With driver, spinning wheels & turbo flame)
   ============================================================================ */

export const RacerKartSprite: React.FC<{
  racer: RacerProfile;
  boosting?: boolean;
  skidding?: boolean;
  moving?: boolean;
  className?: string;
}> = ({ racer, boosting = false, skidding = false, moving = false, className = 'w-28 h-14' }) => {
  return (
    <svg
      viewBox="0 0 140 70"
      className={`${className} overflow-visible ${boosting ? 'animate-kart-boost' : ''} ${skidding ? 'animate-kart-skid' : ''}`}
      aria-label={`Kart ${racer.kartName} pilotado por ${racer.name}`}
    >
      {/* Ground shadow */}
      <ellipse cx="76" cy="63" rx="44" ry="5" fill="#0F172A" opacity="0.28" />

      {/* Turbo Flame (when boosting) */}
      {boosting && (
        <g className="animate-turbo-flame">
          <path d="M26 42 L-6 36 L6 44 L-10 50 L26 51 Z" fill="#F97316" />
          <path d="M26 44 L2 42 L10 46 L0 49 L26 49 Z" fill="#FDE047" />
          <line x1="-18" y1="31" x2="12" y2="31" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" opacity="0.85" />
          <line x1="-24" y1="53" x2="6" y2="53" stroke="#FDE047" strokeWidth="2.5" strokeLinecap="round" opacity="0.85" />
        </g>
      )}

      {/* Skid Puff (when wrong answer) */}
      {skidding && (
        <g opacity="0.85">
          <circle cx="24" cy="56" r="6" fill="#E2E8F0" />
          <circle cx="14" cy="52" r="5" fill="#CBD5E1" />
          <circle cx="19" cy="47" r="4" fill="#F1F5F9" />
        </g>
      )}

      {/* Exhaust pipes */}
      <rect x="24" y="40" width="12" height="5" rx="2" fill="#475569" stroke="#1E293B" strokeWidth="1.5" />
      <rect x="22" y="46" width="14" height="5" rx="2" fill="#64748B" stroke="#1E293B" strokeWidth="1.5" />

      {/* Rear Wing / Spoiler */}
      <path d="M33 40 L27 24 L42 24 L40 40 Z" fill={racer.secondaryColor} stroke="#1E293B" strokeWidth="2" strokeLinejoin="round" />
      <rect x="23" y="21" width="21" height="5" rx="2.5" fill={racer.accentColor} stroke="#1E293B" strokeWidth="1.8" />

      {/* Driver seated in cockpit */}
      <g>
        {/* Seat back */}
        <path d="M52 44 L55 28 L63 29 L62 44 Z" fill="#1E293B" />
        {/* Driver torso */}
        <path d="M57 44 L61 31 L77 35 L76 46 Z" fill={racer.secondaryColor} stroke="#1E293B" strokeWidth="1.8" />
        {/* Steering wheel & arms */}
        <line x1="72" y1="37" x2="86" y2="38" stroke={racer.primaryColor} strokeWidth="4" strokeLinecap="round" />
        <line x1="87" y1="33" x2="85" y2="44" stroke="#1E293B" strokeWidth="2.8" strokeLinecap="round" />

        {/* Driver Head */}
        <circle cx="69" cy="23" r="10.5" fill="#FDE4CF" stroke="#1E293B" strokeWidth="1.8" />
        {/* Helmet / Character headgear */}
        <path d="M58 22 C58 11 80 11 80 22 C74 18 65 18 58 22 Z" fill={racer.helmetColor} stroke="#1E293B" strokeWidth="1.6" />
        {/* Pilot details */}
        {racer.id === 'reidoce' && (
          <path d="M62 14 L64 7 L69 11 L74 7 L76 14 Z" fill="#FACC15" stroke="#B45309" strokeWidth="1.2" />
        )}
        {racer.id === 'calhoun' ? (
          <rect x="70" y="19" width="10" height="5" rx="2" fill="#38BDF8" stroke="#0369A1" strokeWidth="1.2" />
        ) : (
          <circle cx="74" cy="23" r="1.7" fill="#0F172A" />
        )}
        <path d="M72 27.5 Q75 29.5 78 27" fill="none" stroke="#7C2D12" strokeWidth="1.5" strokeLinecap="round" />
      </g>

      {/* Main Chassis Body */}
      <path
        d="M34 52 L34 39 C44 37 54 39 62 43 L92 41 C106 40 120 43 128 49 C130 51 129 55 124 55 L34 55 Z"
        fill={racer.primaryColor}
        stroke="#1E293B"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Racing stripe */}
      <path d="M36 47 L123 47 L125 51 L36 51 Z" fill={racer.accentColor} opacity="0.92" />

      {/* Front Nose Accent */}
      <path d="M114 44 C121 45 127 48 128 52 L117 52 Z" fill={racer.secondaryColor} />

      {/* Number Circle */}
      <circle cx="94" cy="48" r="7.5" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.6" />
      <text
        x="94"
        y="51"
        textAnchor="middle"
        fontSize="8.5"
        fontWeight="900"
        fill="#0F172A"
        fontFamily="Nunito, sans-serif"
      >
        {racer.number}
      </text>

      {/* Rear Wheel */}
      <g transform="translate(49, 55)">
        <circle cx="0" cy="0" r="11" fill="#1E293B" stroke="#0F172A" strokeWidth="2" />
        <g className={moving ? 'animate-wheel-spin' : ''}>
          <circle cx="0" cy="0" r="5.5" fill="#E2E8F0" />
          <line x1="-5" y1="0" x2="5" y2="0" stroke="#475569" strokeWidth="2" />
          <line x1="0" y1="-5" x2="0" y2="5" stroke="#475569" strokeWidth="2" />
        </g>
        <circle cx="0" cy="0" r="2" fill={racer.accentColor} />
      </g>

      {/* Front Wheel */}
      <g transform="translate(111, 56)">
        <circle cx="0" cy="0" r="10" fill="#1E293B" stroke="#0F172A" strokeWidth="2" />
        <g className={moving ? 'animate-wheel-spin' : ''}>
          <circle cx="0" cy="0" r="5" fill="#E2E8F0" />
          <line x1="-4.5" y1="0" x2="4.5" y2="0" stroke="#475569" strokeWidth="2" />
          <line x1="0" y1="-4.5" x2="0" y2="4.5" stroke="#475569" strokeWidth="2" />
        </g>
        <circle cx="0" cy="0" r="1.8" fill={racer.accentColor} />
      </g>
    </svg>
  );
};

/* ============================================================================
   3. TROPHY / PODIUM EMBLEM
   ============================================================================ */

export const TrophyEmblem: React.FC<{
  placement: 1 | 2 | 3 | 4;
  className?: string;
}> = ({ placement, className = 'w-20 h-20' }) => {
  const palette = {
    1: { main: '#FACC15', dark: '#CA8A04', light: '#FEF08A', text: '1º' },
    2: { main: '#CBD5E1', dark: '#64748B', light: '#F8FAFC', text: '2º' },
    3: { main: '#F59E0B', dark: '#9A3412', light: '#FDE68A', text: '3º' },
    4: { main: '#38BDF8', dark: '#0369A1', light: '#E0F2FE', text: '4º' },
  }[placement];

  return (
    <svg viewBox="0 0 96 96" className={className} aria-label={`${placement}º lugar`}>
      {/* Cup Handles */}
      <path
        d="M24 22 C10 22 10 44 26 44"
        fill="none"
        stroke={palette.dark}
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M72 22 C86 22 86 44 70 44"
        fill="none"
        stroke={palette.dark}
        strokeWidth="5"
        strokeLinecap="round"
      />
      {/* Cup Body */}
      <path
        d="M24 16 L72 16 L68 44 C66 57 57 64 48 64 C39 64 30 57 28 44 Z"
        fill={palette.main}
        stroke={palette.dark}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {/* Highlight */}
      <path d="M32 22 L38 22 L36 44 C35 49 32 50 31 44 Z" fill={palette.light} opacity="0.7" />
      {/* Stem & Base */}
      <rect x="43" y="63" width="10" height="12" fill={palette.dark} />
      <rect x="28" y="74" width="40" height="9" rx="3" fill="#1E293B" stroke={palette.dark} strokeWidth="2" />
      {/* Rank label */}
      <text
        x="48"
        y="46"
        textAnchor="middle"
        fontSize="20"
        fontWeight="900"
        fill="#1E1B4B"
        fontFamily="Fredoka, sans-serif"
      >
        {palette.text}
      </text>
    </svg>
  );
};

/* ============================================================================
   4. MATH VISUAL DIAGRAMS (Shape, Clock, Fraction, Bars, Angle)
   ============================================================================ */

export const MathVisual: React.FC<{ visual: QuestionVisual }> = ({ visual }) => {
  if (visual.kind === 'shape') {
    const labels = visual.labels ?? [];
    return (
      <figure className="flex flex-col items-center justify-center bg-[#FFF8F0] border-2 border-[#E2D5F3] rounded-2xl px-4 py-2.5 shrink-0">
        <svg viewBox="0 0 180 120" className="w-36 h-24 sm:w-44 sm:h-28" role="img" aria-label={visual.caption ?? 'Figura geométrica'}>
          {visual.shape === 'circle' && (
            <>
              <circle cx="90" cy="60" r="40" fill="#DDD6FE" stroke="#6D28D9" strokeWidth="3.5" />
              {labels[0] && (
                <>
                  <line x1="90" y1="60" x2="130" y2="60" stroke="#7C3AED" strokeWidth="2.5" strokeDasharray="4 3" />
                  <circle cx="90" cy="60" r="3" fill="#4C1D95" />
                  <text x="110" y="53" textAnchor="middle" fontSize="13" fontWeight="800" fill="#4C1D95">
                    {labels[0]}
                  </text>
                </>
              )}
            </>
          )}

          {visual.shape === 'square' && (
            <>
              <rect x="52" y="22" width="76" height="76" rx="2" fill="#BAE6FD" stroke="#0284C7" strokeWidth="3.5" />
              {labels[0] && (
                <text x="90" y="114" textAnchor="middle" fontSize="13" fontWeight="800" fill="#0369A1">
                  {labels[0]}
                </text>
              )}
              {labels[1] && (
                <text x="148" y="65" textAnchor="middle" fontSize="13" fontWeight="800" fill="#0369A1">
                  {labels[1]}
                </text>
              )}
            </>
          )}

          {visual.shape === 'rectangle' && (
            <>
              <rect x="28" y="28" width="124" height="62" rx="2" fill="#A7F3D0" stroke="#059669" strokeWidth="3.5" />
              {labels[0] && (
                <text x="90" y="108" textAnchor="middle" fontSize="13" fontWeight="800" fill="#065F46">
                  {labels[0]}
                </text>
              )}
              {labels[1] && (
                <text x="166" y="64" textAnchor="middle" fontSize="13" fontWeight="800" fill="#065F46">
                  {labels[1]}
                </text>
              )}
            </>
          )}

          {visual.shape === 'triangle' && (
            <>
              <polygon points="90,18 32,96 148,96" fill="#FDE68A" stroke="#D97706" strokeWidth="3.5" strokeLinejoin="round" />
              {labels[0] && (
                <text x="90" y="113" textAnchor="middle" fontSize="13" fontWeight="800" fill="#92400E">
                  {labels[0]}
                </text>
              )}
              {labels[1] && (
                <>
                  <line x1="90" y1="18" x2="90" y2="96" stroke="#B45309" strokeWidth="2" strokeDasharray="4 3" />
                  <text x="108" y="66" textAnchor="start" fontSize="12" fontWeight="800" fill="#92400E">
                    {labels[1]}
                  </text>
                </>
              )}
            </>
          )}

          {visual.shape === 'rightTriangle' && (
            <>
              <polygon points="44,22 44,96 140,96" fill="#FBCFE8" stroke="#DB2777" strokeWidth="3.5" strokeLinejoin="round" />
              <rect x="44" y="83" width="13" height="13" fill="none" stroke="#9D174D" strokeWidth="2.2" />
              {labels[0] && (
                <text x="24" y="64" textAnchor="middle" fontSize="13" fontWeight="800" fill="#9D174D">
                  {labels[0]}
                </text>
              )}
              {labels[1] && (
                <text x="92" y="114" textAnchor="middle" fontSize="13" fontWeight="800" fill="#9D174D">
                  {labels[1]}
                </text>
              )}
              {labels[2] && (
                <text x="106" y="54" textAnchor="start" fontSize="13" fontWeight="800" fill="#9D174D">
                  {labels[2]}
                </text>
              )}
            </>
          )}

          {visual.shape === 'trapezoid' && (
            <>
              <polygon points="56,26 124,26 148,92 32,92" fill="#FED7AA" stroke="#EA580C" strokeWidth="3.5" strokeLinejoin="round" />
              {labels[0] && (
                <text x="90" y="20" textAnchor="middle" fontSize="12" fontWeight="800" fill="#9A3412">
                  {labels[0]}
                </text>
              )}
              {labels[1] && (
                <text x="90" y="110" textAnchor="middle" fontSize="12" fontWeight="800" fill="#9A3412">
                  {labels[1]}
                </text>
              )}
            </>
          )}

          {visual.shape === 'hexagon' && (
            <>
              <polygon
                points="90,16 132,38 132,82 90,104 48,82 48,38"
                fill="#C7D2FE"
                stroke="#4F46E5"
                strokeWidth="3.5"
                strokeLinejoin="round"
              />
              {labels[0] && (
                <text x="90" y="64" textAnchor="middle" fontSize="13" fontWeight="800" fill="#312E81">
                  {labels[0]}
                </text>
              )}
            </>
          )}

          {visual.shape === 'cube' && (
            <>
              <polygon points="90,16 136,36 90,56 44,36" fill="#93C5FD" stroke="#1D4ED8" strokeWidth="2.8" strokeLinejoin="round" />
              <polygon points="44,36 90,56 90,104 44,84" fill="#60A5FA" stroke="#1D4ED8" strokeWidth="2.8" strokeLinejoin="round" />
              <polygon points="136,36 90,56 90,104 136,84" fill="#3B82F6" stroke="#1D4ED8" strokeWidth="2.8" strokeLinejoin="round" />
              {labels[0] && (
                <text x="150" y="76" textAnchor="start" fontSize="12" fontWeight="800" fill="#1E3A8A">
                  {labels[0]}
                </text>
              )}
            </>
          )}
        </svg>
        {visual.caption && (
          <figcaption className="text-xs font-bold text-[#4C1D95] mt-0.5 text-center">
            {visual.caption}
          </figcaption>
        )}
      </figure>
    );
  }

  if (visual.kind === 'clock') {
    const hourAngle = ((visual.hours % 12) + visual.minutes / 60) * 30 - 90;
    const minAngle = visual.minutes * 6 - 90;
    const hrX = 60 + 24 * Math.cos((hourAngle * Math.PI) / 180);
    const hrY = 60 + 24 * Math.sin((hourAngle * Math.PI) / 180);
    const minX = 60 + 36 * Math.cos((minAngle * Math.PI) / 180);
    const minY = 60 + 36 * Math.sin((minAngle * Math.PI) / 180);

    return (
      <figure className="flex flex-col items-center justify-center bg-[#FFF8F0] border-2 border-[#E2D5F3] rounded-2xl px-4 py-2.5 shrink-0">
        <svg viewBox="0 0 120 120" className="w-24 h-24 sm:w-28 sm:h-28" role="img" aria-label="Relógio analógico">
          <circle cx="60" cy="60" r="52" fill="#FFFFFF" stroke="#4C1D95" strokeWidth="4.5" />
          {[...Array(12)].map((_, i) => {
            const a = ((i * 30 - 90) * Math.PI) / 180;
            const x1 = 60 + 42 * Math.cos(a);
            const y1 = 60 + 42 * Math.sin(a);
            const x2 = 60 + 47 * Math.cos(a);
            const y2 = 60 + 47 * Math.sin(a);
            return (
              <line
                key={i}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={i % 3 === 0 ? '#4C1D95' : '#94A3B8'}
                strokeWidth={i % 3 === 0 ? 3 : 1.8}
                strokeLinecap="round"
              />
            );
          })}
          <text x="60" y="26" textAnchor="middle" fontSize="11" fontWeight="900" fill="#1E1B4B">12</text>
          <text x="95" y="64" textAnchor="middle" fontSize="11" fontWeight="900" fill="#1E1B4B">3</text>
          <text x="60" y="101" textAnchor="middle" fontSize="11" fontWeight="900" fill="#1E1B4B">6</text>
          <text x="25" y="64" textAnchor="middle" fontSize="11" fontWeight="900" fill="#1E1B4B">9</text>
          {/* Minute hand */}
          <line x1="60" y1="60" x2={minX} y2={minY} stroke="#0284C7" strokeWidth="3.2" strokeLinecap="round" />
          {/* Hour hand */}
          <line x1="60" y1="60" x2={hrX} y2={hrY} stroke="#DB2777" strokeWidth="4.6" strokeLinecap="round" />
          <circle cx="60" cy="60" r="4" fill="#1E1B4B" />
        </svg>
        {visual.caption && (
          <figcaption className="text-xs font-bold text-[#4C1D95] mt-0.5 text-center">
            {visual.caption}
          </figcaption>
        )}
      </figure>
    );
  }

  if (visual.kind === 'fraction') {
    const den = Math.max(2, Math.min(visual.denominator, 12));
    const num = Math.max(0, Math.min(visual.numerator, den));
    const r = 44;
    const cx = 60;
    const cy = 60;

    return (
      <figure className="flex flex-col items-center justify-center bg-[#FFF8F0] border-2 border-[#E2D5F3] rounded-2xl px-4 py-2.5 shrink-0">
        <svg viewBox="0 0 120 120" className="w-24 h-24 sm:w-28 sm:h-28" role="img" aria-label={`Fração ${num} de ${den}`}>
          {[...Array(den)].map((_, i) => {
            const startAngle = (i * 360) / den - 90;
            const endAngle = ((i + 1) * 360) / den - 90;
            const x1 = cx + r * Math.cos((startAngle * Math.PI) / 180);
            const y1 = cy + r * Math.sin((startAngle * Math.PI) / 180);
            const x2 = cx + r * Math.cos((endAngle * Math.PI) / 180);
            const y2 = cy + r * Math.sin((endAngle * Math.PI) / 180);
            const largeArc = 360 / den > 180 ? 1 : 0;
            const d = `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} Z`;
            return (
              <path
                key={i}
                d={d}
                fill={i < num ? '#F43F5E' : '#F1F5F9'}
                stroke="#312E81"
                strokeWidth="2.2"
              />
            );
          })}
          <circle cx={cx} cy={cy} r={r} fill="none" stroke="#312E81" strokeWidth="3" />
        </svg>
        {visual.caption && (
          <figcaption className="text-xs font-bold text-[#4C1D95] mt-0.5 text-center">
            {visual.caption}
          </figcaption>
        )}
      </figure>
    );
  }

  if (visual.kind === 'bars') {
    const maxVal = Math.max(1, ...visual.bars.map((b) => b.value));
    const defaultColors = ['#EC4899', '#0EA5E9', '#10B981', '#F59E0B', '#8B5CF6'];
    const count = visual.bars.length;
    const chartW = 210;
    const slotW = chartW / Math.max(count, 1);

    return (
      <figure className="flex flex-col items-center justify-center bg-[#FFF8F0] border-2 border-[#E2D5F3] rounded-2xl px-3.5 py-2 shrink-0">
        <span className="text-xs font-extrabold text-[#3B0764] mb-1 text-center">{visual.title}</span>
        <svg viewBox="0 0 220 112" className="w-48 h-24 sm:w-56 sm:h-28" role="img" aria-label={visual.title}>
          <line x1="10" y1="88" x2="210" y2="88" stroke="#64748B" strokeWidth="2" />
          {visual.bars.map((bar, idx) => {
            const barH = Math.max(8, (bar.value / maxVal) * 62);
            const barW = Math.min(34, slotW - 14);
            const x = 10 + idx * slotW + (slotW - barW) / 2;
            const y = 88 - barH;
            return (
              <g key={`${bar.label}-${idx}`}>
                <rect
                  x={x}
                  y={y}
                  width={barW}
                  height={barH}
                  rx="4"
                  fill={bar.color ?? defaultColors[idx % defaultColors.length]}
                  stroke="#1E293B"
                  strokeWidth="1.5"
                />
                <text
                  x={x + barW / 2}
                  y={y - 5}
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="900"
                  fill="#1E1B4B"
                >
                  {bar.value}
                </text>
                <text
                  x={x + barW / 2}
                  y="103"
                  textAnchor="middle"
                  fontSize="10.5"
                  fontWeight="800"
                  fill="#334155"
                >
                  {bar.label}
                </text>
              </g>
            );
          })}
        </svg>
      </figure>
    );
  }

  // visual.kind === 'angle'
  const rad = (visual.degrees * Math.PI) / 180;
  const vx = 52;
  const vy = 92;
  const len = 76;
  const endX = vx + len * Math.cos(-rad);
  const endY = vy + len * Math.sin(-rad);
  const arcR = 26;
  const arcEndX = vx + arcR * Math.cos(-rad);
  const arcEndY = vy + arcR * Math.sin(-rad);
  const largeArc = visual.degrees > 180 ? 1 : 0;

  return (
    <figure className="flex flex-col items-center justify-center bg-[#FFF8F0] border-2 border-[#E2D5F3] rounded-2xl px-4 py-2.5 shrink-0">
      <svg viewBox="0 0 160 112" className="w-36 h-24 sm:w-44 sm:h-28" role="img" aria-label={`Ângulo de ${visual.degrees} graus`}>
        {visual.degrees === 90 ? (
          <rect x={vx} y={vy - 18} width="18" height="18" fill="#FDE68A" stroke="#D97706" strokeWidth="2.2" />
        ) : (
          <path
            d={`M ${vx} ${vy} L ${vx + arcR} ${vy} A ${arcR} ${arcR} 0 ${largeArc} 0 ${arcEndX} ${arcEndY} Z`}
            fill="#FDE68A"
            stroke="#D97706"
            strokeWidth="2"
          />
        )}
        <line x1={vx} y1={vy} x2={vx + len} y2={vy} stroke="#1E1B4B" strokeWidth="3.5" strokeLinecap="round" />
        <line x1={vx} y1={vy} x2={endX} y2={endY} stroke="#1E1B4B" strokeWidth="3.5" strokeLinecap="round" />
        <circle cx={vx} cy={vy} r="4" fill="#DB2777" />
        {visual.showDegrees && (
          <text x={vx + 36} y={vy - 14} fontSize="13" fontWeight="900" fill="#92400E">
            {visual.degrees}°
          </text>
        )}
      </svg>
      {visual.caption && (
        <figcaption className="text-xs font-bold text-[#4C1D95] mt-0.5 text-center">
          {visual.caption}
        </figcaption>
      )}
    </figure>
  );
};
