// builds a real Word file (.docx) from the resume: the same sections as the page, with headings and bullets Word knows
import * as parts from './parts.js';
import zip from './zip.js';

const escape = value =>
  String(value).replace(/[&<>"]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[char]);

// bold is true, false (turns off a bold paragraph style), or left out to follow the style
function run(text, { bold, italic = false, style = '' } = {}) {
  const weight = bold === undefined ? '' : `<w:b w:val="${bold ? 1 : 0}"/>`;
  const props = `${style ? `<w:rStyle w:val="${style}"/>` : ''}${weight}${italic ? '<w:i/>' : ''}`;
  return `<w:r>${props ? `<w:rPr>${props}</w:rPr>` : ''}<w:t xml:space="preserve">${escape(text)}</w:t></w:r>`;
}

const TAB = '<w:r><w:tab/></w:r>';
// grey text that stays regular weight inside bold headings
const muted = (text, options = {}) => run(text, { style: 'Muted', bold: false, ...options });
const SEPARATOR = muted(' | ');

const paragraph = (runs, style = '') => `<w:p>${style ? `<w:pPr><w:pStyle w:val="${style}"/></w:pPr>` : ''}${runs}</w:p>`;
const heading = title => paragraph(run(title), 'Heading1');
const bullets = items => items.map(item => paragraph(run(item), 'ListBullet')).join('');

// a heading row with the date or link pushed to the right edge by the tab stop in the Heading2 style
const entry = (left, right) => paragraph(`${left}${TAB}${right}`, 'Heading2');

// every hyperlink needs an id in the document's link list, so links are collected while the body is built
function linkList() {
  const urls = [];
  const link = (text, url) => {
    urls.push(url);
    return `<w:hyperlink r:id="rLink${urls.length - 1}">${run(text, { style: 'Hyperlink' })}</w:hyperlink>`;
  };
  return { urls, link };
}

const header = (r, link) => [
  paragraph(run(r.name), 'Title'),
  paragraph(run(r.title, { bold: true })),
  paragraph([run(r.location), ...r.links.map(item => link(item.label, item.url))].join(SEPARATOR)),
  heading('Summary'),
  paragraph(run(r.summary)),
];

const experience = (r, link) => [
  heading('Experience'),
  ...r.experience.map(job =>
    [
      entry(`${run(`${job.role}, `)}${link(job.company, job.url)}`, muted(`${job.start} to ${job.end}`)),
      job.context ? paragraph(muted(job.context, { italic: true })) : '',
      bullets(job.bullets),
    ].join(''),
  ),
];

const projects = (r, link) => [
  heading('Projects'),
  ...r.projects.map(project =>
    [
      entry(`${run(project.name)}${muted(`, ${project.kind}`)}`, link(project.url.replace('https://', ''), project.url)),
      bullets(project.bullets),
    ].join(''),
  ),
];

const skills = r => [
  heading('Skills'),
  ...r.skills.map(skill => paragraph(`${run(`${skill.group}: `, { bold: true })}${run(skill.items.join(', '))}`)),
];

const achievements = r => [
  heading('Achievements'),
  ...r.achievements.map(a => paragraph(`${run(`${a.title}, ${a.event} (${a.year}). `, { bold: true })}${run(a.detail)}`, 'ListBullet')),
];

const education = r => [
  heading('Education'),
  ...r.education.map(e => entry(`${run(`${e.degree}, `)}${muted(e.school)}`, muted(e.end))),
  ...r.leadership.map(l => paragraph(`${run('Leadership: ', { bold: true })}${run(`${l.role}, ${l.org}`)}`)),
];

export default function toDocx(r) {
  const { urls, link } = linkList();
  const body = [
    ...header(r, link),
    ...experience(r, link),
    ...projects(r, link),
    ...skills(r),
    ...achievements(r),
    ...education(r),
  ].join('');

  return zip({
    '[Content_Types].xml': parts.contentTypes,
    '_rels/.rels': parts.packageRels,
    'docProps/core.xml': parts.core(escape(r.name)),
    'word/document.xml': `${parts.documentOpen}${body}${parts.documentClose}`,
    'word/styles.xml': parts.styles,
    'word/numbering.xml': parts.numbering,
    'word/_rels/document.xml.rels': parts.documentRels(urls.map(escape)),
  });
}
