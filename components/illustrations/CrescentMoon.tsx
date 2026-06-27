export default function CrescentMoon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 320 280"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Rayos de luz detrás de la luna */}
      <g opacity="0.1">
        {Array.from({ length: 20 }).map((_, i) => {
          const angle = (i * 360) / 20;
          const rad = (angle * Math.PI) / 180;
          const x1 = 160 + Math.cos(rad) * 45;
          const y1 = 118 + Math.sin(rad) * 45;
          const x2 = 160 + Math.cos(rad) * 140;
          const y2 = 118 + Math.sin(rad) * 140;
          return (
            <line
              key={i}
              x1={x1} y1={y1}
              x2={x2} y2={y2}
              stroke="white"
              strokeWidth={i % 4 === 0 ? "1.5" : "0.6"}
            />
          );
        })}
      </g>

      {/* Luna creciente */}
      <path
        d="M160 60
           C190 60 215 82 215 118
           C215 154 190 176 160 176
           C145 176 132 170 124 160
           C138 158 150 148 156 134
           C162 120 162 104 156 90
           C152 78 144 70 134 66
           C142 62 151 60 160 60Z"
        stroke="white"
        strokeWidth="1.8"
        fill="none"
        opacity="0.95"
      />
      {/* Detalle de sombreado interior */}
      <path
        d="M134 66 C144 70 152 78 156 90 C162 104 162 120 156 134 C150 148 138 158 124 160"
        stroke="white"
        strokeWidth="0.6"
        fill="none"
        opacity="0.25"
        strokeDasharray="2 3"
      />

      {/* Nube izquierda */}
      <path
        d="M28 175
           C28 163 38 155 50 155
           C52 148 60 142 70 142
           C74 138 80 136 87 138
           C92 132 100 128 110 130
           C118 126 128 128 132 136
           C142 138 148 146 146 155
           C152 157 156 163 156 170
           C156 180 148 187 138 187
           L46 187
           C36 187 28 182 28 175Z"
        stroke="white"
        strokeWidth="1.4"
        fill="none"
        opacity="0.8"
      />
      {/* Detalle de volumen nube izquierda */}
      <path
        d="M50 187 C50 182 54 178 60 178 C62 173 68 170 75 170 C80 167 86 166 92 168"
        stroke="white"
        strokeWidth="0.7"
        fill="none"
        opacity="0.4"
      />

      {/* Nube derecha */}
      <path
        d="M168 195
           C168 185 176 178 186 178
           C188 172 195 167 204 168
           C208 163 215 160 223 162
           C228 158 236 156 244 159
           C252 156 262 160 264 168
           C272 170 278 177 278 185
           C278 194 271 200 262 200
           L186 200
           C176 200 168 198 168 195Z"
        stroke="white"
        strokeWidth="1.4"
        fill="none"
        opacity="0.75"
      />

      {/* Nube pequeña arriba-izquierda */}
      <path
        d="M44 120
           C44 114 49 109 56 109
           C58 105 63 102 69 103
           C73 99 80 98 85 101
           C90 98 97 99 99 104
           C104 106 107 111 106 116
           C106 122 101 126 95 126
           L55 126
           C49 126 44 123 44 120Z"
        stroke="white"
        strokeWidth="1.1"
        fill="none"
        opacity="0.55"
      />

      {/* Estrellas */}
      {[
        [48, 55, 5], [270, 60, 4], [30, 140, 3.5], [290, 155, 4],
        [80, 210, 3], [240, 225, 3.5], [145, 240, 3],
      ].map(([cx, cy, r], i) => (
        <g key={i} transform={`translate(${cx},${cy})`} opacity="0.6">
          <line x1="0" y1={-r} x2="0" y2={r} stroke="white" strokeWidth="0.9"/>
          <line x1={-r} y1="0" x2={r} y2="0" stroke="white" strokeWidth="0.9"/>
          <line x1={-r*0.6} y1={-r*0.6} x2={r*0.6} y2={r*0.6} stroke="white" strokeWidth="0.5"/>
          <line x1={r*0.6} y1={-r*0.6} x2={-r*0.6} y2={r*0.6} stroke="white" strokeWidth="0.5"/>
        </g>
      ))}

      {/* Puntos de luz pequeños */}
      {[
        [100, 60], [220, 80], [60, 200], [295, 100], [170, 240], [305, 200],
      ].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="1.5" fill="white" opacity="0.45"/>
      ))}
    </svg>
  );
}
