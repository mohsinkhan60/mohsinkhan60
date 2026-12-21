// Run node scripts/build-stack.mjs after changing the local skill tiles.
import { readFileSync, writeFileSync } from 'node:fs';

const groups = [
  ['Machine Learning', [['python', 'Python'], ['tensorflow', 'TensorFlow'], ['pytorch-icon', 'PyTorch'], ['scikit-learn', 'scikit-learn']]],
  ['Data Analysis', [['pandas-icon', 'pandas'], ['numpy', 'NumPy'], ['jupyter', 'Jupyter']]],
  ['APIs & Deployment', [['fastapi-icon', 'FastAPI'], ['flask', 'Flask'], ['docker-icon', 'Docker'], ['vercel-icon', 'Vercel']]],
  ['Web Development', [['react', 'React'], ['nextjs-icon', 'Next.js'], ['typescript-icon', 'TypeScript'], ['tailwindcss-icon', 'Tailwind CSS']]],
  ['Databases', [['postgresql', 'PostgreSQL'], ['mongodb-icon', 'MongoDB'], ['firebase-icon', 'Firebase']]],
];

const assets = new URL('../assets/', import.meta.url);
const escape = text => text.replaceAll('&', '&amp;');

function build(mobile) {
  const width = mobile ? 400 : 940;
  const rowHeight = mobile ? 114 : 82;
  const height = rowHeight * groups.length;
  const rows = groups.map(([category, skills], index) => {
    const tiles = skills.map(([id, name], column) => {
      const svg = readFileSync(new URL('stack/' + id + '.svg', assets), 'utf8').trim();
      const x = mobile ? 50 + column * 100 : 222 + column * 178;
      return `    <g transform="translate(${x} ${mobile ? 36 : 17})">
      <g transform="translate(${mobile ? -22 : 0} 0) scale(${mobile ? 44 / 48 : 1})">${svg}</g>
      <text x="${mobile ? 0 : 58}" y="${mobile ? 64 : 30}" text-anchor="${mobile ? 'middle' : 'start'}" fill="#fff" font-size="${mobile ? 13 : 16}">${name}</text>
    </g>`;
    });
    return `  <g transform="translate(0 ${index * rowHeight})">
${index ? `    <path d="M20 0H${width - 20}" stroke="#83f0ce" stroke-opacity=".2"/>` : ''}
    <text x="${mobile ? 16 : 24}" y="${mobile ? 24 : 47}" font-weight="bold" font-size="17" fill="#73f5ce">${escape(category)}</text>
${tiles.join('\n')}
  </g>`;
  });

  const output = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" font-family="Arial, sans-serif">
  <title>Tech Stack</title>
  <defs>
    <linearGradient id="emerald" x2="85%" y2="75%">
      <stop stop-color="#006349"/>
      <stop offset=".48" stop-color="#0b342c"/>
      <stop offset="1" stop-color="#131518"/>
    </linearGradient>
  </defs>
  <rect width="100%" height="100%" rx="18" fill="url(#emerald)"/>
${rows.join('\n')}
</svg>
`;
  writeFileSync(new URL(mobile ? 'stack-mobile.svg' : 'stack.svg', assets), output);
}

build(false);
build(true);
