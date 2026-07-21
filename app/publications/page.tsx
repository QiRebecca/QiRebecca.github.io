import type { Metadata } from "next";
import { PageHeader } from "../components/PageHeader";
import { PublicationList } from "../components/PublicationList";
import { publications } from "../data";

export const metadata: Metadata = {
  title: "Publications",
  description:
    "Accepted papers, manuscripts under review, and work in preparation by Qi Zhang.",
  alternates: { canonical: "/publications/" },
};

export default function PublicationsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Publications"
        title="Research outputs by review status."
        introduction="Accepted workshop papers, manuscripts under review, and work in preparation are listed separately. Statuses follow verified publication and manuscript metadata."
      />
      <div className="container publication-sections">
        <section aria-labelledby="accepted-title">
          <div className="publication-section-header">
            <span>01</span>
            <div>
              <p className="eyebrow">Peer-reviewed</p>
              <h2 id="accepted-title">Accepted publications</h2>
            </div>
          </div>
          <p className="status-note status-note-accepted">
            Both accepted entries are workshop papers. They are not ICML or NeurIPS main-conference papers.
          </p>
          <PublicationList items={publications.accepted} />
        </section>

        <section aria-labelledby="review-title">
          <div className="publication-section-header">
            <span>02</span>
            <div>
              <p className="eyebrow">Current submissions</p>
              <h2 id="review-title">Manuscripts under review</h2>
            </div>
          </div>
          <p className="status-note">
            These manuscripts are submissions, not accepted publications. Author lists are omitted where review materials are anonymised.
          </p>
          <PublicationList items={publications.review} />
        </section>

        <section aria-labelledby="preparation-title">
          <div className="publication-section-header">
            <span>03</span>
            <div>
              <p className="eyebrow">Active research</p>
              <h2 id="preparation-title">Work in preparation</h2>
            </div>
          </div>
          <PublicationList items={publications.preparation} />
        </section>
      </div>
    </>
  );
}
