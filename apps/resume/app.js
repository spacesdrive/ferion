import toDocx from './docx/build.js';
import { toCsv, toJsonResume, toMarkdown, toText } from './formats.js';
import renderResume from './render.js';
import resume from './resume.js';

const FILE_NAME = 'Ujjwal_Kumar_Rai_Resume';
// written next to the page by the deploy workflow, printed from this same HTML
const PDF_PATH = `./${FILE_NAME}.pdf`;

const sheet = document.getElementById('resume');
sheet.innerHTML = renderResume(resume);

function save(content, extension, type) {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const link = Object.assign(document.createElement('a'), { href: url, download: `${FILE_NAME}.${extension}` });
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// the PDF comes from the deploy; when it is missing (a local preview), the browser's own Save as PDF does the same job
async function savePdf() {
  try {
    const response = await fetch(PDF_PATH, { method: 'HEAD' });
    if (!response.ok || !response.headers.get('content-type')?.includes('pdf')) throw new Error('no PDF on this host');
    const link = Object.assign(document.createElement('a'), { href: PDF_PATH, download: `${FILE_NAME}.pdf` });
    link.click();
  } catch {
    window.print();
  }
}

const ACTIONS = {
  pdf: savePdf,
  word: () => save(toDocx(resume), 'docx', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'),
  markdown: () => save(toMarkdown(resume), 'md', 'text/markdown;charset=utf-8'),
  text: () => save(toText(resume), 'txt', 'text/plain;charset=utf-8'),
  json: () => save(toJsonResume(resume), 'json', 'application/json'),
  csv: () => save(`﻿${toCsv(resume)}`, 'csv', 'text/csv;charset=utf-8'),
  print: () => window.print(),
};

const menu = document.getElementById('download-menu');

for (const button of document.querySelectorAll('[data-format]')) {
  button.addEventListener('click', () => {
    menu.open = false;
    ACTIONS[button.dataset.format]();
  });
}

// the menu closes on Escape and on any click outside it
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') menu.open = false;
});
document.addEventListener('click', event => {
  if (menu.open && !menu.contains(event.target)) menu.open = false;
});
