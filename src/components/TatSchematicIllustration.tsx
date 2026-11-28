// Tensile adhesion test (ASTM C633) specimen assembly — section view (vertical, labelled).
export default function TatSchematicIllustration({ className = "" }: { className?: string }) {
  return (
    <svg className={className} overflow="visible" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 336 690" fill="none" stroke="#1e3a8a" strokeWidth="1" role="img" aria-label="Section view of a tensile adhesion test (ASTM C633) specimen assembly">
      <defs>
        <pattern id="tat-hh" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V6" stroke="#1e3a8a" strokeOpacity="0.5"/></pattern>
        <pattern id="tat-hx" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V4M0 0H4" stroke="#1e3a8a" strokeOpacity="0.6"/></pattern>
        <pattern id="tat-dot" width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="2.5" cy="2.5" r="0.7" fill="#1e3a8a" fillOpacity="0.55" stroke="none"/></pattern>
        <marker id="tat-gold-ar" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse"><path d="M1 1L9 5L1 9Z" fill="#C9A227" stroke="none"/></marker>
      </defs>
    
      {/* blueprint line work (faint) */}
      <g opacity="0.45">
        {/* centre line */}
        <path d="M95 8V682" strokeDasharray="14 4 2 4" strokeOpacity="0.5"/>
    
        {/* top loading fixture with pin hole */}
        <path d="M68 80H122V140H68Z" fill="url(#tat-hh)"/>
        <circle cx="95" cy="106" r="10" fill="#FFFFFF"/>
        {/* top mating substrate */}
        <rect x="40" y="140" width="110" height="140" fill="url(#tat-hh)"/>
        {/* adhesive (top) */}
        <rect x="40" y="280" width="110" height="20" fill="#1e3a8a" fillOpacity="0.12"/>
        <rect x="40" y="280" width="110" height="20" fill="url(#tat-dot)" stroke="none"/>
        {/* coated disc (substrate) */}
        <rect x="40" y="330" width="110" height="44" fill="url(#tat-hx)"/>
        {/* adhesive (bottom) */}
        <rect x="40" y="374" width="110" height="20" fill="#1e3a8a" fillOpacity="0.12"/>
        <rect x="40" y="374" width="110" height="20" fill="url(#tat-dot)" stroke="none"/>
        {/* bottom mating substrate */}
        <rect x="40" y="394" width="110" height="140" fill="url(#tat-hh)"/>
        {/* bottom loading fixture with pin hole */}
        <path d="M68 534H122V594H68Z" fill="url(#tat-hh)"/>
        <circle cx="95" cy="568" r="10" fill="#FFFFFF"/>
    
        {/* diameter dimension */}
        <rect x="68" y="152" width="54" height="16" fill="#FFFFFF" stroke="none"/>
        <path d="M44 160H66M124 160H146" strokeWidth="0.8"/>
        <path d="M44 157L40 160L44 163M146 157L150 160L146 163" strokeWidth="0.8"/>
      </g>
    
      {/* gold: coating layer (thermal spray, lamellar splats) */}
      <rect x="40" y="300" width="110" height="30" fill="#C9A227" fillOpacity="0.16" stroke="none"/>
      <path d="M40 300H150" stroke="#C9A227" strokeWidth="1.2"/>
      <path d="M40 330Q46 327 52 330T64 330T76 330T88 330T100 330T112 330T124 330T136 330T150 330" stroke="#C9A227" strokeWidth="1.2"/>
      <g stroke="#C9A227" strokeWidth="1" strokeLinecap="round" strokeOpacity="0.85">
        <path d="M46 307Q53 304 62 307"/><path d="M70 306Q80 303 90 306"/><path d="M98 307Q106 304 114 307"/><path d="M122 306Q132 303 144 306"/>
        <path d="M44 315Q52 312 60 315"/><path d="M66 316Q76 313 86 316"/><path d="M94 315Q104 312 112 315"/><path d="M120 316Q129 313 140 316"/>
        <path d="M50 323Q58 320 68 323"/><path d="M76 324Q85 321 96 324"/><path d="M104 323Q114 320 124 323"/><path d="M130 324Q138 321 146 324"/>
      </g>
    
      {/* gold: tensile load arrows */}
      <path d="M95 72V14" stroke="#C9A227" strokeWidth="4.5" strokeLinecap="round" markerEnd="url(#tat-gold-ar)"/>
      <path d="M95 602V660" stroke="#C9A227" strokeWidth="4.5" strokeLinecap="round" markerEnd="url(#tat-gold-ar)"/>
    
      {/* leader lines */}
      <g stroke="#1e3a8a" strokeOpacity="0.45" strokeWidth="0.8">
        <path d="M100 40H194"/>
        <path d="M122 110H194"/>
        <path d="M150 215H194"/>
        <path d="M150 290H194"/>
        <path d="M150 315H194"/>
        <path d="M150 352H194"/>
        <path d="M150 384H194"/>
        <path d="M150 464H194"/>
        <path d="M122 564H194"/>
        <path d="M100 640H194"/>
      </g>
      <g fill="#1e3a8a" stroke="none" fillOpacity="0.7">
        <circle cx="100" cy="40" r="1.8"/>
        <circle cx="122" cy="110" r="1.8"/>
        <circle cx="150" cy="215" r="1.8"/>
        <circle cx="150" cy="290" r="1.8"/>
        <circle cx="150" cy="315" r="1.8"/>
        <circle cx="150" cy="352" r="1.8"/>
        <circle cx="150" cy="384" r="1.8"/>
        <circle cx="150" cy="464" r="1.8"/>
        <circle cx="122" cy="564" r="1.8"/>
        <circle cx="100" cy="640" r="1.8"/>
      </g>
    
      {/* dimension text */}
      <text x="95" y="164" fontFamily="inherit" fontSize="10" fontWeight="600" textAnchor="middle" fill="#1e3a8a" fillOpacity="0.75" stroke="none">Ø 25 mm</text>
    
      {/* labels (right of the assembly) */}
      <g fontFamily="inherit" fontSize="15" fontWeight="700" stroke="none" fill="#1e3a8a">
        <text x="200" y="45">Tensile load</text>
        <text x="200" y="115">Loading fixture</text>
        <text x="200" y="220">Mating substrate</text>
        <text x="200" y="295">Adhesive</text>
        <text x="200" y="320">Coating</text>
        <text x="200" y="357">Coated disc</text>
        <text x="200" y="389">Adhesive</text>
        <text x="200" y="469">Mating substrate</text>
        <text x="200" y="569">Loading fixture</text>
        <text x="200" y="645">Tensile load</text>
      </g>
    </svg>
  );
}
