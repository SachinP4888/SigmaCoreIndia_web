import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import "../../../styles/admin/products.css";

import ProductForm from "../../../components/admin/products/ProductForm";
import { getProductById } from "../../../services/productService";
import useFetch from "../../../hooks/useFetch";
import Loading from "../../../components/common/Loading";

function EditProduct() {

    const { id } = useParams();

    const navigate = useNavigate();

    const { data: product, loading, error } = useFetch(() => getProductById(id), id);

    if (loading) {
        return <Loading />;
    }

    /* ==========================================
       Product Not Found
    ========================================== */

    if (!product) {

        return (

            <section className="admin-products">

                <div className="admin-page-header">

                    <div>

                        <h1>

                            Product Not Found

                        </h1>

                        <p>

                            The product you are trying to edit
                            does not exist.

                        </p>

                    </div>

                    <Link
                        to="/admin/products"
                        className="product-filter-btn"
                    >

                        <ArrowLeft size={18} />

                        Back to Products

                    </Link>

                </div>

                <div className="admin-products-card">

                    <div className="form-card">

                        <h2>

                            Product Not Found

                        </h2>

                        <p>

                            No product was found with ID:{" "}

                            <strong>

                                {id}

                            </strong>

                        </p>

                    </div>

                </div>

            </section>

        );

    }

    /* ==========================================
       Edit Product
    ========================================== */

    return (

        <section className="admin-products">

            {/* ==========================================
                Header
            ========================================== */}

            <div className="admin-page-header">

                <div>

                    <h1>

                        Edit Product

                    </h1>

                    <p>

                        Update product information and save changes.

                    </p>

                </div>

                <Link
                    to="/admin/products"
                    className="product-filter-btn"
                >

                    <ArrowLeft size={18} />

                    Back

                </Link>

            </div>

            {/* ==========================================
                Form
            ========================================== */}

            <div className="admin-products-card">

                <ProductForm
                    mode="edit"
                    product={product}
                    onSuccess={() => navigate("/admin/products")}
                />

            </div>

        </section>

    );

}

export default EditProduct;