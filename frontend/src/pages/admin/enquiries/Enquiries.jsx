import { Trash2 } from "lucide-react";

import useFetch from "../../../hooks/useFetch";
import Loading from "../../../components/common/Loading";
import { getEnquiries, setEnquiryStatus, deleteEnquiry } from "../../../services/enquiryService";
import "../../../styles/admin/enquiries.css";

function Enquiries() {
    const { data, loading, error, reload } = useFetch(getEnquiries);

    const run = async (action) => {
        await action.catch((e) => window.alert(e.message));
        reload();
    };

    if (!data) {
        return <Loading error={loading ? "" : error} />;
    }

    return (
        <section className="admin-enquiries">
            {!data.length && <p>No enquiries yet. Messages from the contact form appear here.</p>}

            {data.map((item) => (
                <article key={item.id} className="enquiry-card">
                    <header>
                        <div>
                            <h3>{item.subject || "Website enquiry"}</h3>
                            <p>
                                {item.name} · <a href={`mailto:${item.email}`}>{item.email}</a>
                                {item.phone && <> · <a href={`tel:${item.phone}`}>{item.phone}</a></>}
                                {" · "}
                                {new Date(item.createdAt).toLocaleString("en-IN")}
                            </p>
                        </div>
                        <select
                            aria-label="Status"
                            value={item.status}
                            onChange={(e) => run(setEnquiryStatus(item.id, e.target.value))}
                        >
                            <option value="new">New</option>
                            <option value="pending">Pending</option>
                            <option value="replied">Replied</option>
                        </select>
                        <button
                            type="button"
                            aria-label="Delete enquiry"
                            onClick={() => window.confirm("Delete this enquiry?") && run(deleteEnquiry(item.id))}
                        >
                            <Trash2 size={18} />
                        </button>
                    </header>
                    <p className="enquiry-message">{item.message}</p>
                </article>
            ))}
        </section>
    );
}

export default Enquiries;
