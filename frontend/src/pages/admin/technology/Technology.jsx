import { useEffect, useState } from "react";
import { Save, RefreshCw, AlertCircle } from "lucide-react";

import TechnologyForm from "../../../components/admin/technology/TechnologyForm";

import {
    getTechnology,
    updateTechnology,
    resetTechnology,
} from "../../../services/technologyService";

import "../../../styles/admin/technology.css";


const Technology = () => {

    const [technology, setTechnology] =
        useState(null);

    const [loading, setLoading] =
        useState(true);

    const [saving, setSaving] =
        useState(false);

    const [error, setError] =
        useState("");


    /* ==========================================================
       LOAD TECHNOLOGY
    ========================================================== */

    const loadTechnology = async () => {

        try {

            setLoading(true);
            setTechnology(await getTechnology());
            setError("");

        } catch (err) {

            setError(err.message);

        } finally {

            setLoading(false);

        }

    };


    useEffect(() => {

        loadTechnology();

    }, []);


    /* ==========================================================
       SAVE TECHNOLOGY
    ========================================================== */

    const handleSave = async (
        updatedData
    ) => {

        const confirmed =
            window.confirm(
                "Are you sure you want to save all Technology changes?"
            );


        if (!confirmed) {

            return false;

        }


        try {

            setSaving(true);

            const saved =
                await updateTechnology(
                    updatedData
                );

            setTechnology(
                saved
            );

            setError("");

            window.alert(
                "Technology content updated successfully."
            );

            return true;

        } catch (err) {

            console.error(
                "Failed to save technology:",
                err
            );

            setError(
                "Unable to save Technology changes."
            );

            return false;

        } finally {

            setSaving(false);

        }

    };


    /* ==========================================================
       RESET TECHNOLOGY
    ========================================================== */

    const handleReset = async () => {

        const confirmed =
            window.confirm(
                "Reset Technology content to the original default data?"
            );


        if (!confirmed) {

            return;

        }


        try {

            const reset =
                await resetTechnology();

            setTechnology(
                reset
            );

            setError("");

        } catch (err) {

            console.error(
                "Failed to reset technology:",
                err
            );

            setError(
                "Unable to reset Technology content."
            );

        }

    };


    /* ==========================================================
       LOADING
    ========================================================== */

    if (loading) {

        return (

            <section className="admin-technology">

                <div className="technology-loading">

                    <RefreshCw
                        size={28}
                        className="technology-loading-icon"
                    />

                    <p>
                        Loading Technology content...
                    </p>

                </div>

            </section>

        );

    }


    /* ==========================================================
       ERROR
    ========================================================== */

    if (!technology) {

        return (

            <section className="admin-technology">

                <div className="technology-error">

                    <AlertCircle
                        size={28}
                    />

                    <div>

                        <h2>
                            Technology content unavailable
                        </h2>

                        <p>
                            {error ||
                                "No Technology data is available."}
                        </p>

                    </div>

                    <button
                        type="button"
                        onClick={loadTechnology}
                        className="technology-secondary-btn"
                    >

                        <RefreshCw
                            size={17}
                        />

                        Retry

                    </button>

                </div>

            </section>

        );

    }


    /* ==========================================================
       RENDER
    ========================================================== */

    return (

        <section className="admin-technology">

            {/* ==================================================
               HEADER
            ================================================== */}

            <div className="technology-page-header">

                <div>

                    <h1>
                        Technology
                    </h1>

                    <p>
                        Manage the Technology page content,
                        features, connectivity, security,
                        mobile app and FAQ sections.
                    </p>

                </div>


                <div className="technology-header-actions">

                    <button
                        type="button"
                        className="technology-secondary-btn"
                        onClick={handleReset}
                        disabled={saving}
                    >

                        <RefreshCw
                            size={17}
                        />

                        Reset

                    </button>

                </div>

            </div>


            {/* ==================================================
               ERROR
            ================================================== */}

            {error && (

                <div
                    className="technology-alert"
                    role="alert"
                >

                    <AlertCircle
                        size={18}
                    />

                    <span>
                        {error}
                    </span>

                </div>

            )}


            {/* ==================================================
               SUMMARY
            ================================================== */}

            <div className="technology-summary">

                <div className="technology-summary-card">

                    <strong>
                        {technology.connectivity?.features?.length || 0}
                    </strong>

                    <span>
                        Connectivity Features
                    </span>

                </div>


                <div className="technology-summary-card">

                    <strong>
                        {technology.mobileApp?.features?.length || 0}
                    </strong>

                    <span>
                        App Features
                    </span>

                </div>


                <div className="technology-summary-card">

                    <strong>
                        {technology.voiceAssistant?.features?.length || 0}
                    </strong>

                    <span>
                        Voice Features
                    </span>

                </div>


                <div className="technology-summary-card">

                    <strong>
                        {technology.security?.features?.length || 0}
                    </strong>

                    <span>
                        Security Features
                    </span>

                </div>


                <div className="technology-summary-card">

                    <strong>
                        {technology.faq?.length || 0}
                    </strong>

                    <span>
                        FAQ Items
                    </span>

                </div>

            </div>


            {/* ==================================================
               FORM
            ================================================== */}

            <TechnologyForm
                initialData={technology}
                onSave={handleSave}
                saving={saving}
            />

        </section>

    );

};


export default Technology;