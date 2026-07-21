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
              <a href="mailto:qi.zhang.agi@gmail.com" aria-label="Email Qi Zhang at qi.zhang.agi@gmail.com">
                Email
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
                <a href="mailto:qi.zhang.agi@gmail.com">qi.zhang.agi@gmail.com</a>
              </li>
            </ul>
          </nav>
        </details>
      </div>
    </header>
  );
}
