import { Link } from "react-router-dom";
import { Download, FileText, ArrowRight } from "lucide-react";

import Loading from "../../components/common/Loading";
import { Seo, PageHero, Section, CtaBand } from "../../components/website/ui/Blocks";
import useFetch from "../../hooks/useFetch";
import { getDownloads } from "../../services/downloadService";

function Downloads() {
    const { data, loading, error } = useFetch(getDownloads);
    const items = (data || []).filter((d) => d.file);

    return (
        <>
            <Seo
                title="Manuals, Wiring Diagrams & App Downloads"
                description="Download official installation manuals, technical datasheets, and companion apps for SigmaCore India smart devices."
            />
            <PageHero
                eyebrow="Resource Center"
                title="Manuals, Datasheets & Official Downloads"
                text="Everything homeowners, electricians, and project engineers need—wiring guides, product specifications, and companion software."
            />

            <Section>
                {(loading || error) && <Loading error={error} />}
                {!loading && !error && !items.length && (
                    <div className="empty">
                        <FileText size={40} />
                        <h2>Looking for a Wiring Guide or Datasheet?</h2>
                        <p>Tell us your product model and our support team will send the latest manual right away.</p>
                        <Link to="/contact" className="button primary">
                            Request Technical Document <ArrowRight size={17} />
                        </Link>
                    </div>
                )}

                <div className="grid cols-3">
                    {items.map((d) => (
                        <article key={d.id} className="card">
                            <span className="icon-box">
                                <FileText />
                            </span>
                            <h3>{d.title}</h3>
                            <p>{d.description}</p>
                            <p className="meta">
                                {[d.type, d.version && "v" + d.version, d.fileSize].filter(Boolean).join(" · ")}
                            </p>
                            <a href={d.file} className="more" download>
                                Download File <Download size={17} />
                            </a>
                        </article>
                    ))}
                </div>
            </Section>

            <CtaBand
                title="Need a Custom Wiring Diagram or CAD Spec?"
                text="Reach out to our engineering team for project documentation and architect support."
            />
        </>
    );
}

export default Downloads;
