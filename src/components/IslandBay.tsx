// A quiet evening on the coast. Inline so the same artwork works offline.
export function IslandBay() {
  return (
    <svg className="island-bay" aria-hidden="true" viewBox="0 0 520 380" fill="none">
      <defs>
        <clipPath id="bay"><path d="M52 337V206C52 91 147 21 271 21s211 85 211 196v120Z" /></clipPath>
        <linearGradient id="sky" x2="0" y2="1">
          <stop stopColor="#e6e8cd"/><stop offset="1" stopColor="#f8ca86"/>
        </linearGradient>
        <path id="frond" d="M0 0Q-50-49-108 3L-78-6l-10 7 32-9-5 5 25-6-4 5Q-20-9 0 0Z"/>
        <g id="tree" fill="#123f38">
          <path d="M-8 233Q26 103 0 0Q39 96 9 233Z"/>
          <use href="#frond" transform="rotate(15)"/><use href="#frond" transform="rotate(47) scale(.82)"/>
          <use href="#frond" transform="rotate(-20)"/><use href="#frond" transform="rotate(-49) scale(.73)"/>
          <use href="#frond" transform="scale(-.9 .9) rotate(26)"/><use href="#frond" transform="scale(-.82 1) rotate(-13)"/>
          <use href="#frond" transform="scale(-.72 .85) rotate(-58)"/>
        </g>
      </defs>
      <g clipPath="url(#bay)">
        <path fill="url(#sky)" d="M0 0H520V248H0z"/>
        <circle cx="207" cy="166" r="61" fill="#ed8157"/>
        <g fill="#fff2cc">
          <path d="M70 134q35-2 44-11 15-10 30 1 19-3 24 6l48 4Z"/>
          <path d="M250 97q20 0 30-8 12-9 26 0l43 8Z"/>
        </g>
        <path fill="#83a48a" d="m0 144 88 7 22 16 34 1 13 11 28 5 11 9 44 12H0z"/>
        <path fill="#367565" d="m0 123 66 21 32 3 3 17 12 3 2 12 28 2 13 11 7 11H0z"/>
        <path fill="#21665f" d="M523 151q-25 0-74 7l-35 12-27-2-24 9-13 13-48 13h218Z"/>
        <path fill="#79b4a4" d="M0 201h520v143H0z"/>
        <path fill="#f9d897" d="M126 205h155l-78 4 64 5-84 3 44 6-102 5 58-7-37-7 40-4Z"/>
        <path d="M0 230q64-5 156 0t211-3q-167 18-223 14t-144 6Z" fill="#cbe1c2"/>
        <path d="M0 284q60-11 155-24t260-4Q203 269 98 298L0 332Z" fill="#45968c"/>
        <path fill="#ffe7ac" d="M0 300q120 0 232-23t229-15l49 77H0z"/>
        <path d="M0 292c162 10 302-54 475-32" stroke="#fff6df" strokeWidth="4"/>
        <path fill="#24594b" d="M510 221q-89 11-113 41-91-8-180 71l287 24Z"/>
        <path d="m255 251 24 6 41-7-16 11-35 1Z" fill="#183f37"/>
        <path d="m287 248-25-46q33 15 45 45Z" fill="#fff5db"/>
        <path d="m284 248-21-12 2-22Z" fill="#dd6949"/>
        <g stroke="#174739" strokeWidth="2.5" strokeLinecap="round">
          <path d="M142 87q10-3 14 4 3-10 15-12m4-18q7-1 11 4 1-6 8-8m-80 44q6-1 10 4 1-7 8-9"/>
        </g>
      </g>
      <use href="#tree" transform="translate(410 79) rotate(12) scale(1.08)"/>
      <use href="#tree" transform="translate(350 160) rotate(-6) scale(.73)"/>
      <path fill="#123f38" d="M148 337q66-17 86-30l-17-9q39 0 56 13-9-19-31-31 47 5 65 29 14-28 41-33 18 8 26 18 21-53 74-68-28 25-29 57 35-29 85-28-35 16-49 42 28-10 59-6-30 15-37 46Z"/>
      <path fill="#48846b" d="M0 337q31-24 67-19-27-23-40-49 39 15 60 43-2-37 19-60-2 28 1 50 17-18 54-30-24 20-33 44 18-11 65-6l-51 27Z"/>
    </svg>
  )
}
