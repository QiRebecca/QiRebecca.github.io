type Publication = {
  year: string;
  venue: string;
  title: string;
  authors: string;
  status: string;
  links: { label: string; href: string }[];
};

export function PublicationList({ items }: { items: Publication[] }) {
  return (
    <div className="publication-list">
      {items.map((item) => (
        <article className="publication-entry" key={item.title}>
          <div className="publication-year">{item.year}</div>
          <div>
            <div className="publication-venue-row">
              <p className="publication-venue">{item.venue}</p>
              <span className="status">{item.status}</span>
            </div>
            <h3>{item.title}</h3>
            <p className="publication-authors">{item.authors}</p>
            {item.links.length ? (
              <div className="inline-links">
                {item.links.map((link) => (
                  <a
                    href={link.href}
                    key={link.label}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  >
                    {link.label}{link.href.startsWith("http") ? <span aria-hidden="true"> ↗</span> : null}
                  </a>
                ))}
              </div>
            ) : null}
          </div>
        </article>
      ))}
    </div>
  );
}

