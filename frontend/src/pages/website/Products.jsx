import { useState } from "react";
import { Search } from "lucide-react";

import ProductCard from "../../components/website/ui/ProductCard";
import Loading from "../../components/common/Loading";
import { Seo, PageHero, Section, Faq, CtaBand } from "../../components/website/ui/Blocks";
import useFetch from "../../hooks/useFetch";
import { getProducts } from "../../services/productService";
import { faqs } from "../../data/content";

function Products() {
    const { data, loading, error } = useFetch(getProducts);
    const [category, setCategory] = useState("All");
    const [search, setSearch] = useState("");
    const products = data || [];
    const categories = ["All", ...new Set(products.map((p) => p.category))];
    const shown = products.filter(
        (p) =>
            (category === "All" || p.category === category) &&
            (p.name + " " + p.shortDescription).toLowerCase().includes(search.trim().toLowerCase())
    );

    return (
        <>
            <Seo
                title="Smart Switchboards, Lighting & Water Controllers"
                description="Explore SigmaCore India's retrofit feather-touch smart switchboards, intelligent bulbs, and automated water level indicators."
            />
            <PageHero
                eyebrow="Product Catalog"
                title="Smart Hardware Engineered for Everyday Living"
                text="Retrofit-ready touch switchboards, intelligent lighting, and water tank controllers—designed and manufactured in-house by SigmaCore India."
            />
            <Section>
                <div className="toolbar">
                    <div className="chips">
                        {categories.map((name) => (
                            <button
                                key={name}
                                type="button"
                                aria-pressed={name === category}
                                onClick={() => setCategory(name)}
                            >
                                {name}
                            </button>
                        ))}
                    </div>
                    <label className="search">
                        <Search size={18} />
                        <input
                            type="search"
                            placeholder="Search by product or feature..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </label>
                </div>

                {(loading || error) && <Loading error={error} />}
                {!loading && !error && !shown.length && (
                    <p className="empty">No matching products found. Try clearing your search or selecting another category.</p>
                )}

                <div className="grid cols-3">
                    {shown.map((p) => (
                        <ProductCard key={p.id} product={p} />
                    ))}
                </div>
            </Section>

            <Section tone="tint" eyebrow="Buying Guide" title="Frequently Asked Questions">
                <Faq items={faqs.slice(0, 4)} />
            </Section>

            <CtaBand
                title="Need Help Selecting the Right Modules?"
                text="Share your room switchboard sizes or floor plan, and our engineers will recommend the exact setup with pricing."
            />
        </>
    );
}

export default Products;
