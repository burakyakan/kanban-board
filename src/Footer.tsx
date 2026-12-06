function Footer() {
  return (
    <footer className="flex items-center justify-between gap-4 border-t bg-[#f9fafb] px-5 py-4 text-sm text-neutral-700 sm:px-8 lg:px-12">
      <p>© {new Date().getFullYear()} Burak Yakan · All your data is stored locally.</p>
      <nav className="flex items-center gap-2" aria-label="Footer links">
        <a
          href="https://github.com/burakyakan/kanban-board"
          target="_blank"
          rel="noreferrer"
          className="hover:text-neutral-950"
        >
          Source Code
        </a>
        <span aria-hidden="true">·</span>
        <a
          href="https://github.com/burakyakan"
          target="_blank"
          rel="noreferrer"
          className="hover:text-neutral-950"
        >
          GitHub
        </a>
        <span aria-hidden="true">·</span>
        <a
          href="https://linkedin.com/in/burakyakan"
          target="_blank"
          rel="noreferrer"
          className="hover:text-neutral-950"
        >
          LinkedIn
        </a>
        <span aria-hidden="true">·</span>
        <a
          href="mailto:burak@yakan.dev"
          target="_blank"
          rel="noreferrer"
          className="hover:text-neutral-950"
        >
          Email
        </a>
        <span aria-hidden="true">·</span>
        <a
          href="https://yakan.dev"
          target="_blank"
          rel="noreferrer"
          className="hover:text-neutral-950"
        >
          yakan.dev
        </a>
      </nav>
    </footer>
  );
}

export default Footer;