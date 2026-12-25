import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

export const PLACEHOLDER = "/images/products/placeholder.svg";

export const fallback = (event) => {
    event.target.onerror = null;
    event.target.src = PLACEHOLDER;
};

function ProductCard({ product }) {
    const tags = [...(product.connectivity || []), ...(product.control || [])].slice(0, 3);

    return (
        <Link to={`/products/${product.slug}`} className="product">
            <div className="product-shot">
                <img src={product.image || PLACEHOLDER} alt={product.name} onError={fallback} loading="lazy" />
            </div>
            <div className="product-body">
                <span className="eyebrow">{product.category}</span>
                <h3>{product.name}</h3>
                <p>{product.shortDescription}</p>
                <ul className="tags">
                    {tags.map((tag) => <li key={tag}>{tag}</li>)}
                </ul>
                <span className="more">View details <ArrowUpRight size={18} /></span>
            </div>
        </Link>
    );
}

export default ProductCard;
