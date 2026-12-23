import { writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { PROFILE, PROJECTS, SKILL_GROUPS } from '../src/data.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const outPath = resolve(__dirname, '../public/llms.txt');

const projectLines = PROJECTS.map((p, idx) => {
  const award = p.award ? ` (${p.award})` : '';
  const live = p.liveLink ? `\n   - Live Demo: ${p.liveLink}` : '';
  return [
    `${idx + 1}. **${p.title}** (${p.badge})${award}:`,
    `   - Description: ${p.desc}`,
    `   - Stack: ${p.tags.join(', ')}.`,
    `   - Stat: ${p.stat}`,
    `   - Link: ${p.link}${live}`,
  ].join('\n');
}).join('\n\n');

const skillLines = SKILL_GROUPS.map(
  (g) => `- **${g.title}**: ${[...g.big, ...g.small].join(', ')}.`
).join('\n');

const certLines = PROFILE.certs.map((c) => `- ${c}`).join('\n');

const content = `# ${PROFILE.name} — ${PROFILE.role} & Systems Builder

> Personal portfolio, technical capabilities, shipped AI systems catalog, and contact information for ${PROFILE.name}.
> Auto-generated from \`src/data.js\` via \`scripts/sync-llms.mjs\`. Do not edit manually.

## Profile Summary
- **Name**: ${PROFILE.name}
- **Current Role**: ${PROFILE.role} (${PROFILE.tagline})
- **Location**: ${PROFILE.location}
- **Bio**: ${PROFILE.bio1}
- **Focus**: ${PROFILE.bio2}
- **Availability**: ${PROFILE.bio3}
- **Email**: ${PROFILE.email} / ${PROFILE.collegeEmail}
- **GitHub**: ${PROFILE.github}
- **LinkedIn**: ${PROFILE.linkedin}

## Verified Certifications & Honors
${certLines}

## Shipped AI Systems Portfolio (${PROJECTS.length} End-to-End Builds)
${projectLines}

## Technical Skills Index
${skillLines}
`;

writeFileSync(outPath, content, 'utf8');
console.log(`Synced ${PROJECTS.length} projects to ${outPath}`);
