import { fileURLToPath } from "node:url";
// Draw on a small integer grid, then enlarge without smoothing the individual pixels.
import sharp from "sharp";
import { writeFile } from "node:fs/promises";
const out = (file) => fileURLToPath(new URL("../public/" + file, import.meta.url));
const ink = "#121212", paper = "#fafaf8";
const icon = `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 16 16" shape-rendering="crispEdges">
<path fill="${ink}" d="M2 1h12v1h1v10h-1v1h-4v1h2v1H4v-1h2v-1H2v-1H1V2h1z"/>
<path fill="${paper}" d="M3 3h10v8H3z"/>
<path fill="${ink}" d="M5 5h1v2H5zm5 0h1v2h-1zM5 8h1v1h4V8h1v1h-1v1H6V9H5z"/></svg>`;
await writeFile(out("favicon.svg"), icon);
for (const size of [180, 192, 512]) {
  await sharp(Buffer.from(icon)).resize(size, size, {kernel:"nearest"}).flatten({background:paper}).png().toFile(out("icon-"+size+".png"));
}

const repeat = (n, draw) => Array.from({length:n}, (_,i) => draw(i)).join("");
const art = `<svg xmlns="http://www.w3.org/2000/svg" width="196" height="156" shape-rendering="crispEdges" fill="${ink}">
<defs>
  <pattern id="dots" width="2" height="2" patternUnits="userSpaceOnUse"><path d="M0 0h1v1H0zM1 1h1v1H1z"/></pattern>
  <pattern id="shade" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M0 0h1v1H0zM2 2h1v1H2z"/></pattern>
  <path id="star" d="M0-7h2v4h1v1h2v1h3v2H5v1H3v1H2v4H0V3h-1V2h-2V1h-3v-2h3v-1h2v-1h1z"/>
</defs>
<path fill="url(#shade)" d="M10 122l66-24 115 16v4l-83 36-101-20z"/>
<path fill="url(#dots)" d="M22 122l98-21 46 13-71 33-73-15z"/>
<path d="M32 119l88-20 36 13-64 30-65-12z"/>
<path d="M132 88C157 88 185 100 166 107S129 107 137 120" fill="none" stroke="${ink}" stroke-width="2"/>
<!-- Computer shell, side vents and recessed display -->
<path d="M42 24L80 12H87L146 18L151 22V101L147 105L112 124H105L44 113L39 109V29Z"/>
<path fill="white" d="M43 27L82 15H87L145 21L109 34Z"/>
<path fill="#aaa" d="M112 36L148 23V100L112 120Z"/>
<path fill="url(#dots)" d="M112 37L148 23V100L112 120Z"/>
<path fill="url(#shade)" d="M58 26L85 17L143 22L109 33Z"/>
<path d="M118 37l26-10v3l-26 10zM117 109l27-14v3l-27 14z"/>
${repeat(8,i => `<path d="M${118+3*i} ${93-i*1.5}l2-1v10l-2 1z"/>`)}
<path fill="#ddd" d="M42 29L45 27L106 34L110 37V118L107 121L44 110L42 108Z"/>
<path fill="white" d="M42 29L45 27L106 34L109 37L107 115L42 104Z"/>
<path fill="url(#shade)" d="M42 102l66 11v7l-66-11zM104 38l5-1v78l-5-2z"/>
<path d="M46 36L49 33L100 39L104 43V87L101 91L49 83L46 80Z"/>
<path fill="#aaa" d="M48 37L50 35L100 41L102 44V87L99 89L49 81L48 79Z"/>
<path fill="white" d="M49 79L58 69L100 43L102 44V87L99 89Z"/>
<path d="M50 45L52 41L56 39L93 43L98 47L100 51V79L97 84L93 85L56 80L52 77L50 72Z"/>
<path fill="#aaa" d="M54 46h2v-2h8v1h-6v2h-2v6h-2zM94 74h2v5h-2v2h-4v-2h4z"/>
<path fill="white" d="M64 52h4v9h-4zM83 54h4v9h-4zM62 64h3v3h2v2h4v2h8v-1h4v-2h2v-3h3v5h-2v2h-3v1h-3v1H70v-2h-4v-2h-2v-2h-2z"/>
<path d="M48 89l7 1v7l-7-1zM77 97l24 4v3l-24-4zM96 106l5 1v2l-5-1zM42 103l66 11v2l-66-11z"/>
<path fill="white" d="M50 91h3v3h-3z"/>
<!-- Coiled keyboard lead -->
<path fill="none" stroke="${ink}" stroke-width="2" d="M43 95C17 87 16 108 34 106S39 116 31 119"/>
<!-- Keyboard -->
<path d="M11 127L38 114L112 127V134L87 150H82L11 135Z"/>
<path fill="white" d="M15 128L39 116L108 128L84 143Z"/>
<path fill="#aaa" d="M14 130L84 145V148L14 133ZM87 144L110 130V133L87 147Z"/>
<g transform="matrix(1 .18 -1.5 .79 39 118)">
${repeat(4,row => repeat(13,col => `<rect x="${5*col}" y="${3*row}" width="4" height="2"/>`))}
<path d="M0 12h5v2H0zm6 0h5v2H6zm6 0h34v2H12zm35 0h5v2h-5zm6 0h5v2h-5zm6 0h5v2h-5z"/>
</g>
<!-- Mouse -->
<path d="M120 126l12-8h9l9 4v8l-13 9h-7l-10-4z"/>
<path fill="white" d="M122 127l11-7h7l7 3-13 10-12-2z"/>
<path fill="#aaa" d="M123 132l11 2 14-10v5l-12 8-13-3z"/>
<path d="M129 122l13 3v2l-13-4zm5 1l5-4h2l-5 5z"/>
<use href="#star" x="21" y="54"/><use href="#star" x="165" y="11"/><use href="#star" x="178" y="76"/>
<path d="M26 15h2v3h3v2h-3v3h-2v-3h-3v-2h3zM161 48h2v3h3v2h-3v3h-2v-3h-3v-2h3zM7 80h3v3H7zM183 32h3v3h-3zM164 130h2v2h-2z"/>
</svg>`;
const sprite = await sharp(Buffer.from(art)).png().toBuffer();
await writeFile(out("computer.png"), sprite);
const preview = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
<path fill="${paper}" d="M0 0h1200v630H0z"/>
<g fill="${ink}" font-family="Arial" font-weight="bold">
<text x="72" y="106" font-size="34">DenForge</text>
<text x="65" y="288" font-size="102" letter-spacing="-6">Den Jansen</text>
<text x="65" y="391" font-size="102" letter-spacing="-6">Flores.</text>
<text x="72" y="532" font-size="30" font-weight="normal">Full-Stack Developer · AI Automation Specialist</text></g>
<image x="660" y="120" width="490" height="390" image-rendering="pixelated" href="data:image/png;base64,${sprite.toString("base64")}"/></svg>`;
await writeFile(out("og.svg"), preview);
await sharp(Buffer.from(preview)).png().toFile(out("og.png"));
