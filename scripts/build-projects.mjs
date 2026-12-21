// Requires cwebp (WebP). Run node scripts/build-projects.mjs to refresh the README and project gallery.
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const projects = [
  {
    name: 'PetVision AI', demo: 'cat-vs-dog-prediction', repo: 'cat-vs-dog',
    description: 'Upload a cat or dog photo to see the model’s prediction and confidence score.',
    stack: 'TensorFlow Lite · Flask · React',
    images: [['petvision.webp', 'Classifier home page'], ['petvision-result.webp', 'Kitten photo with a cat prediction and confidence score']],
    preview: 1,
  },
  {
    name: 'FlightFare AI', demo: 'ml-flight-price-prediction-frontend', repo: 'ml_flight_price_prediction',
    description: 'Estimate a flight’s price by route, airline and date using random forest regression.',
    stack: 'scikit-learn · Flask · React',
    images: [['flightfare.png', 'Departure city selection'], ['flightfare-result.png', 'Estimated fare for a Mumbai to Hyderabad flight']],
    preview: 1,
  },
  {
    name: 'MarketPro', tools: 'React · Redux Toolkit · Firebase', demo: 'full-stack-e-commerce-sable', repo: 'full-stack-e-commerce',
    description: 'A grocery store with checkout and a dashboard for managing products and orders.',
    images: [['marketpro.webp', 'Grocery storefront and categories'], ['marketpro-dashboard.webp', 'Sales and order dashboard']],
  },
  {
    name: 'Blogging platform', tools: 'React · Tailwind CSS · Firebase', demo: 'bloging-website-lac', repo: 'bloging-website',
    description: 'A publishing app with a post editor, topic search and category filters.',
    images: [['blog.webp', 'Article grid and category filters'], ['blog-editor.webp', 'Post editor with a cover image upload']],
  },
  {
    name: 'Kree8', tools: 'Next.js · TypeScript · Framer Motion', demo: 'kree8-phi',
    description: 'An agency site where visitors can explore work, compare plans and book a call.',
    images: [['kree8.webp', 'Agency home page'], ['kree8-pricing.webp', 'Service options and pricing plans']],
  },
  {
    name: 'HolaTrato', tools: 'React · FastAPI · Supabase', details: 'PROJECTS.md#holatrato',
    description: 'A real estate dashboard for managing property listings, WhatsApp conversations and leads.',
    images: [['holatrato.webp', 'WhatsApp assistant for property sales'], ['holatrato-dashboard.webp', 'Property listings and recent conversations']],
    preview: 1,
  },
  {
    name: 'Outstep', url: 'https://outstep.co/', tools: 'Next.js · TypeScript · Tailwind CSS',
    description: 'Founders can explore software development services, compare pricing and contact the team about a product idea.',
    images: [['outstep.webp', 'Software development services and project inquiry form entry point']],
  },
  {
    name: 'Hoo Bank', demo: 'e-commerce-7dnz', repo: 'reactjs-bank-app', tools: 'React · Tailwind CSS · Vite',
    description: 'A responsive banking landing page that introduces card benefits, payment options and customer reviews.',
    images: [['hoo-bank.webp', 'Digital payment cards and bank statistics']],
  },
];

const root = new URL('../', import.meta.url);
const demo = p => p.url ?? `https://${p.demo}.vercel.app/`;
const folder = new URL('assets/profile/', root);
mkdirSync(folder, { recursive: true });
const escape = s => s.replaceAll('&', '&amp;').replaceAll('"', '&quot;');

const previewWidth = 380;
const previewHeight = 238;

// Use the same top-aligned viewport for the README and gallery. Keep the
// original files linked so visitors can still inspect the entire screen.
function preview(file, width, height) {
  const data = execFileSync('cwebp', ['-quiet', '-resize', String(width * 2), '0', '-q', '88',
    fileURLToPath(new URL('assets/' + file, root)), '-o', '-']).toString('base64');
  return `<image width="${width}" height="${height}" overflow="hidden" preserveAspectRatio="xMidYMin slice" xlink:href="data:image/webp;base64,${data}"/>`;
}

// Add transparent space on the inside edge of each pair. GitHub can
// suppress tiny spacer images, so the gutter belongs to the SVG itself.
function viewport(width, height, index, count) {
  const gap = index % 2 || index + 1 < count ? 4 : 0;
  const x = index % 2 ? -gap : 0;
  return `width="${width + gap}" height="${height}" viewBox="${x} 0 ${width + gap} ${height}"`;
}

function card(id, file, name, lines, tag, width, index, count) {
  const photo = previewHeight;
  const height = photo + 112;
  const canvasHeight = height + 6;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" ${viewport(width, canvasHeight, index, count)} font-family="Arial,sans-serif">
  <title>${escape(name)}</title>
  <clipPath id="frame"><rect width="${width}" height="${height}" rx="12"/></clipPath>
  <g clip-path="url(#frame)">
    <rect width="100%" height="100%" fill="#0d2421"/>
    ${preview(file, width, photo)}
  </g>
  <rect x=".5" y=".5" width="${width - 1}" height="${height - 1}" rx="12" stroke="#326256" fill="none"/>
  <text x="16" y="${photo + 28}" fill="white" font-weight="bold" font-size="18">${escape(name)}</text>
  <path d="M${width-30} ${photo+27}l12 -12m-11 0h11v11" stroke="#65efc7" stroke-width="2" fill="none"/>
${lines.map((line,i) => `<text x="16" y="${photo + 52 + i * 19}" font-size="14" fill="#e0ede9">${escape(line)}</text>`).join('\n  ')}
  <text x="16" y="${height-16}" font-size="13" fill="#72efcb">${escape(tag)}</text>
</svg>\n`;
  writeFileSync(new URL(id + '.svg', folder), svg);
}

const group = items => '<p align="center">\n  ' + items.join('\n  ') + '\n</p>';
function imageRows(items) {
  const rows = [];
  for (let i = 0; i < items.length; i += 2) {
    const pair = items.slice(i, i + 2);
    rows.push(pair.map(({ href, src, alt }) => {
      const image = pair.length === 1
        ? `<img src="${src}" width="100%" alt="${alt}" />`
        : `<picture><source media="(max-width: 700px)" srcset="${src}" width="100%" /><img src="${src}" width="50%" alt="${alt}" /></picture>`;
      return `<a href="${href}">${image}</a>`;
    }).join(''));
  }
  return group(rows.map((row, i) => i ? '<br />' + row : row));
}

function grid(items) {
  const cards = items.map((p, index) => {
    const [file] = p.images[p.preview ?? 0];
    const id = file.split('.')[0];
    const lines = [];
    for (const word of p.description.split(' ')) {
      if (!lines.length || lines.at(-1).length + word.length + 1 > 47) lines.push(word);
      else lines[lines.length - 1] += ' ' + word;
    }
    if (lines.length > 2) throw Error('Check caption length for ' + id);
    const action = p.details ? 'View project details' : 'Live demo';
    card(id + '380', 'featured/' + file, p.name, lines, p.stack || action, previewWidth, index, items.length);
    const alt = escape([p.name, p.description, p.stack, action].filter(Boolean).join(' — '));
    return { href: p.details ?? demo(p), src: `assets/profile/${id}380.svg`, alt };
  });
  return imageRows(cards);
}

const readme = new URL('README.md', root);
const md = readFileSync(readme, 'utf8');
const region = /<!-- projects:start -->[\s\S]*?<!-- projects:end -->/;
if (!region.test(md)) throw Error('Missing README project markers');
writeFileSync(readme, md.replace(region, `<!-- projects:start -->
${grid(projects.slice(0, 2))}

### Web Applications

${grid(projects.slice(2, 6))}

**Source code** · ${projects.slice(0, 6).filter(p => p.repo).map(p => `[${p.name}](https://github.com/mohsinkhan60/${p.repo})`).join(' · ')}
<!-- projects:end -->`));

const portfolio = 'https://mohsinkhandev.vercel.app/projects';
const ui = new URL('assets/ui/', root);
const buttons = [
  ['demo', 'Live demo', '#00795f', 'M7 17 17 7M7 7h10v10'],
  ['source', 'Source code', '#103c34', 'M7 6 1 12l6 6m10-12 6 6-6 6M14 3 10 21'],
];
for (const [id, label, color, icon] of buttons) {
  writeFileSync(new URL(id + '.svg', ui), `<svg xmlns="http://www.w3.org/2000/svg" width="134" height="36" viewBox="0 0 134 36">
  <title>${label}</title>
  <rect width="134" height="36" rx="10" fill="${color}"/>
  <path transform="translate(11 9) scale(.75)" d="${icon}" stroke="white" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
  <text x="79" y="23" text-anchor="middle" font-family="Arial,sans-serif" font-weight="bold" font-size="14" fill="white">${label}</text>
</svg>\n`);
}

const button = (url, id, label) => `<a href="${url}"><img src="assets/ui/${id}.svg" width="120" alt="${label}" /></a>`;
function entry(p) {
  const actions = [p.details ? button(portfolio, 'portfolio', 'Portfolio') : button(demo(p), 'demo', 'Live demo')];
  if (p.repo) actions.push(button('https://github.com/mohsinkhan60/' + p.repo, 'source', 'Source code'));
  const fullWidth = p.images.length === 1;
  const width = fullWidth ? previewWidth * 2 : previewWidth;
  const height = fullWidth ? previewHeight * 2 : previewHeight;
  const photos = p.images.map(([file, alt], index) => {
    const src = 'assets/featured/' + file;
    const thumbnail = 'gallery-' + file.split('.')[0] + '.svg';
    const label = escape(p.name + ' — ' + alt);
    writeFileSync(new URL(thumbnail, folder), `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" ${viewport(width, height, index, p.images.length)}>
  <title>${label}</title>
  <clipPath id="frame"><rect width="${width}" height="${height}" rx="12"/></clipPath>
  <g clip-path="url(#frame)">${preview('featured/' + file, width, height)}</g>
</svg>\n`);
    return { href: src, src: `assets/profile/${thumbnail}`, alt: label };
  });
  return `### ${p.name}

${p.description}

${(p.stack || p.tools).split(' · ').map(tool => '<code>' + tool + '</code>').join(' ')}

${imageRows(photos)}

${group(actions)}`;
}

const sections = [
  ['Machine Learning', projects.slice(0, 2)],
  ['Web Applications', projects.slice(2, 6)],
  ['Landing Pages', projects.slice(6)],
];
const anchor = title => '#' + title.toLowerCase().replaceAll(' ', '-');
const navigation = sections.map(([title]) => `[${title}](${anchor(title)})`).join(' · ');
const gallery = sections.map(([title, items]) => `## ${title}

${items.map(entry).join('\n\n---\n\n')}

[↑ Back to top](#all-projects)`).join('\n\n');

writeFileSync(new URL('PROJECTS.md', root), `# All Projects

<a href="README.md"><img src="assets/profile/projects-header.svg" width="100%" alt="Mohsin Khan — AI/ML Engineer &amp; Data Scientist" /></a>

[← Back to profile](README.md) · ${navigation}

${gallery}

[Explore my portfolio ↗](${portfolio}) · [Book a free 30-minute call](https://cal.com/mohsin-khan/30min)
`);
