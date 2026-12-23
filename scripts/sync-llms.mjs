import { writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { PROFILE, PROJECTS, SKILL_GROUPS } from '../src/data.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const outSummary = resolve(__dirname, '../public/llms.txt');
const outFull = resolve(__dirname, '../public/llms-full.txt');

const SITE_URL = 'https://my-portfolio-ammar27.vercel.app';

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

const fullProjectLines = PROJECTS.map((p, idx) => {
  const award = p.award ? `\n- **Highlight**: ${p.award}` : '';
  const live = p.liveLink ? `\n- **Live Demo**: ${p.liveLink}` : '';
  const arch = p.architecture ? `\n- **Architecture Flow**: ${p.architecture.join(' -> ')}` : '';
  const problem = p.problem ? `\n- **Problem**: ${p.problem}` : '';
  const result = p.result ? `\n- **Verified Outcome**: ${p.result}` : '';
  return [
    `### ${idx + 1}. ${p.title} (${p.category}, ${p.year})`,
    `- **Badge**: ${p.badge}${award}`,
    `- **Summary**: ${p.desc}${problem}${arch}${result}`,
    `- **Key Metric**: ${p.stat}`,
    `- **Tech Stack**: ${p.tags.join(', ')}`,
    `- **Primary Link**: ${p.link}${live}`,
  ].join('\n');
}).join('\n\n');

const skillLines = SKILL_GROUPS.map(
  (g) => `- **${g.title}**: ${[...g.big, ...g.small].join(', ')}.`
).join('\n');

const certLines = PROFILE.certs.map((c) => `- ${c}`).join('\n');

const summaryContent = `# ${PROFILE.name} — ${PROFILE.role} & Systems Builder

> Personal portfolio, technical capabilities, shipped AI systems catalog, and contact information for ${PROFILE.name}.
> Canonical URL: ${SITE_URL}/
> Full Catalog: ${SITE_URL}/llms-full.txt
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

## Shipped AI & Web Systems (${PROJECTS.length} Builds)
${projectLines}

## Technical Skills Index
${skillLines}
`;

const fullContent = `# ${PROFILE.name} — Full Portfolio & Engineering Knowledge Base

> Canonical URL: ${SITE_URL}/
> Concise Summary: ${SITE_URL}/llms.txt
> Last Updated: 2026-12-24
> Auto-generated from \`src/data.js\` via \`scripts/sync-llms.mjs\`.

## Identity & Availability
- **Name**: ${PROFILE.name}
- **Role**: ${PROFILE.role} (${PROFILE.tagline})
- **Location**: ${PROFILE.location}
- **Email**: ${PROFILE.email}
- **Academic Email**: ${PROFILE.collegeEmail}
- **GitHub**: ${PROFILE.github}
- **LinkedIn**: ${PROFILE.linkedin}
- **Bio**: ${PROFILE.bio1}
- **Focus**: ${PROFILE.bio2}
- **Seeking**: ${PROFILE.bio3}

## Verified Certifications & Honors
${certLines}

## Complete Project Case Studies (${PROJECTS.length} Builds)
${fullProjectLines}

## Technical Skills Index
${skillLines}
`;

writeFileSync(outSummary, summaryContent, 'utf8');
writeFileSync(outFull, fullContent, 'utf8');
console.log(`Synced ${PROJECTS.length} projects to public/llms.txt and public/llms-full.txt`);
