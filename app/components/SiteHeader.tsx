const navItems = [
  { label: "About", href: "/about/" },
  { label: "Research", href: "/research/" },
  { label: "Publications", href: "/publications/" },
  { label: "Projects", href: "/projects/" },
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="wordmark" href="/" aria-label="Qi Zhang home">
          <span aria-hidden="true">QZ</span>
          <span className="wordmark-name">Qi Zhang</span>
        </a>
        <nav className="desktop-nav" aria-label="Primary navigation">
          <ul>
            {navItems.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
            <li>
              <a
                href="/assets/pdf/Qi_Zhang_CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Qi Zhang's curriculum vitae as a PDF in a new tab"
              >
                CV <span className="external-mark" aria-hidden="true">↗</span>
              </a>
            </li>
          </ul>
        </nav>
        <details className="mobile-nav">
          <summary>Menu</summary>
          <nav aria-label="Mobile navigation">
            <ul>
              {navItems.map((item) => (
                <li key={item.href}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
              <li>
                <a
                  href="/assets/pdf/Qi_Zhang_CV.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  CV <span aria-hidden="true">↗</span>
                </a>
              </li>
            </ul>
          </nav>
        </details>
      </div>
    </header>
  );
}
