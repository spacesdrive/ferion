export interface NavLink {
  id: string;
  label: string;
}

// the page sections in reading order; Writing only shows when the blog has posts
export const LINKS_WITH_WRITING: NavLink[] = [
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'hackathons', label: 'Hackathons' },
  { id: 'blog', label: 'Writing' },
  { id: 'contact', label: 'Contact' },
];

export const LINKS_WITHOUT_WRITING = LINKS_WITH_WRITING.filter(link => link.id !== 'blog');

export const IDS_WITH_WRITING = ['hero', ...LINKS_WITH_WRITING.map(link => link.id)];
export const IDS_WITHOUT_WRITING = ['hero', ...LINKS_WITHOUT_WRITING.map(link => link.id)];
