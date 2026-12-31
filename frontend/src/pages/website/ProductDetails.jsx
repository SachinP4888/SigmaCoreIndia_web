import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowRight, Check, Download } from "lucide-react";

import ProductCard, { PLACEHOLDER, fallback } from "../../components/website/ui/ProductCard";
import Loading from "../../components/common/Loading";
import NotFound from "./NotFound";
import { Seo, Section, CtaBand } from "../../components/website/ui/Blocks";
import useFetch from "../../hooks/useFetch";
import { getProductBySlug, getProducts } from "../../services/productService";

const files = { datasheet: "Datasheet", userManual: "User manual", installationGuide: "Installation guide", warranty: "Warranty", brochure: "Brochure", firmware: "Firmware" };

function ProductDetails() {
    const { slug } = useParams();
    const { data: product, loading, error } = useFetch(() => getProductBySlug(slug), slug);
    const { data: all } = useFetch(getProducts);
    const [picked, setPicked] = useState(0);

    useEffect(() => setPicked(0), [slug]);

    if (error === "Not found.") return <NotFound />;
    if (loading || !product || product.slug !== slug) return <Loading error={error} />;

    const images = product.gallery?.length ? product.gallery : [product.image || PLACEHOLDER];
    const specs = Object.entries(product.specifications || {});
    const downloads = Object.entries(product.downloads || {}).filter(([, url]) => url);
    const features = [...(product.smartFeatures || []), ...(product.compatibility || [])];
    const related = (all || []).filter((p) => p.id !== product.id).slice(0, 3);

    return (
        <>
            <Seo
                title={product.seo?.title || product.name}
                description={product.seo?.description || product.shortDescription || product.name}
            />
            <section className="product-top">
                <div className="wrap split">
                    <div>
                        <div className="product-stage">
                            <img src={images[picked] || images[0]} alt={product.name} onError={fallback} />
                        </div>
                        {images.length > 1 && (
                            <div className="thumbs">
                                {images.map((src, i) => (
                                    <button key={src} type="button" aria-label={`Picture ${i + 1}`} aria-pressed={i === picked} onClick={() => setPicked(i)}>
                                        <img src={src} alt="" onError={fallback} />
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                    <div>
                        <p className="crumbs"><Link to="/products">Products</Link> / {product.category}</p>
                        <h1>{product.name}</h1>
                        <p className="lead">{product.shortDescription}</p>
                        {product.longDescription && <p>{product.longDescription}</p>}
                        {[["Connectivity", product.connectivity], ["Control", product.control]].map(([title, list]) =>
                            list?.length > 0 && (
                                <div key={title}>
                                    <h2 className="label">{title}</h2>
                                    <ul className="tags">{list.map((t) => <li key={t}>{t}</li>)}</ul>
                                </div>
                            ))}
                        <div className="actions">
                            <Link to={`/contact?product=${product.slug}`} className="button primary">Request a quote <ArrowRight size={18} /></Link>
                            {product.downloads?.datasheet && <a href={product.downloads.datasheet} className="button outline" download><Download size={18} /> Datasheet</a>}
                        </div>
                    </div>
                </div>
            </section>

            {features.length > 0 && (
                <Section tone="tint" title="Features and compatibility">
                    <ul className="feature-pills">{features.map((f) => <li key={f}><Check size={17} /> {f}</li>)}</ul>
                </Section>
            )}
            {specs.length > 0 && (
                <Section title="Specifications">
                    <dl className="specs">{specs.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
                </Section>
            )}
            {downloads.length > 0 && (
                <Section tone="tint" title="Documents">
                    <div className="actions center-row">
                        {downloads.map(([k, url]) => <a key={k} href={url} className="button outline" download><Download size={18} /> {files[k] || k}</a>)}
                    </div>
                </Section>
            )}
            {related.length > 0 && (
                <Section title="You may also like">
                    <div className="grid cols-3">{related.map((p) => <ProductCard key={p.id} product={p} />)}</div>
                </Section>
            )}
            <CtaBand title={`Interested in the ${product.name}?`} />
        </>
    );
}

export default ProductDetails;
