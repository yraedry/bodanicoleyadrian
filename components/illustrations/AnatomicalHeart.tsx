export default function AnatomicalHeart({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 280 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Rayos de luz de fondo */}
      <g opacity="0.12">
        {Array.from({ length: 24 }).map((_, i) => {
          const angle = (i * 360) / 24;
          const rad = (angle * Math.PI) / 180;
          const x1 = 140 + Math.cos(rad) * 30;
          const y1 = 160 + Math.sin(rad) * 30;
          const x2 = 140 + Math.cos(rad) * 130;
          const y2 = 160 + Math.sin(rad) * 130;
          return (
            <line
              key={i}
              x1={x1} y1={y1}
              x2={x2} y2={y2}
              stroke="white"
              strokeWidth={i % 3 === 0 ? "1" : "0.5"}
            />
          );
        })}
      </g>

      {/* Órbita / anillo planetario — elipse inclinada */}
      <ellipse
        cx="140" cy="188"
        rx="110" ry="28"
        stroke="white"
        strokeWidth="1.2"
        fill="none"
        opacity="0.55"
        transform="rotate(-8 140 188)"
      />
      {/* Sombra de la parte trasera del anillo (se superpone al corazón) */}
      <ellipse
        cx="140" cy="188"
        rx="110" ry="28"
        stroke="white"
        strokeWidth="0.5"
        fill="none"
        strokeDasharray="4 3"
        opacity="0.2"
        transform="rotate(-8 140 188)"
      />

      {/* ——— Corazón anatómico ——— */}
      {/* Cuerpo principal */}
      <path
        d="M140 240
           C100 220 62 195 55 165
           C48 138 58 115 75 105
           C90 96 108 98 118 108
           C124 114 130 122 134 132
           C136 128 138 124 140 120
           C142 124 144 128 146 132
           C150 122 156 114 162 108
           C172 98 190 96 205 105
           C222 115 232 138 225 165
           C218 195 180 220 140 240Z"
        stroke="white"
        strokeWidth="1.5"
        fill="none"
        opacity="0.9"
      />
      {/* Aorta ascendente */}
      <path
        d="M130 108 C128 94 120 82 118 68 C116 56 122 46 132 44 C142 42 150 50 148 62 C146 74 140 82 140 95"
        stroke="white"
        strokeWidth="1.3"
        fill="none"
        opacity="0.85"
      />
      {/* Arteria pulmonar */}
      <path
        d="M150 108 C155 95 162 84 165 72 C168 60 165 50 158 46 C164 52 166 62 162 72 C158 82 152 92 150 105"
        stroke="white"
        strokeWidth="1.1"
        fill="none"
        opacity="0.7"
      />
      {/* Vena cava superior */}
      <path
        d="M118 105 C112 90 108 76 104 62"
        stroke="white"
        strokeWidth="1"
        fill="none"
        opacity="0.6"
      />
      {/* Detalles internos — ventrículos */}
      <path
        d="M120 145 C118 158 122 172 128 182 C132 190 138 196 140 200"
        stroke="white"
        strokeWidth="0.8"
        fill="none"
        opacity="0.5"
      />
      <path
        d="M160 145 C162 158 158 172 152 182 C148 190 142 196 140 200"
        stroke="white"
        strokeWidth="0.8"
        fill="none"
        opacity="0.5"
      />
      {/* Surco coronario */}
      <path
        d="M95 150 C110 140 130 136 140 136 C150 136 170 140 185 150"
        stroke="white"
        strokeWidth="0.7"
        fill="none"
        opacity="0.45"
      />
      {/* Arteria coronaria izquierda */}
      <path
        d="M130 140 C118 148 105 158 96 168 C88 178 84 190 86 202"
        stroke="white"
        strokeWidth="0.8"
        fill="none"
        opacity="0.55"
      />
      {/* Arteria coronaria derecha */}
      <path
        d="M150 140 C162 148 175 158 184 168 C192 178 196 190 194 202"
        stroke="white"
        strokeWidth="0.8"
        fill="none"
        opacity="0.55"
      />

      {/* ——— Flecha que atraviesa el corazón ——— */}
      {/* Punta superior (entrando por arriba-derecha) */}
      <polygon
        points="168,52 161,68 175,68"
        fill="white"
        opacity="0.9"
      />
      {/* Eje de la flecha */}
      <line
        x1="168" y1="68"
        x2="112" y2="268"
        stroke="white"
        strokeWidth="1.4"
        opacity="0.85"
      />
      {/* Plumas (parte inferior) */}
      <path
        d="M112 268 L106 255 M112 268 L118 255"
        stroke="white"
        strokeWidth="1.2"
        opacity="0.8"
        strokeLinecap="round"
      />
      <path
        d="M113 252 L107 240 M113 252 L119 240"
        stroke="white"
        strokeWidth="1"
        opacity="0.6"
        strokeLinecap="round"
      />

      {/* Estrellas decorativas */}
      {[
        [30, 90], [250, 80], [20, 220], [258, 230], [55, 55], [220, 270],
      ].map(([cx, cy], i) => (
        <g key={i} transform={`translate(${cx},${cy})`} opacity="0.55">
          <line x1="0" y1="-5" x2="0" y2="5" stroke="white" strokeWidth="0.8"/>
          <line x1="-5" y1="0" x2="5" y2="0" stroke="white" strokeWidth="0.8"/>
          <line x1="-3" y1="-3" x2="3" y2="3" stroke="white" strokeWidth="0.5"/>
          <line x1="3" y1="-3" x2="-3" y2="3" stroke="white" strokeWidth="0.5"/>
        </g>
      ))}

      {/* Puntos de luz */}
      {[
        [45, 150], [235, 140], [40, 270], [240, 260], [160, 30], [100, 280],
      ].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="1.2" fill="white" opacity="0.4"/>
      ))}
    </svg>
  );
}
