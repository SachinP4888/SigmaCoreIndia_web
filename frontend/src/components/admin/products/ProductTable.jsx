import { useState } from "react";
import { Link } from "react-router-dom";

import {
    Eye,
    Pencil,
    Trash2,
    Wifi,
    Bluetooth
} from "lucide-react";

import DeleteProductModal from "./DeleteProductModal";

function ProductTable({ products, onDelete }) {

    const [deleteOpen, setDeleteOpen] = useState(false);

    const [selectedProduct, setSelectedProduct] = useState(null);

    const handleDeleteClick = (product) => {

        setSelectedProduct(product);

        setDeleteOpen(true);

    };

    const handleDelete = () => {

        onDelete?.(selectedProduct);

        setDeleteOpen(false);

    };

    return (

        <>

            <div className="product-table-wrapper">

                <table className="product-table">

                    <thead>

                        <tr>

                            <th>ID</th>

                            <th>Product</th>

                            <th>Category</th>

                            <th>Connectivity</th>

                            <th>Status</th>

                            <th>Actions</th>

                        </tr>

                    </thead>

                    <tbody>

                        {

                            products.map((product) => (

                                <tr key={product.id}>

                                    <td>

                                        #{product.id}

                                    </td>

                                    <td>

                                        <div className="product-info">

                                            <div className="product-image">

                                                <img
                                                    src={product.image}
                                                    alt={product.name}
                                                />

                                            </div>

                                            <div>

                                                <h4>

                                                    {product.name}

                                                </h4>

                                                <p>

                                                    {product.series}

                                                </p>

                                            </div>

                                        </div>

                                    </td>

                                    <td>

                                        {product.category}

                                    </td>

                                    <td>

                                        <div className="product-connectivity">

                                            <Wifi size={15} />

                                            <Bluetooth size={15} />

                                            <span>

                                                WiFi + BLE

                                            </span>

                                        </div>

                                    </td>

                                    <td>

                                        <span className="status-badge active">

                                            Active

                                        </span>

                                    </td>

                                    <td>

                                        <div className="table-actions">

                                            <Link

                                                to={`/admin/products/${product.id}`}

                                                className="action-btn view"

                                            >

                                                <Eye size={18} />

                                            </Link>

                                            <Link

                                                to={`/admin/products/edit/${product.id}`}

                                                className="action-btn edit"

                                            >

                                                <Pencil size={18} />

                                            </Link>

                                            <button

                                                type="button"

                                                className="action-btn delete"

                                                onClick={() => handleDeleteClick(product)}

                                            >

                                                <Trash2 size={18} />

                                            </button>

                                        </div>

                                    </td>

                                </tr>

                            ))

                        }

                    </tbody>

                </table>

            </div>

            <DeleteProductModal

                isOpen={deleteOpen}

                productName={selectedProduct?.name}

                onClose={() => setDeleteOpen(false)}

                onConfirm={handleDelete}

            />

        </>

    );

}

export default ProductTable;