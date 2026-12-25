import { Link } from "react-router-dom";
import { Download, FileText } from "lucide-react";

import Loading from "../../components/common/Loading";
import { Seo, PageHero, Section, CtaBand } from "../../components/website/ui/Blocks";
import useFetch from "../../hooks/useFetch";
import { getDownloads } from "../../services/downloadService";

function Downloads() {
    const { data, loading, error } = useFetch(getDownloads);
    const items = (data || []).filter((d) => d.file);

    return (
        <>
            <Seo title="Downloads" description="Manuals, datasheets and software for Sigma Core India products." />
            <PageHero eyebrow="Downloads" title="Manuals and resources" text="Product guides, datasheets and software in one place." />
            <Section>
                {(loading || error) && <Loading error={error} />}
                {!loading && !error && !items.length && (
                    <div className="empty">
                        <FileText size={40} />
                        <h2>Need a manual or datasheet?</h2>
                        <p>Tell us your product and we will send the document to you.</p>
                        <Link to="/contact" className="button primary">Request a document</Link>
                    </div>
                )}
                <div className="grid cols-3">
                    {items.map((d) => (
                        <article key={d.id} className="card">
                            <span className="icon-box"><FileText /></span>
                            <h3>{d.title}</h3>
                            <p>{d.description}</p>
                            <p className="meta">{[d.type, d.version && `v${d.version}`, d.fileSize].filter(Boolean).join(" · ")}</p>
                            <a href={d.file} className="more" download>Download <Download size={17} /></a>
                        </article>
                    ))}
                </div>
            </Section>
            <CtaBand title="Can't find what you need?" />
        </>
    );
}

export default Downloads;
