// turns the resume data into each downloadable format; every format reads the same object

const period = item => `${item.start} to ${item.end}`;

export function toMarkdown(r) {
  const lines = [
    `# ${r.name}`,
    '',
    `${r.title}  `,
    `${r.location} | ${r.email} | ${r.links.map(link => link.url).join(' | ')}`,
    '',
    '## Summary',
    '',
    r.summary,
    '',
    '## Experience',
  ];
  for (const job of r.experience) {
    lines.push('', `### ${job.role}, ${job.company}`, `${period(job)} · ${job.location}`, '');
    if (job.context) lines.push(`_${job.context}_`, '');
    lines.push(...job.bullets.map(bullet => `- ${bullet}`));
  }
  lines.push('', '## Projects');
  for (const project of r.projects) {
    lines.push('', `### ${project.name}, ${project.kind}`, project.url, '');
    lines.push(...project.bullets.map(bullet => `- ${bullet}`));
    if (project.stack) lines.push(`- Stack: ${project.stack}`);
  }
  lines.push('', '## Skills', '', ...r.skills.map(skill => `- ${skill.group}: ${skill.items.join(', ')}`));
  lines.push('', '## Achievements', '');
  lines.push(...r.achievements.map(a => `- ${a.title}, ${a.event} (${a.year}). ${a.detail}`));
  lines.push('', '## Education', '', ...r.education.map(e => `- ${e.degree}, ${e.school}. ${e.end}`));
  lines.push('', '## Leadership', '', ...r.leadership.map(l => `- ${l.role}, ${l.org}`), '');
  return lines.join('\n');
}

// plain text for pasting into job application forms: the Markdown without its markup
export function toText(r) {
  return toMarkdown(r)
    .replace(/^#{1,3} /gm, '')
    .replace(/^_(.*)_$/gm, '$1')
    .replace(/ {2}$/gm, '');
}

const csvCell = value => `"${String(value ?? '').replaceAll('"', '""')}"`;

// one row per entry, so a spreadsheet can sort and filter the whole resume
export function toCsv(r) {
  const rows = [['Section', 'Title', 'Organization', 'Start', 'End', 'Details']];
  rows.push(['Summary', r.title, r.name, '', '', r.summary]);
  for (const job of r.experience) {
    rows.push(['Experience', job.role, job.company, job.start, job.end, job.bullets.join(' ')]);
  }
  for (const project of r.projects) {
    rows.push(['Project', project.name, project.kind, '', '', [...project.bullets, project.stack ?? ''].join(' ').trim()]);
  }
  for (const skill of r.skills) rows.push(['Skills', skill.group, '', '', '', skill.items.join(', ')]);
  for (const a of r.achievements) rows.push(['Achievement', a.title, a.event, a.year, '', a.detail]);
  for (const e of r.education) rows.push(['Education', e.degree, e.school, '', e.end, '']);
  for (const l of r.leadership) rows.push(['Leadership', l.role, l.org, '', '', '']);
  return rows.map(row => row.map(csvCell).join(',')).join('\r\n');
}

// the JSON Resume schema (jsonresume.org), which many resume tools can import
export function toJsonResume(r) {
  return JSON.stringify(
    {
      $schema: 'https://raw.githubusercontent.com/jsonresume/resume-schema/v1.0.0/schema.json',
      basics: {
        name: r.name,
        label: r.title,
        email: r.email,
        url: r.links[0].url,
        summary: r.summary,
        location: { city: 'Bengaluru', countryCode: 'IN' },
        profiles: r.links.slice(1).map(link => ({ network: link.label.split('.')[0], url: link.url })),
      },
      work: r.experience.map(job => ({
        name: job.company,
        position: job.role,
        url: job.url,
        startDate: job.start,
        endDate: job.end,
        summary: job.context ?? '',
        highlights: job.bullets,
      })),
      projects: r.projects.map(p => ({ name: p.name, description: p.kind, url: p.url, highlights: p.bullets })),
      skills: r.skills.map(s => ({ name: s.group, keywords: s.items })),
      awards: r.achievements.map(a => ({ title: a.title, awarder: a.event, date: a.year, summary: a.detail })),
      education: r.education.map(e => ({ institution: e.school, studyType: e.degree, endDate: e.end })),
      volunteer: r.leadership.map(l => ({ organization: l.org, position: l.role })),
    },
    null,
    2,
  );
}

// Word opens an HTML document saved as .doc, which keeps headings and lists editable
export function toWord(r, sheetHtml) {
  return `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word"><head><meta charset="utf-8"><title>${r.name}</title><style>body{font-family:Calibri,Arial,sans-serif;font-size:10.5pt;color:#141413}h1{font-size:22pt;margin:0}h2{font-size:11pt;text-transform:uppercase;letter-spacing:1px;color:#2f54eb;border-bottom:1px solid #d8d4cb;margin:14pt 0 4pt}h3{font-size:10.5pt;margin:6pt 0 0}p,li{margin:0 0 2pt}a{color:#141413}</style></head><body>${sheetHtml}</body></html>`;
}
