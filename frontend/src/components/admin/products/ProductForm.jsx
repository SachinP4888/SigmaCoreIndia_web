import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    Upload,
    Image as ImageIcon,
    Save,
    X,
} from "lucide-react";

import DynamicFieldList from "./DynamicFieldList";

import {
    createProduct,
    updateProduct,
} from "../../../services/productService";
import { uploadFile } from "../../../services/api";

function ProductForm({
    mode = "add",
    product = null,
    onSuccess,
}) {

    const navigate = useNavigate();

    const isEditMode = mode === "edit";

    /* ==========================================================
       Basic Information
    ========================================================== */

    const [formData, setFormData] = useState({
        name: "",
        slug: "",
        category: "",
        series: "",
        status: "Active",
        shortDescription: "",
        description: "",
    });


    /* ==========================================================
       Images
    ========================================================== */

    const [previewImages, setPreviewImages] = useState([]);


    /* ==========================================================
       Dynamic Lists
    ========================================================== */

    const [specifications, setSpecifications] = useState([
        {
            key: "",
            value: "",
        },
    ]);

    const [connectivity, setConnectivity] = useState([
        {
            key: "",
            value: "",
        },
    ]);

    const [controlMethods, setControlMethods] = useState([
        {
            key: "",
            value: "",
        },
    ]);

    const [smartFeatures, setSmartFeatures] = useState([
        {
            key: "",
            value: "",
        },
    ]);

    const [compatibility, setCompatibility] = useState([
        {
            key: "",
            value: "",
        },
    ]);


    /* ==========================================================
       SEO
    ========================================================== */

    const [seoData, setSeoData] = useState({
        title: "",
        description: "",
        keywords: "",
    });


    /* ==========================================================
       Documents
    ========================================================== */

    const [documents, setDocuments] = useState({
        brochure: null,
        userManual: null,
        firmware: null,
    });


    /* ==========================================================
       Form State
    ========================================================== */

    const [isSubmitting, setIsSubmitting] = useState(false);

    const [errorMessage, setErrorMessage] = useState("");


    /* ==========================================================
       Convert Array Data To Dynamic Fields
    ========================================================== */

    const arrayToFields = (items = []) => {

        if (!Array.isArray(items) || items.length === 0) {

            return [
                {
                    key: "",
                    value: "",
                },
            ];

        }

        return items.map((item) => {

            if (
                typeof item === "object" &&
                item !== null
            ) {

                return {
                    key: item.key || "",
                    value: item.value || "",
                };

            }

            return {
                key: item,
                value: "",
            };

        });

    };


    /* ==========================================================
       Specifications Object To Dynamic Fields
    ========================================================== */

    const specificationsToFields = (specs = {}) => {

        if (
            !specs ||
            typeof specs !== "object" ||
            Array.isArray(specs)
        ) {

            return [
                {
                    key: "",
                    value: "",
                },
            ];

        }

        const entries = Object.entries(specs);

        if (entries.length === 0) {

            return [
                {
                    key: "",
                    value: "",
                },
            ];

        }

        return entries.map(
            ([key, value]) => ({
                key,
                value: String(value ?? ""),
            })
        );

    };


    /* ==========================================================
       Load Existing Product For Edit
    ========================================================== */

    useEffect(() => {

        if (!isEditMode || !product) {

            return;

        }

        setFormData({

            name: product.name || "",

            slug: product.slug || "",

            category: product.category || "",

            series: product.series || "",

            status:
                product.status === "active"
                    ? "Active"
                    : product.status === "draft"
                        ? "Draft"
                        : product.status || "Active",

            shortDescription:
                product.shortDescription || "",

            description:
                product.description ||
                product.longDescription ||
                "",

        });


        /* ------------------------------------------
           Specifications
        ------------------------------------------ */

        setSpecifications(
            specificationsToFields(
                product.specifications
            )
        );


        /* ------------------------------------------
           Connectivity
        ------------------------------------------ */

        setConnectivity(
            arrayToFields(
                product.connectivity
            )
        );


        /* ------------------------------------------
           Control Methods
        ------------------------------------------ */

        setControlMethods(
            arrayToFields(
                product.control ||
                product.controlMethods
            )
        );


        /* ------------------------------------------
           Smart Features
        ------------------------------------------ */

        setSmartFeatures(
            arrayToFields(
                product.smartFeatures
            )
        );


        /* ------------------------------------------
           Compatibility
        ------------------------------------------ */

        setCompatibility(
            arrayToFields(
                product.compatibility
            )
        );


        /* ------------------------------------------
           SEO
        ------------------------------------------ */

        setSeoData({

            title:
                product.seo?.title ||
                "",

            description:
                product.seo?.description ||
                "",

            keywords:
                Array.isArray(
                    product.seo?.keywords
                )
                    ? product.seo.keywords.join(", ")
                    : product.seo?.keywords || "",

        });


        /* ------------------------------------------
           Existing Product Image
        ------------------------------------------ */

        const existingGallery =
            Array.isArray(product.gallery)
                ? product.gallery
                : product.image
                    ? [product.image]
                    : [];

        setPreviewImages(

            existingGallery.map(
                (image) => ({
                    file: null,
                    url: image,
                    existing: true,
                })
            )

        );

    }, [
        isEditMode,
        product,
    ]);


    /* ==========================================================
       Input Change
    ========================================================== */

    const handleChange = (e) => {

        const {
            name,
            value,
        } = e.target;


        /* ------------------------------------------
           Automatically Generate Slug
        ------------------------------------------ */

        if (name === "name") {

            setFormData(
                (previous) => ({

                    ...previous,

                    name: value,

                    slug:
                        previous.slug === "" ||
                        previous.slug ===
                        previous.name
                            .toLowerCase()
                            .replace(/\s+/g, "-")
                            .replace(/[^\w-]+/g, "")
                            ? value
                                .toLowerCase()
                                .trim()
                                .replace(/\s+/g, "-")
                                .replace(/[^\w-]+/g, "")
                            : previous.slug,

                })
            );

            return;

        }


        setFormData(
            (previous) => ({

                ...previous,

                [name]: value,

            })
        );

    };


    /* ==========================================================
       SEO Change
    ========================================================== */

    const handleSeoChange = (e) => {

        const {
            name,
            value,
        } = e.target;

        setSeoData(
            (previous) => ({

                ...previous,

                [name]: value,

            })
        );

    };


    /* ==========================================================
       Image Upload
    ========================================================== */

    const handleImageUpload = (e) => {

        const files =
            Array.from(
                e.target.files || []
            );


        if (files.length === 0) {

            return;

        }


        /* ------------------------------------------
           Clean only newly created object URLs
        ------------------------------------------ */

        previewImages.forEach(
            (image) => {

                if (
                    !image.existing &&
                    image.url
                ) {

                    URL.revokeObjectURL(
                        image.url
                    );

                }

            }
        );


        const previews =
            files.map(
                (file) => ({

                    file,

                    url:
                        URL.createObjectURL(
                            file
                        ),

                    existing: false,

                })
            );


        setPreviewImages(
            previews
        );

    };


    /* ==========================================================
       Document Change
    ========================================================== */

    const handleDocumentChange = (
        e,
        documentName
    ) => {

        const file =
            e.target.files?.[0] || null;

        setDocuments(
            (previous) => ({

                ...previous,

                [documentName]: file,

            })
        );

    };


    /* ==========================================================
       Convert Dynamic Fields To Array
    ========================================================== */

    const fieldsToArray = (
        fields = []
    ) => {

        return fields

            .map(
                (item) =>
                    item.value?.trim() ||
                    item.key?.trim() ||
                    ""
            )

            .filter(Boolean);

    };


    /* ==========================================================
       Convert Specification Fields To Object
    ========================================================== */

    const fieldsToSpecifications = (
        fields = []
    ) => {

        const result = {};

        fields.forEach(
            (item) => {

                const key =
                    item.key?.trim();

                const value =
                    item.value?.trim();

                if (
                    key &&
                    value
                ) {

                    result[key] = value;

                }

            }
        );

        return result;

    };


    /* ==========================================================
       Validation
    ========================================================== */

    const validateForm = () => {

        if (
            !formData.name.trim()
        ) {

            return "Product name is required.";

        }


        if (
            !formData.slug.trim()
        ) {

            return "Product slug is required.";

        }


        if (
            !formData.category
        ) {

            return "Please select a product category.";

        }


        return null;

    };


    /* ==========================================================
       Prepare Product
    ========================================================== */

    const buildProductData = () => {

        const uploadedImages =
            previewImages
                .filter(
                    (image) =>
                        !image.existing &&
                        image.file
                );


        const existingImages =
            previewImages
                .filter(
                    (image) =>
                        image.existing
                )
                .map(
                    (image) =>
                        image.url
                );



        const gallery =
            existingImages.length > 0
                ? existingImages
                : product?.gallery || [];


        const mainImage =
            gallery[0] ||
            product?.image ||
            "/images/products/placeholder.svg";


        return {

            name:
                formData.name.trim(),

            slug:
                formData.slug.trim(),

            category:
                formData.category,

            series:
                formData.series.trim(),

            status:
                formData.status.toLowerCase(),

            shortDescription:
                formData.shortDescription.trim(),

            longDescription:
                formData.description.trim(),

            description:
                formData.description.trim(),

            image:
                mainImage,

            gallery,

            specifications:
                fieldsToSpecifications(
                    specifications
                ),

            connectivity:
                fieldsToArray(
                    connectivity
                ),

            control:
                fieldsToArray(
                    controlMethods
                ),

            smartFeatures:
                fieldsToArray(
                    smartFeatures
                ),

            compatibility:
                fieldsToArray(
                    compatibility
                ),

            seo: {

                title:
                    seoData.title.trim(),

                description:
                    seoData.description.trim(),

                keywords:
                    seoData.keywords
                        .split(",")
                        .map(
                            (keyword) =>
                                keyword.trim()
                        )
                        .filter(Boolean),

            },

            /*
             * Keep existing product properties
             * such as model, modules, rating,
             * featured, downloads, etc.
             */

            ...(product || {}),

            /*
             * Form values must override
             * existing values.
             */

            name:
                formData.name.trim(),

            slug:
                formData.slug.trim(),

            category:
                formData.category,

            series:
                formData.series.trim(),

            status:
                formData.status.toLowerCase(),

            shortDescription:
                formData.shortDescription.trim(),

            longDescription:
                formData.description.trim(),

            description:
                formData.description.trim(),

            image:
                mainImage,

            gallery,

            specifications:
                fieldsToSpecifications(
                    specifications
                ),

            connectivity:
                fieldsToArray(
                    connectivity
                ),

            control:
                fieldsToArray(
                    controlMethods
                ),

            smartFeatures:
                fieldsToArray(
                    smartFeatures
                ),

            compatibility:
                fieldsToArray(
                    compatibility
                ),

            seo: {

                title:
                    seoData.title.trim(),

                description:
                    seoData.description.trim(),

                keywords:
                    seoData.keywords
                        .split(",")
                        .map(
                            (keyword) =>
                                keyword.trim()
                        )
                        .filter(Boolean),

            },

            /*
             * Keep track of uploaded files
             * for the future backend upload.
             */

            _pendingImages:
                uploadedImages,

            _pendingDocuments:
                documents,

        };

    };


    /* ==========================================================
       Submit / Update
    ========================================================== */

    const handleSubmit = async (e) => {

        e.preventDefault();


        /* ------------------------------------------
           Validate
        ------------------------------------------ */

        const validationError =
            validateForm();


        if (validationError) {

            setErrorMessage(
                validationError
            );

            window.scrollTo({
                top: 0,
                behavior: "smooth",
            });

            return;

        }


        setErrorMessage("");


        /* ------------------------------------------
           Confirmation
        ------------------------------------------ */

        const actionText =
            isEditMode
                ? "update this product"
                : "create this product";


        const confirmed =
            window.confirm(
                `Are you sure you want to ${actionText}?`
            );


        if (!confirmed) {

            return;

        }


        /* ------------------------------------------
           Saving
        ------------------------------------------ */

        try {

            setIsSubmitting(true);


            const { _pendingImages, _pendingDocuments, ...productData } =
                buildProductData();

            // send newly chosen files to the server, then save their addresses
            if (_pendingImages.length) {
                const added = await Promise.all(_pendingImages.map((image) => uploadFile(image.file)));
                const kept = previewImages.filter((image) => image.existing).map((image) => image.url);
                productData.gallery = [...added, ...kept];
                productData.image = productData.gallery[0];
            }

            const downloads = { ...(product?.downloads || {}) };
            for (const [name, file] of Object.entries(_pendingDocuments || {})) {
                if (file) downloads[name] = await uploadFile(file);
            }
            productData.downloads = downloads;


            let savedProduct;


            if (
                isEditMode &&
                product?.id
            ) {

                savedProduct =
                    await updateProduct(
                        product.id,
                        productData
                    );

            } else {

                savedProduct =
                    await createProduct(
                        productData
                    );

            }


            if (!savedProduct) {

                throw new Error(
                    "Unable to save product."
                );

            }


            /* ------------------------------------------
               Success
            ------------------------------------------ */

            if (onSuccess) {

                onSuccess(
                    savedProduct
                );

                return;

            }


            navigate(
                "/admin/products"
            );

        } catch (error) {

            console.error(
                "Product save error:",
                error
            );

            setErrorMessage(
                error.message
            );

            window.scrollTo({
                top: 0,
                behavior: "smooth",
            });

        } finally {

            setIsSubmitting(false);

        }

    };


    /* ==========================================================
       Cancel
    ========================================================== */

    const handleCancel = () => {

        const hasChanges =
            JSON.stringify(formData) !==
            JSON.stringify({
                name:
                    product?.name || "",
                slug:
                    product?.slug || "",
                category:
                    product?.category || "",
                series:
                    product?.series || "",
                status:
                    product?.status === "active"
                        ? "Active"
                        : product?.status === "draft"
                            ? "Draft"
                            : product?.status || "Active",
                shortDescription:
                    product?.shortDescription || "",
                description:
                    product?.description ||
                    product?.longDescription ||
                    "",
            });


        if (
            isEditMode &&
            hasChanges
        ) {

            const confirmed =
                window.confirm(
                    "You have unsaved changes. Are you sure you want to leave this page?"
                );


            if (!confirmed) {

                return;

            }

        }


        navigate(
            "/admin/products"
        );

    };


    return (

        <form
            className="product-form"
            onSubmit={handleSubmit}
        >

            {/* ==================================================
               Error Message
            ================================================== */}

            {errorMessage && (

                <div
                    role="alert"
                    style={{
                        padding: "14px 16px",
                        borderRadius: "12px",
                        background: "#fff1f2",
                        border: "1px solid #fecdd3",
                        color: "#be123c",
                        fontSize: "14px",
                        fontWeight: "500",
                    }}
                >

                    {errorMessage}

                </div>

            )}


            {/* ==================================================
               Basic Information
            ================================================== */}

            <div className="form-card">

                <h2>
                    Basic Information
                </h2>

                <div className="form-grid">

                    <div className="form-group">

                        <label>
                            Product Name
                        </label>

                        <input
                            type="text"
                            name="name"
                            placeholder="4 Module Smart Switch"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />

                    </div>


                    <div className="form-group">

                        <label>
                            Product Slug
                        </label>

                        <input
                            type="text"
                            name="slug"
                            placeholder="4-module-smart-switch"
                            value={formData.slug}
                            onChange={handleChange}
                            required
                        />

                    </div>


                    <div className="form-group">

                        <label>
                            Category
                        </label>

                        <select
                            name="category"
                            value={formData.category}
                            onChange={handleChange}
                            required
                        >

                            <option value="">
                                Select Category
                            </option>

                            <option value="Smart Switch">
                                Smart Switch
                            </option>

                            <option value="Smart Lighting">Smart Lighting</option>

                            <option value="Water Management">Water Management</option>

                            <option value="Touch Panel">
                                Touch Panel
                            </option>

                            <option value="Accessories">
                                Accessories
                            </option>

                        </select>

                    </div>


                    <div className="form-group">

                        <label>
                            Series
                        </label>

                        <input
                            type="text"
                            name="series"
                            placeholder="SigmaCore Smart Series"
                            value={formData.series}
                            onChange={handleChange}
                        />

                    </div>


                    <div className="form-group">

                        <label>
                            Status
                        </label>

                        <select
                            name="status"
                            value={formData.status}
                            onChange={handleChange}
                        >

                            <option value="Active">
                                Active
                            </option>

                            <option value="Draft">
                                Draft
                            </option>

                        </select>

                    </div>

                </div>

            </div>


            {/* ==================================================
               Description
            ================================================== */}

            <div className="form-card">

                <h2>
                    Description
                </h2>

                <div className="form-group">

                    <label>
                        Short Description
                    </label>

                    <textarea
                        rows="3"
                        name="shortDescription"
                        placeholder="Short product overview..."
                        value={formData.shortDescription}
                        onChange={handleChange}
                    />

                </div>


                <div className="form-group">

                    <label>
                        Full Description
                    </label>

                    <textarea
                        rows="8"
                        name="description"
                        placeholder="Write complete product description..."
                        value={formData.description}
                        onChange={handleChange}
                    />

                </div>

            </div>


            {/* ==================================================
               Product Images
            ================================================== */}

            <div className="form-card">

                <h2>
                    Product Images
                </h2>

                <label className="image-upload-box">

                    <Upload
                        size={48}
                        strokeWidth={1.8}
                    />

                    <h3>
                        Upload Product Images
                    </h3>

                    <p>
                        Click to browse or drag & drop your
                        product images here
                    </p>

                    <span className="upload-note">
                        JPG • PNG • WEBP • Multiple images supported
                    </span>

                    <input
                        type="file"
                        accept="image/*"
                        multiple
                        hidden
                        onChange={handleImageUpload}
                    />

                </label>


                {previewImages.length > 0 ? (

                    <div className="image-preview-grid">

                        {previewImages.map(
                            (image, index) => (

                                <div
                                    key={`${image.url}-${index}`}
                                    className="preview-card"
                                    data-index={index + 1}
                                >

                                    <img
                                        src={image.url}
                                        alt={`Preview ${index + 1}`}
                                    />

                                </div>

                            )
                        )}

                    </div>

                ) : (

                    <div className="image-empty-state">

                        <ImageIcon
                            size={48}
                            strokeWidth={1.6}
                        />

                        <h4>
                            No Images Selected
                        </h4>

                        <p>
                            Uploaded images will appear here.
                        </p>

                    </div>

                )}

            </div>


            {/* ==================================================
               Specifications
            ================================================== */}

            <DynamicFieldList
                title="Specifications"
                fields={specifications}
                setFields={setSpecifications}
                placeholderKey="Specification"
                placeholderValue="Value"
            />


            {/* ==================================================
               Connectivity
            ================================================== */}

            <DynamicFieldList
                title="Connectivity"
                fields={connectivity}
                setFields={setConnectivity}
                placeholderKey="Connection Type"
                placeholderValue="Example: WiFi 2.4GHz"
            />


            {/* ==================================================
               Control Methods
            ================================================== */}

            <DynamicFieldList
                title="Control Methods"
                fields={controlMethods}
                setFields={setControlMethods}
                placeholderKey="Method"
                placeholderValue="Example: Mobile App"
            />


            {/* ==================================================
               Smart Features
            ================================================== */}

            <DynamicFieldList
                title="Smart Features"
                fields={smartFeatures}
                setFields={setSmartFeatures}
                placeholderKey="Feature"
                placeholderValue="Example: Timer & Scheduling"
            />


            {/* ==================================================
               Compatibility
            ================================================== */}

            <DynamicFieldList
                title="Compatibility"
                fields={compatibility}
                setFields={setCompatibility}
                placeholderKey="Platform"
                placeholderValue="Supported"
            />


            {/* ==================================================
               SEO Information
            ================================================== */}

            <div className="form-card">

                <h2>
                    SEO Information
                </h2>

                <div className="form-grid">

                    <div className="form-group full-width">

                        <label>
                            Meta Title
                        </label>

                        <input
                            type="text"
                            name="title"
                            placeholder="SEO Meta Title"
                            value={seoData.title}
                            onChange={handleSeoChange}
                        />

                    </div>


                    <div className="form-group full-width">

                        <label>
                            Meta Description
                        </label>

                        <textarea
                            rows="4"
                            name="description"
                            placeholder="SEO Meta Description"
                            value={seoData.description}
                            onChange={handleSeoChange}
                        />

                    </div>


                    <div className="form-group full-width">

                        <label>
                            Meta Keywords
                        </label>

                        <input
                            type="text"
                            name="keywords"
                            placeholder="smart switch, wifi switch, bluetooth switch"
                            value={seoData.keywords}
                            onChange={handleSeoChange}
                        />

                    </div>

                </div>

            </div>


            {/* ==================================================
               Product Documents
            ================================================== */}

            <div className="form-card">

                <h2>
                    Product Documents
                </h2>

                <div className="form-grid">

                    <div className="form-group">

                        <label>
                            Brochure (PDF)
                        </label>

                        <input
                            type="file"
                            accept=".pdf"
                            onChange={(e) =>
                                handleDocumentChange(
                                    e,
                                    "brochure"
                                )
                            }
                        />

                    </div>


                    <div className="form-group">

                        <label>
                            User Manual
                        </label>

                        <input
                            type="file"
                            accept=".pdf"
                            onChange={(e) =>
                                handleDocumentChange(
                                    e,
                                    "userManual"
                                )
                            }
                        />

                    </div>


                    <div className="form-group">

                        <label>
                            Firmware
                        </label>

                        <input
                            type="file"
                            onChange={(e) =>
                                handleDocumentChange(
                                    e,
                                    "firmware"
                                )
                            }
                        />

                    </div>

                </div>

            </div>


            {/* ==================================================
               FINAL ACTIONS
            ================================================== */}

            <div className="form-actions">

                <button
                    type="button"
                    className="product-filter-btn"
                    onClick={handleCancel}
                    disabled={isSubmitting}
                >

                    <X size={18} />

                    Cancel

                </button>


                <button
                    type="submit"
                    className="product-add-btn"
                    disabled={isSubmitting}
                >

                    <Save size={18} />

                    {isSubmitting
                        ? "Saving..."
                        : isEditMode
                            ? "Update Product"
                            : "Save Product"
                    }

                </button>

            </div>

        </form>

    );

}

export default ProductForm;