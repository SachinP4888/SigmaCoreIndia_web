import "../../../styles/admin/products.css";

import ProductForm from "../../../components/admin/products/ProductForm";

function AddProduct() {

    return (

        <section className="admin-products">

            {/* ==========================================
                Header
            ========================================== */}

            <div className="admin-page-header">

                <div>

                    <h1>

                        Add Product

                    </h1>

                    <p>

                        Create a new SigmaCore India product.

                    </p>

                </div>

            </div>

            {/* ==========================================
                Form
            ========================================== */}

            <div className="admin-products-card">

                <ProductForm />

            </div>

        </section>

    );

}

export default AddProduct;