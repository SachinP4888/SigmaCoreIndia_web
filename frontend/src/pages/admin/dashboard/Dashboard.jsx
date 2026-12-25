import "../../../styles/admin/dashboard.css";

import { Link } from "react-router-dom";
import { Package, Download, MessageSquare, Bell } from "lucide-react";

import useFetch from "../../../hooks/useFetch";
import Loading from "../../../components/common/Loading";
import { getProducts } from "../../../services/productService";
import { getDownloads } from "../../../services/downloadService";
import { getEnquiries } from "../../../services/enquiryService";

const loadAll = () => Promise.all([getProducts(), getDownloads(), getEnquiries()]);

function Dashboard() {
    const { data, loading, error } = useFetch(loadAll);

    if (loading || !data) {
        return <Loading error={error} />;
    }

    const [products, downloads, enquiries] = data;
    const cards = [
        { title: "Products", value: products.length, icon: Package },
        { title: "Downloads", value: downloads.length, icon: Download },
        { title: "Enquiries", value: enquiries.length, icon: MessageSquare },
        { title: "New enquiries", value: enquiries.filter((e) => e.status === "new").length, icon: Bell },
    ];

    return (
        <div className="admin-dashboard">
            <section className="dashboard-cards">
                {cards.map(({ title, value, icon: Icon }) => (
                    <div key={title} className="dashboard-card">
                        <div className="dashboard-card-icon">
                            <Icon size={26} />
                        </div>
                        <div className="dashboard-card-content">
                            <h2>{value}</h2>
                            <h4>{title}</h4>
                        </div>
                    </div>
                ))}
            </section>

            <section className="dashboard-section">
                <div className="dashboard-section-header">
                    <h2>Latest Enquiries</h2>
                    <Link to="/admin/enquiries" className="dashboard-view-all">
                        View All
                    </Link>
                </div>
                <div className="latest-enquiries">
                    {!enquiries.length && <p>No enquiries yet.</p>}
                    {enquiries.slice(0, 5).map((item) => (
                        <div key={item.id} className="latest-enquiry-item">
                            <div className="latest-enquiry-icon">
                                <MessageSquare size={20} />
                            </div>
                            <div className="latest-enquiry-content">
                                <h4>{item.name}</h4>
                                <p>{item.subject || item.message.slice(0, 60)}</p>
                            </div>
                            <span className={`enquiry-status ${item.status}`}>{item.status}</span>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}

export default Dashboard;
