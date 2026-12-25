import { Link, useParams } from "react-router-dom";
import useFetch from "../../../hooks/useFetch";
import Loading from "../../../components/common/Loading";
import { getProductById } from "../../../services/productService";

import {
    ArrowLeft,
    Pencil,
    Wifi,
    Smartphone,
    ShieldCheck,
    Package,
    IndianRupee,
    Layers,
    CheckCircle2,
    Download,
    Cpu
} from "lucide-react";

import "../../../styles/admin/products.css";

function ProductDetails() {

    const { id } = useParams();
    const { data, loading, error } = useFetch(() => getProductById(id), id);

    if (loading || !data) {
        return <Loading error={error} />;
    }

    const product = {
        ...data,
        price: data.price || "Not set",
        sku: data.model || "Not set",
        description: data.longDescription || data.description,
        specifications: Object.entries(data.specifications || {}).map(([title, value]) => ({ title, value })),
        connectivity: data.connectivity || [],
        control: data.control || [],
        features: data.smartFeatures || [],
        downloads: Object.values(data.downloads || {}).map((file) => file.split("/").pop()),
    };

    return (

        <section className="admin-products">

            {/* ==========================
                Page Header
            ========================== */}

            <div className="admin-page-header">

                <div>

                    <h1>

                        Product Details

                    </h1>

                    <p>

                        View complete information about this product.

                    </p>

                </div>

                <div
                    style={{
                        display: "flex",
                        gap: "12px"
                    }}
                >

                    <Link
                        to="/admin/products"
                        className="product-filter-btn"
                    >

                        <ArrowLeft size={18} />

                        Back

                    </Link>

                    <Link
                        to={`/admin/products/edit/${product.id}`}
                        className="product-add-btn"
                    >

                        <Pencil size={18} />

                        Edit Product

                    </Link>

                </div>

            </div>

            {/* ==========================
                Hero Card
            ========================== */}

            <div className="product-details-hero">

                <div className="product-hero-left">

                    <img

                        src={product.image}

                        alt={product.name}

                    />

                </div>

                <div className="product-hero-right">

                    <div className="hero-top">

                        <div>

                            <span className="product-category">

                                {product.category}

                            </span>

                            <h2>

                                {product.name}

                            </h2>

                            <p>

                                {product.series}

                            </p>

                        </div>

                        <span className="status-badge active">

                            {product.status}

                        </span>

                    </div>

                    <p className="hero-description">

                        {product.description}

                    </p>

                    <div className="product-summary-grid">

                        <div className="summary-card">

                            <IndianRupee size={20} />

                            <div>

                                <span>Price</span>

                                <h4>{product.price}</h4>

                            </div>

                        </div>

                        <div className="summary-card">

                            <Package size={20} />

                            <div>

                                <span>SKU</span>

                                <h4>{product.sku}</h4>

                            </div>

                        </div>

                        <div className="summary-card">

                            <Layers size={20} />

                            <div>

                                <span>Series</span>

                                <h4>{product.series}</h4>

                            </div>

                        </div>

                        <div className="summary-card">

                            <CheckCircle2 size={20} />

                            <div>

                                <span>Status</span>

                                <h4>{product.status}</h4>

                            </div>

                        </div>

                    </div>

                                        {/* ==========================
                        Specifications
                    ========================== */}

                    <div className="details-card">

                        <h3>

                            <Cpu size={20} />

                            Specifications

                        </h3>

                        <div className="specification-table">

                            {

                                product.specifications.map((item) => (

                                    <div
                                        key={item.title}
                                        className="specification-row"
                                    >

                                        <span>

                                            {item.title}

                                        </span>

                                        <strong>

                                            {item.value}

                                        </strong>

                                    </div>

                                ))

                            }

                        </div>

                    </div>

                    {/* ==========================
                        Connectivity
                    ========================== */}

                    <div className="details-card">

                        <h3>

                            <Wifi size={20} />

                            Connectivity

                        </h3>

                        <div className="feature-list">

                            {

                                product.connectivity.map((item) => (

                                    <div
                                        key={item}
                                        className="feature-chip"
                                    >

                                        <Wifi size={16} />

                                        {item}

                                    </div>

                                ))

                            }

                        </div>

                    </div>

                    {/* ==========================
                        Control Methods
                    ========================== */}

                    <div className="details-card">

                        <h3>

                            <Smartphone size={20} />

                            Control Methods

                        </h3>

                        <div className="feature-list">

                            {

                                product.control.map((item) => (

                                    <div
                                        key={item}
                                        className="feature-chip"
                                    >

                                        <Smartphone size={16} />

                                        {item}

                                    </div>

                                ))

                            }

                        </div>

                    </div>

                    {/* ==========================
                        Smart Features
                    ========================== */}

                    <div className="details-card">

                        <h3>

                            <ShieldCheck size={20} />

                            Smart Features

                        </h3>

                        <div className="feature-list">

                            {

                                product.features.map((item) => (

                                    <div
                                        key={item}
                                        className="feature-chip success"
                                    >

                                        <CheckCircle2 size={16} />

                                        {item}

                                    </div>

                                ))

                            }

                        </div>

                    </div>

                    {/* ==========================
                        Downloads
                    ========================== */}

                    <div className="details-card">

                        <h3>

                            <Download size={20} />

                            Downloads

                        </h3>

                        <div className="downloads-grid">

                            {

                                product.downloads.map((file) => (

                                    <div
                                        key={file}
                                        className="download-card"
                                    >

                                        <Download size={24} />

                                        <div>

                                            <h4>

                                                {file}

                                            </h4>

                                            <span>

                                                Click to Download

                                            </span>

                                        </div>

                                    </div>

                                ))

                            }

                        </div>

                    </div>

                </div>

            </div>

        </section>

    );

}

export default ProductDetails;