export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <p className="footer-name">Qi Zhang</p>
          <p>Foundation-model agents and AI for scientific discovery.</p>
        </div>
        <div className="footer-links" aria-label="Contact links">
          <a href="mailto:qi.zhang.agi@gmail.com">Email</a>
          <a href="https://github.com/QiRebecca" target="_blank" rel="noopener noreferrer">
            GitHub <span aria-hidden="true">↗</span>
          </a>
          <a href="/assets/pdf/Qi_Zhang_CV.pdf" target="_blank" rel="noopener noreferrer">
            CV <span aria-hidden="true">↗</span>
          </a>
        </div>
        <p className="footer-note">Last updated July 2026.</p>
      </div>
    </footer>
  );
}

