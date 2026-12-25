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
    const shown = products.filter((p) =>
        (category === "All" || p.category === category) &&
        `${p.name} ${p.shortDescription}`.toLowerCase().includes(search.trim().toLowerCase()));

    return (
        <>
            <Seo title="Products" description="Smart switch boards, smart bulbs and water level indicators from Sigma Core India." />
            <PageHero eyebrow="Products" title="Equipment that simplifies your day" text="Designed and manufactured by Sigma Core India for homes, offices and businesses." />
            <Section>
                <div className="toolbar">
                    <div className="chips">
                        {categories.map((name) => (
                            <button key={name} type="button" aria-pressed={name === category} onClick={() => setCategory(name)}>{name}</button>
                        ))}
                    </div>
                    <label className="search">
                        <Search size={18} />
                        <input type="search" placeholder="Search products" value={search} onChange={(e) => setSearch(e.target.value)} />
                    </label>
                </div>
                {(loading || error) && <Loading error={error} />}
                {!loading && !error && !shown.length && <p className="empty">No products match. Try another word or category.</p>}
                <div className="grid cols-3">
                    {shown.map((p) => <ProductCard key={p.id} product={p} />)}
                </div>
            </Section>
            <Section tone="tint" title="Common questions">
                <Faq items={faqs.slice(0, 4)} />
            </Section>
            <CtaBand title="Not sure which one you need?" />
        </>
    );
}

export default Products;
