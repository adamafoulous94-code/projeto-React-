const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const photo = name => `data:image/jpeg;base64,${fs.readFileSync(path.join(root, 'assets/food', name)).toString('base64')}`;
const brown = '#432D03';
const ink = '#171A14';
const muted = '#6E746B';
const text = (x, y, value, size = 14, weight = 400, fill = ink, extra = '') => `<text x="${x}" y="${y}" font-family="Arial, sans-serif" font-size="${size}" font-weight="${weight}" fill="${fill}" ${extra}>${value}</text>`;
const rect = (x, y, w, h, radius, fill) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${radius}" fill="${fill}"/>`;
const icon = (x, y, paths) => `<g transform="translate(${x} ${y})" stroke="${brown}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none">${paths}</g>`;
const svg = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="390" height="844" viewBox="0 0 390 844">
<title>MealBudget — Plano semanal</title>
<desc>Mockup editável para importar no Figma. Referência visual do ecrã inicial. Dados demonstrativos.</desc>
<defs><clipPath id="chicken"><rect x="32" y="520" width="86" height="92" rx="15"/></clipPath><clipPath id="pasta"><rect x="32" y="642" width="86" height="92" rx="15"/></clipPath></defs>
${rect(0, 0, 390, 844, 0, '#F7F8F2')}
<g id="System-bar">${text(28, 27, '9:41', 12, 700)}${icon(306, 17, '<path d="M0 8V5M5 8V3M10 8V0"/><path d="M21 2q6-5 12 0m-9 3q3-3 6 0m-3 3h0"/><rect x="40" y="0" width="18" height="9" rx="2"/><path d="M61 3v3"/><path d="M43 3h12v3H43z"/>')}</g>
<g id="Header">${text(24, 76, 'MENOS CONTAS. MAIS SABOR.', 10, 700, brown)}${text(24, 122, 'A tua semana,', 32, 700, ink, 'letter-spacing="-1"')}${text(24, 162, 'bem servida.', 32, 700, ink, 'letter-spacing="-1"')}${rect(322, 106, 44, 44, 15, '#E8EFE3')}${icon(334, 118, '<path d="M2 17l3-7L16 0l4 4L9 15zM13 3l4 4M2 17l7-2"/>')}</g>
<g id="Budget-card">${rect(24, 194, 342, 146, 23, brown)}${text(44, 220, 'COMPRA SEMANAL ESTIMADA', 10, 700, '#D5E8AA')}${text(44, 265, '72,40 €', 38, 600, '#FFFDF5', 'letter-spacing="-1"')}${text(240, 265, 'de 80,00 €', 13, 400, '#E5DDC8')}${rect(44, 286, 302, 6, 3, '#71603B')}${rect(44, 286, 273, 6, 3, '#D5E8AA')}${text(44, 319, '7,60 € abaixo do teu orçamento', 12, 400, '#F7F3E9')}</g>
<g id="Week-selector">${text(24, 378, '7 dez. – 13 dez.', 20, 700)}${text(24, 403, '2 pessoas · 2 refeições/dia', 14, 400, muted)}
${['S', 'T', 'Q', 'Q', 'S', 'S', 'D'].map((day, i) => {const x=24+i*49.7;return `<g id="Day-${i+1}">${rect(x, 423, 44, 64, 17, i===0 ? brown : '#FFFFFF')}${text(x+22, 445, day, 10, 400, i===0 ? '#D5E8AA' : muted, 'text-anchor="middle"')}${text(x+22, 472, String(7+i), 19, 700, i===0 ? '#FFFFFF' : ink, 'text-anchor="middle"')}</g>`;}).join('')}</g>
<g id="Lunch-card">${rect(24, 512, 342, 108, 21, '#FFFFFF')}<image x="32" y="520" width="86" height="92" preserveAspectRatio="xMidYMid slice" clip-path="url(#chicken)" xlink:href="${photo('chicken.jpg')}"/>${text(132, 540, 'ALMOÇO', 10, 700, brown)}${text(132, 568, 'Frango com arroz', 17, 600)}${text(132, 594, '25 min · 2,79 €/pessoa', 11, 400, muted)}</g>
<g id="Dinner-card">${rect(24, 634, 342, 108, 21, '#FFFFFF')}<image x="32" y="642" width="86" height="92" preserveAspectRatio="xMidYMid slice" clip-path="url(#pasta)" xlink:href="${photo('pasta.jpg')}"/>${text(132, 662, 'JANTAR', 10, 700, brown)}${text(132, 690, 'Massa com legumes', 17, 600)}${text(132, 716, '20 min · 1,71 €/pessoa', 11, 400, muted)}</g>
<g id="Demo-note">${text(24, 763, 'Plano de exemplo. Receitas, fotos e preços ilustrativos.', 10, 400, muted)}</g>
<g id="Bottom-navigation">${rect(0, 780, 390, 64, 0, '#FFFFFF')}${rect(41, 788, 48, 30, 15, '#E8EFE3')}${icon(54, 792, '<path d="M1 11L11 2l10 9M4 9v13h14V9M9 22v-8h5v8"/>')}${icon(184, 792, '<path d="M2 8h19l1 15H1zM7 8V5a5 5 0 0110 0v3"/>')}${icon(314, 792, '<path d="M10 0h4l1 4 4 2 4-1 2 4-3 3v4l3 3-2 4-4-1-4 2-1 4h-4l-1-4-4-2-4 1-2-4 3-3v-4l-3-3 2-4 4 1 4-2z" transform="scale(.8)"/><circle cx="9.6" cy="11.2" r="3.5"/>')}${text(65, 836, 'Início', 11, 600, brown, 'text-anchor="middle"')}${text(195, 836, 'Compras', 11, 400, muted, 'text-anchor="middle"')}${text(325, 836, 'Definições', 11, 400, muted, 'text-anchor="middle"')}</g>
</svg>`;
fs.mkdirSync(path.join(root, 'design'), { recursive: true });
fs.writeFileSync(path.join(root, 'design/mealbudget-home.svg'), svg);
console.log('Created design/mealbudget-home.svg — import into Figma.');
