import { useEffect, useState } from "react";
import {
    Plus,
    Trash2,
    Save,
    ChevronDown,
    ChevronUp,
} from "lucide-react";


const createEmptyFeature = () => ({

    icon: "",
    title: "",
    description: "",

});


const createEmptyFaq = () => ({

    question: "",
    answer: "",

});


const TechnologyForm = ({
    initialData,
    onSave,
    saving = false,
}) => {


    /* ==========================================================
       FORM STATE
    ========================================================== */

    const [formData, setFormData] =
        useState(initialData);


    const [openSections, setOpenSections] =
        useState({

            hero: true,

            connectivity: true,

            mobileApp: false,

            voiceAssistant: false,

            security: false,

            features: false,

            faq: false,

        });


    /* ==========================================================
       UPDATE FORM WHEN DATA CHANGES
    ========================================================== */

    useEffect(() => {

        setFormData(
            initialData
        );

    }, [
        initialData,
    ]);


    /* ==========================================================
       SECTION TOGGLE
    ========================================================== */

    const toggleSection = (
        section
    ) => {

        setOpenSections(
            (previous) => ({

                ...previous,

                [section]:
                    !previous[section],

            })
        );

    };


    /* ==========================================================
       SIMPLE VALUE CHANGE
    ========================================================== */

    const handleValueChange = (
        section,
        field,
        value
    ) => {

        setFormData(
            (previous) => ({

                ...previous,

                [section]: {

                    ...previous[section],

                    [field]: value,

                },

            })
        );

    };


    /* ==========================================================
       ARRAY CHANGE
    ========================================================== */

    const handleArrayChange = (
        section,
        field,
        index,
        key,
        value
    ) => {

        setFormData(
            (previous) => {

                const currentItems =
                    Array.isArray(
                        previous[section]?.[field]
                    )
                        ? [
                            ...previous[
                                section
                            ][field],
                        ]
                        : [];


                currentItems[index] = {

                    ...currentItems[index],

                    [key]: value,

                };


                return {

                    ...previous,

                    [section]: {

                        ...previous[section],

                        [field]:
                            currentItems,

                    },

                };

            }
        );

    };


    /* ==========================================================
       ADD ARRAY ITEM
    ========================================================== */

    const addFeature = (
        section,
        field
    ) => {

        setFormData(
            (previous) => {

                const currentItems =
                    Array.isArray(
                        previous[section]?.[field]
                    )
                        ? [
                            ...previous[
                                section
                            ][field],
                        ]
                        : [];


                currentItems.push(
                    createEmptyFeature()
                );


                return {

                    ...previous,

                    [section]: {

                        ...previous[section],

                        [field]:
                            currentItems,

                    },

                };

            }
        );

    };


    /* ==========================================================
       REMOVE ARRAY ITEM
    ========================================================== */

    const removeFeature = (
        section,
        field,
        index
    ) => {

        setFormData(
            (previous) => {

                const currentItems =
                    Array.isArray(
                        previous[section]?.[field]
                    )
                        ? [
                            ...previous[
                                section
                            ][field],
                        ]
                        : [];


                currentItems.splice(
                    index,
                    1
                );


                return {

                    ...previous,

                    [section]: {

                        ...previous[section],

                        [field]:
                            currentItems,

                    },

                };

            }
        );

    };


    /* ==========================================================
       FAQ CHANGE
    ========================================================== */

    const handleFaqChange = (
        index,
        field,
        value
    ) => {

        setFormData(
            (previous) => {

                const faq = [
                    ...previous.faq,
                ];


                faq[index] = {

                    ...faq[index],

                    [field]: value,

                };


                return {

                    ...previous,

                    faq,

                };

            }
        );

    };


    /* ==========================================================
       ADD FAQ
    ========================================================== */

    const addFaq = () => {

        setFormData(
            (previous) => ({

                ...previous,

                faq: [

                    ...(previous.faq || []),

                    createEmptyFaq(),

                ],

            })
        );

    };


    /* ==========================================================
       REMOVE FAQ
    ========================================================== */

    const removeFaq = (
        index
    ) => {

        setFormData(
            (previous) => ({

                ...previous,

                faq:
                    previous.faq.filter(
                        (_, itemIndex) =>
                            itemIndex !== index
                    ),

            })
        );

    };


    /* ==========================================================
       SUBMIT
    ========================================================== */

    const handleSubmit = (
        e
    ) => {

        e.preventDefault();


        onSave(
            formData
        );

    };


    /* ==========================================================
       FEATURE SECTION
    ========================================================== */

    const renderFeatureSection = (
        section,
        title,
        description,
        field = "features"
    ) => {

        const items =
            formData[
                section
            ]?.[field] || [];


        const isOpen =
            openSections[
                section
            ];


        return (

            <div className="technology-form-card">

                <button
                    type="button"
                    className="technology-section-header"
                    onClick={() =>
                        toggleSection(
                            section
                        )
                    }
                >

                    <div>

                        <h2>
                            {title}
                        </h2>

                        <p>
                            {description}
                        </p>

                    </div>

                    {isOpen ? (

                        <ChevronUp
                            size={20}
                        />

                    ) : (

                        <ChevronDown
                            size={20}
                        />

                    )}

                </button>


                {isOpen && (

                    <div className="technology-section-body">

                        <div className="technology-items">

                            {items.map(
                                (
                                    item,
                                    index
                                ) => (

                                    <div
                                        key={index}
                                        className="technology-item"
                                    >

                                        <div className="technology-item-grid">

                                            <div className="technology-form-group">

                                                <label>
                                                    Icon
                                                </label>

                                                <input
                                                    type="text"
                                                    value={
                                                        item.icon ||
                                                        ""
                                                    }
                                                    onChange={(
                                                        e
                                                    ) =>
                                                        handleArrayChange(
                                                            section,
                                                            field,
                                                            index,
                                                            "icon",
                                                            e.target.value
                                                        )
                                                    }
                                                    placeholder="wifi"
                                                />

                                            </div>


                                            <div className="technology-form-group">

                                                <label>
                                                    Title
                                                </label>

                                                <input
                                                    type="text"
                                                    value={
                                                        item.title ||
                                                        ""
                                                    }
                                                    onChange={(
                                                        e
                                                    ) =>
                                                        handleArrayChange(
                                                            section,
                                                            field,
                                                            index,
                                                            "title",
                                                            e.target.value
                                                        )
                                                    }
                                                    placeholder="Feature title"
                                                />

                                            </div>


                                            <div className="technology-form-group full-width">

                                                <label>
                                                    Description
                                                </label>

                                                <textarea
                                                    rows="3"
                                                    value={
                                                        item.description ||
                                                        ""
                                                    }
                                                    onChange={(
                                                        e
                                                    ) =>
                                                        handleArrayChange(
                                                            section,
                                                            field,
                                                            index,
                                                            "description",
                                                            e.target.value
                                                        )
                                                    }
                                                    placeholder="Feature description"
                                                />

                                            </div>

                                        </div>


                                        <button
                                            type="button"
                                            className="technology-delete-btn"
                                            onClick={() =>
                                                removeFeature(
                                                    section,
                                                    field,
                                                    index
                                                )
                                            }
                                        >

                                            <Trash2
                                                size={16}
                                            />

                                            Remove

                                        </button>

                                    </div>

                                )
                            )}

                        </div>


                        <button
                            type="button"
                            className="technology-add-btn"
                            onClick={() =>
                                addFeature(
                                    section,
                                    field
                                )
                            }
                        >

                            <Plus
                                size={17}
                            />

                            Add Feature

                        </button>

                    </div>

                )}

            </div>

        );

    };


    /* ==========================================================
       RENDER
    ========================================================== */

    return (

        <form
            className="technology-form"
            onSubmit={
                handleSubmit
            }
        >

            {/* ==================================================
               HERO
            ================================================== */}

            <div className="technology-form-card">

                <button
                    type="button"
                    className="technology-section-header"
                    onClick={() =>
                        toggleSection(
                            "hero"
                        )
                    }
                >

                    <div>

                        <h2>
                            Hero Section
                        </h2>

                        <p>
                            Manage the main Technology page
                            introduction.
                        </p>

                    </div>

                    {openSections.hero ? (
                        <ChevronUp size={20} />
                    ) : (
                        <ChevronDown size={20} />
                    )}

                </button>


                {openSections.hero && (

                    <div className="technology-section-body">

                        <div className="technology-form-grid">

                            <div className="technology-form-group">

                                <label>
                                    Tag
                                </label>

                                <input
                                    type="text"
                                    value={
                                        formData.hero?.tag ||
                                        ""
                                    }
                                    onChange={(e) =>
                                        handleValueChange(
                                            "hero",
                                            "tag",
                                            e.target.value
                                        )
                                    }
                                />

                            </div>


                            <div className="technology-form-group">

                                <label>
                                    Card Title
                                </label>

                                <input
                                    type="text"
                                    value={
                                        formData.hero?.cardTitle ||
                                        ""
                                    }
                                    onChange={(e) =>
                                        handleValueChange(
                                            "hero",
                                            "cardTitle",
                                            e.target.value
                                        )
                                    }
                                />

                            </div>


                            <div className="technology-form-group full-width">

                                <label>
                                    Title
                                </label>

                                <input
                                    type="text"
                                    value={
                                        formData.hero?.title ||
                                        ""
                                    }
                                    onChange={(e) =>
                                        handleValueChange(
                                            "hero",
                                            "title",
                                            e.target.value
                                        )
                                    }
                                />

                            </div>


                            <div className="technology-form-group full-width">

                                <label>
                                    Description
                                </label>

                                <textarea
                                    rows="4"
                                    value={
                                        formData.hero?.description ||
                                        ""
                                    }
                                    onChange={(e) =>
                                        handleValueChange(
                                            "hero",
                                            "description",
                                            e.target.value
                                        )
                                    }
                                />

                            </div>


                            <div className="technology-form-group">

                                <label>
                                    Primary Button
                                </label>

                                <input
                                    type="text"
                                    value={
                                        formData.hero?.primaryButton ||
                                        ""
                                    }
                                    onChange={(e) =>
                                        handleValueChange(
                                            "hero",
                                            "primaryButton",
                                            e.target.value
                                        )
                                    }
                                />

                            </div>


                            <div className="technology-form-group">

                                <label>
                                    Primary Button Link
                                </label>

                                <input
                                    type="text"
                                    value={
                                        formData.hero?.primaryButtonLink ||
                                        ""
                                    }
                                    onChange={(e) =>
                                        handleValueChange(
                                            "hero",
                                            "primaryButtonLink",
                                            e.target.value
                                        )
                                    }
                                />

                            </div>


                            <div className="technology-form-group">

                                <label>
                                    Secondary Button
                                </label>

                                <input
                                    type="text"
                                    value={
                                        formData.hero?.secondaryButton ||
                                        ""
                                    }
                                    onChange={(e) =>
                                        handleValueChange(
                                            "hero",
                                            "secondaryButton",
                                            e.target.value
                                        )
                                    }
                                />

                            </div>


                            <div className="technology-form-group">

                                <label>
                                    Secondary Button Link
                                </label>

                                <input
                                    type="text"
                                    value={
                                        formData.hero?.secondaryButtonLink ||
                                        ""
                                    }
                                    onChange={(e) =>
                                        handleValueChange(
                                            "hero",
                                            "secondaryButtonLink",
                                            e.target.value
                                        )
                                    }
                                />

                            </div>


                            <div className="technology-form-group">

                                <label>
                                    Card Description
                                </label>

                                <textarea
                                    rows="3"
                                    value={
                                        formData.hero?.cardDescription ||
                                        ""
                                    }
                                    onChange={(e) =>
                                        handleValueChange(
                                            "hero",
                                            "cardDescription",
                                            e.target.value
                                        )
                                    }
                                />

                            </div>

                        </div>

                    </div>

                )}

            </div>


            {/* ==================================================
               CONNECTIVITY
            ================================================== */}

            {renderFeatureSection(
                "connectivity",
                "Connectivity",
                "Manage WiFi, Bluetooth, Cloud and connectivity features."
            )}


            {/* ==================================================
               MOBILE APP
            ================================================== */}

            {renderFeatureSection(
                "mobileApp",
                "Mobile App",
                "Manage mobile application features."
            )}


            {/* ==================================================
               VOICE ASSISTANT
            ================================================== */}

            {renderFeatureSection(
                "voiceAssistant",
                "Voice Assistant",
                "Manage Alexa, Google Assistant and voice control features."
            )}


            {/* ==================================================
               SECURITY
            ================================================== */}

            {renderFeatureSection(
                "security",
                "Security",
                "Manage smart home security features."
            )}


            {/* ==================================================
               TECHNOLOGY FEATURES
            ================================================== */}

            {renderFeatureSection(
                "features",
                "Technology Features",
                "Manage the main technology benefits and features."
            )}


            {/* ==================================================
               FAQ
            ================================================== */}

            <div className="technology-form-card">

                <button
                    type="button"
                    className="technology-section-header"
                    onClick={() =>
                        toggleSection(
                            "faq"
                        )
                    }
                >

                    <div>

                        <h2>
                            Frequently Asked Questions
                        </h2>

                        <p>
                            Manage Technology page FAQs.
                        </p>

                    </div>

                    {openSections.faq ? (
                        <ChevronUp size={20} />
                    ) : (
                        <ChevronDown size={20} />
                    )}

                </button>


                {openSections.faq && (

                    <div className="technology-section-body">

                        <div className="technology-items">

                            {(formData.faq || []).map(
                                (
                                    item,
                                    index
                                ) => (

                                    <div
                                        key={index}
                                        className="technology-item"
                                    >

                                        <div className="technology-form-group">

                                            <label>
                                                Question
                                            </label>

                                            <input
                                                type="text"
                                                value={
                                                    item.question ||
                                                    ""
                                                }
                                                onChange={(e) =>
                                                    handleFaqChange(
                                                        index,
                                                        "question",
                                                        e.target.value
                                                    )
                                                }
                                                placeholder="Question"
                                            />

                                        </div>


                                        <div className="technology-form-group">

                                            <label>
                                                Answer
                                            </label>

                                            <textarea
                                                rows="4"
                                                value={
                                                    item.answer ||
                                                    ""
                                                }
                                                onChange={(e) =>
                                                    handleFaqChange(
                                                        index,
                                                        "answer",
                                                        e.target.value
                                                    )
                                                }
                                                placeholder="Answer"
                                            />

                                        </div>


                                        <button
                                            type="button"
                                            className="technology-delete-btn"
                                            onClick={() =>
                                                removeFaq(
                                                    index
                                                )
                                            }
                                        >

                                            <Trash2
                                                size={16}
                                            />

                                            Remove FAQ

                                        </button>

                                    </div>

                                )
                            )}

                        </div>


                        <button
                            type="button"
                            className="technology-add-btn"
                            onClick={addFaq}
                        >

                            <Plus
                                size={17}
                            />

                            Add FAQ

                        </button>

                    </div>

                )}

            </div>


            {/* ==================================================
               FINAL ACTIONS
            ================================================== */}

            <div className="technology-form-actions">

                <button
                    type="submit"
                    className="technology-save-btn"
                    disabled={saving}
                >

                    <Save
                        size={18}
                    />

                    {saving
                        ? "Saving..."
                        : "Save Technology Changes"
                    }

                </button>

            </div>

        </form>

    );

};


export default TechnologyForm;