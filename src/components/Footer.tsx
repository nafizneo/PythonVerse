import { Link } from 'react-router-dom';

const FOOTER_COLUMNS = [
  {
    heading: 'Curriculum',
    links: [
      { label: 'Python Fundamentals', to: '/learn/python-fundamentals' },
      { label: 'Intermediate Python', to: '/learn/python-intermediate' },
      { label: 'Advanced Python', to: '/learn/advanced-python' },
      { label: 'Computer Science', to: '/learn/computer-science' },
      { label: 'All 16 Learning Tracks', to: '/learn' },
    ],
  },
  {
    heading: 'Practice & Labs',
    links: [
      { label: 'Coding Challenges', to: '/practice/challenges' },
      { label: 'Quizzes & Checks', to: '/practice/quizzes' },
      { label: 'Role Assessments', to: '/practice/assessments' },
      { label: 'Python Playground', to: '/playground' },
      { label: 'Project Laboratory', to: '/projects' },
    ],
  },
  {
    heading: 'Domains & Encyclopedia',
    links: [
      { label: 'Scientific Python Center', to: '/science' },
      { label: 'AI & Machine Learning', to: '/ai' },
      { label: 'Data Science', to: '/data-science' },
      { label: 'Language Reference', to: '/docs/python-language' },
      { label: 'Python Internals', to: '/docs/python-internals' },
    ],
  },
  {
    heading: 'Resources & Account',
    links: [
      { label: 'Python Glossary', to: '/glossary' },
      { label: 'Creator & Contributors', to: '/people' },
      { label: 'Learning Roadmaps', to: '/roadmaps' },
      { label: 'Career Pathways', to: '/career' },
      { label: 'Community & Open Source', to: '/community' },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-[#E3E7EE] dark:border-[#1F2430] bg-[#F3F5F8]/70 dark:bg-[#0B0D12]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-10">
          <div className="sm:col-span-2 space-y-3.5">
            <Link
              to="/"
              className="font-display text-[17px] font-bold tracking-tight text-[#0B1120] dark:text-[#F4F5F7] inline-flex items-center gap-2.5 rounded"
            >
              <span
                aria-hidden="true"
                className="relative inline-flex items-center justify-center w-7 h-7 rounded-md bg-[#2563EB] text-white font-mono text-[11px] font-bold"
              >
                <span>Py</span>
                <span className="absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-xs bg-[#FACC15] border border-[#F3F5F8] dark:border-[#0B0D12]" />
              </span>
              <span>PythonVerse</span>
            </Link>
            <p className="text-sm text-[#475569] dark:text-[#A1A8B8] max-w-xs leading-relaxed">
              Everything Python. All in one place. Structured education from your first line of code to scientific computing and AI systems.
            </p>
            <div className="pt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#64748B] dark:text-[#737B8C]">
              <Link to="/dashboard" className="hover:text-[#0B1120] dark:hover:text-[#F4F5F7] transition-colors">
                Dashboard
              </Link>
              <span aria-hidden="true">·</span>
              <Link to="/admin" className="hover:text-[#0B1120] dark:hover:text-[#F4F5F7] transition-colors">
                CMS Architecture
              </Link>
              <span aria-hidden="true">·</span>
              <a
                href="https://docs.python.org/3/"
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#0B1120] dark:hover:text-[#F4F5F7] transition-colors"
              >
                Python.org Docs
              </a>
            </div>
          </div>

          {FOOTER_COLUMNS.map((col) => (
            <div key={col.heading} className="space-y-3">
              <h3 className="text-xs font-semibold tracking-wide text-[#0B1120] dark:text-[#F4F5F7]">
                {col.heading}
              </h3>
              <ul className="space-y-2.5 text-sm">
                {col.links.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-[#475569] dark:text-[#A1A8B8] hover:text-[#2563EB] dark:hover:text-[#FACC15] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 pt-6 border-t border-[#E3E7EE] dark:border-[#1F2430] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#64748B] dark:text-[#737B8C]">
          <p>© 2026 PythonVerse Educational Platform. Grounded in Python 3.12+ and official PSF references.</p>
          <div className="flex items-center gap-4">
            <Link to="/bookmarks" className="hover:text-[#0B1120] dark:hover:text-[#F4F5F7] transition-colors">
              Bookmarks
            </Link>
            <Link to="/profile" className="hover:text-[#0B1120] dark:hover:text-[#F4F5F7] transition-colors">
              Profile
            </Link>
            <Link to="/settings" className="hover:text-[#0B1120] dark:hover:text-[#F4F5F7] transition-colors">
              Settings
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
