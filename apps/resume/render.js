// builds the resume sheet as plain, single-column HTML: real text, standard headings, nothing a parser can trip on

const escape = value =>
  String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);

const list = items => `<ul>${items.map(item => `<li>${escape(item)}</li>`).join('')}</ul>`;

const section = (title, body) => `<section><h2>${title}</h2>${body}</section>`;

function header(r) {
  const links = r.links.map(link => `<a href="${link.url}">${escape(link.label)}</a>`).join('<span aria-hidden="true"> · </span>');
  return `<header>
    <h1>${escape(r.name)}</h1>
    <p class="title">${escape(r.title)}</p>
    <p class="contact">${escape(r.location)}<span aria-hidden="true"> · </span><a href="mailto:${r.email}">${escape(r.email)}</a><span aria-hidden="true"> · </span>${links}</p>
  </header>`;
}

function experience(r) {
  return r.experience
    .map(
      job => `<article class="entry">
        <div class="row"><h3>${escape(job.role)}, <a href="${job.url}">${escape(job.company)}</a></h3><p class="when">${escape(job.start)} to ${escape(job.end)}</p></div>
        ${job.context ? `<p class="context">${escape(job.context)}</p>` : ''}
        ${list(job.bullets)}
      </article>`,
    )
    .join('');
}

function projects(r) {
  return r.projects
    .map(
      project => `<article class="entry">
        <div class="row"><h3>${escape(project.name)}<span class="kind">, ${escape(project.kind)}</span></h3><p class="when"><a href="${project.url}">${escape(project.url.replace('https://', ''))}</a></p></div>
        ${list(project.stack ? [...project.bullets, `Stack: ${project.stack}`] : project.bullets)}
      </article>`,
    )
    .join('');
}

const skills = r =>
  `<dl class="skills">${r.skills.map(s => `<div><dt>${escape(s.group)}</dt><dd>${escape(s.items.join(', '))}</dd></div>`).join('')}</dl>`;

const achievements = r =>
  `<ul>${r.achievements.map(a => `<li><strong>${escape(a.title)}, ${escape(a.event)} (${a.year}).</strong> ${escape(a.detail)}</li>`).join('')}</ul>`;

const education = r =>
  r.education
    .map(e => `<div class="row"><h3>${escape(e.degree)}, <span class="kind">${escape(e.school)}</span></h3><p class="when">${escape(e.end)}</p></div>`)
    .join('');

const leadership = r =>
  r.leadership.map(l => `<p class="extra"><strong>Leadership:</strong> ${escape(l.role)}, ${escape(l.org)}</p>`).join('');

export default function renderResume(r) {
  return [
    header(r),
    section('Summary', `<p>${escape(r.summary)}</p>`),
    section('Experience', experience(r)),
    section('Projects', projects(r)),
    section('Skills', skills(r)),
    section('Achievements', achievements(r)),
    section('Education', education(r) + leadership(r)),
  ].join('');
}
