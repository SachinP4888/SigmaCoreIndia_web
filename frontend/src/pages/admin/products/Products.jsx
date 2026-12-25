import { useMemo, useState } from "react";

import "../../../styles/admin/products.css";

import ProductToolbar from "../../../components/admin/products/ProductToolbar";
import ProductTable from "../../../components/admin/products/ProductTable";

import useFetch from "../../../hooks/useFetch";
import Loading from "../../../components/common/Loading";
import { getProducts, deleteProduct } from "../../../services/productService";

function Products() {

    const [search, setSearch] = useState("");

    const [category, setCategory] = useState("");

    const { data, loading, error, reload } = useFetch(getProducts);

    const products = useMemo(() => data || [], [data]);

    const filteredProducts = useMemo(() => {

        return products.filter((product) => {

            const matchSearch = product.name
                .toLowerCase()
                .includes(search.toLowerCase());

            const matchCategory =
                !category ||
                product.category === category;

            return matchSearch && matchCategory;

        });

    }, [products, search, category]);

    return (

        <section className="admin-products">

            <div className="admin-page-header">

                <div>

                    <h1>

                        Products

                    </h1>

                    <p>

                        Manage all SigmaCore India products.

                    </p>

                </div>

            </div>

            {(loading || error) && <Loading error={error} />}

            <ProductToolbar

                search={search}
                setSearch={setSearch}

                category={category}
                setCategory={setCategory}

            />

            <div className="admin-products-card">

                <ProductTable

                    products={filteredProducts}
                    onDelete={async (item) => {
                        await deleteProduct(item.id).catch((e) => window.alert(e.message));
                        reload();
                    }}

                />

            </div>

        </section>

    );

}

export default Products;