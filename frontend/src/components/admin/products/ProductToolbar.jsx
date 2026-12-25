import { Search, Plus } from "lucide-react";
import { Link } from "react-router-dom";

function ProductToolbar({

    search,
    setSearch,

    category,
    setCategory

}) {

    return (

        <div className="product-toolbar">

            {/* Left */}

            <div className="product-toolbar-left">

                <div className="product-search">

                    <Search size={18} />

                    <input
                        type="text"
                        placeholder="Search product..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />

                </div>

                <select

                    className="product-filter"

                    value={category}

                    onChange={(e) => setCategory(e.target.value)}

                >

                    <option value="">

                        All Categories

                    </option>

                    {["Smart Switch", "Smart Lighting", "Water Management", "Accessories"].map((name) => (
                        <option key={name} value={name}>
                            {name}
                        </option>
                    ))}

                </select>

            </div>

            {/* Right */}

            <div className="product-toolbar-right">

                

                <Link
                    to="/admin/products/add"
                    className="product-add-btn"
                >

                    <Plus size={18} />

                    Add Product

                </Link>

            </div>

        </div>

    );

}

export default ProductToolbar;