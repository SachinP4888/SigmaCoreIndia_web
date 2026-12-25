import { useEffect, useState } from "react";
import {
    Save,
    X,
    Upload,
    FileText,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import {
    createDownload,
    updateDownload,
} from "../../../services/downloadService";
import { uploadFile } from "../../../services/api";


const DownloadForm = ({
    mode = "add",
    download = null,
    onSuccess,
}) => {

    const navigate = useNavigate();

    const isEditMode =
        mode === "edit";


    /* ==========================================================
       FORM DATA
    ========================================================== */

    const [formData, setFormData] = useState({

        title: "",

        slug: "",

        type: "User Manual",

        category: "Product",

        product: "all",

        description: "",

        version: "",

        file: "",

        fileName: "",

        fileSize: "",

        status: "active",

    });


    /* ==========================================================
       FILE
    ========================================================== */

    const [selectedFile, setSelectedFile] =
        useState(null);


    /* ==========================================================
       STATE
    ========================================================== */

    const [isSubmitting, setIsSubmitting] =
        useState(false);

    const [errorMessage, setErrorMessage] =
        useState("");


    /* ==========================================================
       LOAD DOWNLOAD FOR EDIT
    ========================================================== */

    useEffect(() => {

        if (
            !isEditMode ||
            !download
        ) {

            return;

        }


        setFormData({

            title:
                download.title || "",

            slug:
                download.slug || "",

            type:
                download.type ||
                "User Manual",

            category:
                download.category ||
                "Product",

            product:
                download.product ||
                "all",

            description:
                download.description ||
                "",

            version:
                download.version ||
                "",

            file:
                download.file ||
                "",

            fileName:
                download.fileName ||
                "",

            fileSize:
                download.fileSize ||
                "",

            status:
                download.status ||
                "active",

        });

    }, [
        isEditMode,
        download,
    ]);


    /* ==========================================================
       INPUT CHANGE
    ========================================================== */

    const handleChange = (e) => {

        const {
            name,
            value,
        } = e.target;


        if (
            name === "title"
        ) {

            setFormData(
                (previous) => ({

                    ...previous,

                    title: value,

                    slug:
                        previous.slug === "" ||
                        previous.slug ===
                        previous.title
                            .toLowerCase()
                            .trim()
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
       FILE SIZE
    ========================================================== */

    const getFileSize = (
        bytes
    ) => {

        if (!bytes) {

            return "";

        }


        const units = [
            "Bytes",
            "KB",
            "MB",
            "GB",
        ];


        const index =
            Math.floor(
                Math.log(bytes) /
                Math.log(1024)
            );


        return `${(
            bytes /
            Math.pow(
                1024,
                index
            )
        ).toFixed(1)} ${
            units[index]
        }`;

    };


    /* ==========================================================
       FILE SELECT
    ========================================================== */

    const handleFileChange = (
        e
    ) => {

        const file =
            e.target.files?.[0];


        if (!file) {

            return;

        }


        setSelectedFile(file);


        setFormData(
            (previous) => ({

                ...previous,

                fileName:
                    file.name,

                fileSize:
                    getFileSize(
                        file.size
                    ),

            })
        );

    };


    /* ==========================================================
       VALIDATION
    ========================================================== */

    const validateForm = () => {

        if (
            !formData.title.trim()
        ) {

            return "Download title is required.";

        }


        if (
            !formData.slug.trim()
        ) {

            return "Download slug is required.";

        }


        if (
            !formData.type
        ) {

            return "Please select a download type.";

        }


        if (
            !formData.category
        ) {

            return "Please select a category.";

        }


        if (
            !formData.version.trim()
        ) {

            return "Version is required.";

        }


        if (
            !isEditMode &&
            !selectedFile &&
            !formData.file
        ) {

            return "Please select a download file.";

        }


        return null;

    };


    /* ==========================================================
       SUBMIT
    ========================================================== */

    const handleSubmit = async (
        e
    ) => {

        e.preventDefault();


        const validationError =
            validateForm();


        if (
            validationError
        ) {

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


        const action =
            isEditMode
                ? "update this download"
                : "create this download";


        const confirmed =
            window.confirm(
                `Are you sure you want to ${action}?`
            );


        if (!confirmed) {

            return;

        }


        try {

            setIsSubmitting(true);



            const downloadData = {

                ...formData,

                title:
                    formData.title.trim(),

                slug:
                    formData.slug.trim(),

                description:
                    formData.description.trim(),

                version:
                    formData.version.trim(),

                
            };


            if (selectedFile) {
                downloadData.file = await uploadFile(selectedFile);
            }

            let savedDownload;


            if (
                isEditMode &&
                download?.id
            ) {

                savedDownload =
                    await updateDownload(
                        download.id,
                        downloadData
                    );

            } else {

                savedDownload =
                    await createDownload(
                        downloadData
                    );

            }


            if (!savedDownload) {

                throw new Error(
                    "Unable to save download."
                );

            }


            if (onSuccess) {

                onSuccess(
                    savedDownload
                );

                return;

            }


            navigate(
                "/admin/downloads"
            );

        } catch (error) {

            console.error(
                "Download save error:",
                error
            );

            setErrorMessage(
                error.message
            );

        } finally {

            setIsSubmitting(false);

        }

    };


    /* ==========================================================
       CANCEL
    ========================================================== */

    const handleCancel = () => {

        const confirmed =
            window.confirm(
                "Are you sure you want to leave without saving?"
            );


        if (!confirmed) {

            return;

        }


        navigate(
            "/admin/downloads"
        );

    };


    return (

        <form
            className="download-form"
            onSubmit={handleSubmit}
        >

            {/* ==================================================
               ERROR
            ================================================== */}

            {errorMessage && (

                <div
                    className="download-form-error"
                    role="alert"
                >

                    {errorMessage}

                </div>

            )}


            {/* ==================================================
               BASIC INFORMATION
            ================================================== */}

            <div className="download-form-card">

                <div className="download-form-card-header">

                    <div>

                        <h2>
                            Download Information
                        </h2>

                        <p>
                            Enter the basic information for
                            this download.
                        </p>

                    </div>

                </div>


                <div className="download-form-grid">

                    {/* TITLE */}

                    <div className="download-form-group full-width">

                        <label>
                            Download Title
                            <span>*</span>
                        </label>

                        <input
                            type="text"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            placeholder="4 Module Smart Switch User Manual"
                        />

                    </div>


                    {/* SLUG */}

                    <div className="download-form-group">

                        <label>
                            Slug
                            <span>*</span>
                        </label>

                        <input
                            type="text"
                            name="slug"
                            value={formData.slug}
                            onChange={handleChange}
                            placeholder="4-module-smart-switch-user-manual"
                        />

                    </div>


                    {/* TYPE */}

                    <div className="download-form-group">

                        <label>
                            Download Type
                            <span>*</span>
                        </label>

                        <select
                            name="type"
                            value={formData.type}
                            onChange={handleChange}
                        >

                            <option value="User Manual">
                                User Manual
                            </option>

                            <option value="Datasheet">
                                Datasheet
                            </option>

                            <option value="Brochure">
                                Brochure
                            </option>

                            <option value="Installation Guide">
                                Installation Guide
                            </option>

                            <option value="Firmware">
                                Firmware
                            </option>

                            <option value="Mobile App">
                                Mobile App
                            </option>

                            <option value="Other">
                                Other
                            </option>

                        </select>

                    </div>


                    {/* CATEGORY */}

                    <div className="download-form-group">

                        <label>
                            Category
                            <span>*</span>
                        </label>

                        <select
                            name="category"
                            value={formData.category}
                            onChange={handleChange}
                        >

                            <option value="Product">
                                Product
                            </option>

                            <option value="App">
                                App
                            </option>

                            <option value="Firmware">
                                Firmware
                            </option>

                            <option value="General">
                                General
                            </option>

                        </select>

                    </div>


                    {/* PRODUCT */}

                    <div className="download-form-group">

                        <label>
                            Product
                        </label>

                        <select
                            name="product"
                            value={formData.product}
                            onChange={handleChange}
                        >

                            <option value="all">
                                All Products
                            </option>

                            <option value="4-module-smart-switch">
                                4 Module Smart Switch
                            </option>

                            <option value="6-module-smart-switch">
                                6 Module Smart Switch
                            </option>

                            <option value="8-module-smart-switch">
                                8 Module Smart Switch
                            </option>

                        </select>

                    </div>


                    {/* VERSION */}

                    <div className="download-form-group">

                        <label>
                            Version
                            <span>*</span>
                        </label>

                        <input
                            type="text"
                            name="version"
                            value={formData.version}
                            onChange={handleChange}
                            placeholder="1.0.0"
                        />

                    </div>


                    {/* STATUS */}

                    <div className="download-form-group">

                        <label>
                            Status
                        </label>

                        <select
                            name="status"
                            value={formData.status}
                            onChange={handleChange}
                        >

                            <option value="active">
                                Active
                            </option>

                            <option value="inactive">
                                Inactive
                            </option>

                        </select>

                    </div>


                    {/* DESCRIPTION */}

                    <div className="download-form-group full-width">

                        <label>
                            Description
                        </label>

                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            rows="5"
                            placeholder="Describe this download..."
                        />

                    </div>

                </div>

            </div>


            {/* ==================================================
               FILE
            ================================================== */}

            <div className="download-form-card">

                <div className="download-form-card-header">

                    <div>

                        <h2>
                            Download File
                        </h2>

                        <p>
                            Upload the document or application
                            that users will download.
                        </p>

                    </div>

                </div>


                <label className="download-file-upload">

                    <div className="download-upload-icon">

                        <Upload
                            size={28}
                        />

                    </div>


                    <strong>
                        {selectedFile
                            ? selectedFile.name
                            : formData.fileName
                                ? formData.fileName
                                : "Choose a file"
                        }
                    </strong>


                    <span>

                        {selectedFile
                            ? `${getFileSize(
                                selectedFile.size
                            )} • ${selectedFile.type || "File"}`
                            : isEditMode &&
                                formData.fileName
                                ? "Current file"
                                : "Click to browse and upload"
                        }

                    </span>


                    <input
                        type="file"
                        hidden
                        onChange={
                            handleFileChange
                        }
                    />

                </label>


                {/* EXISTING FILE */}

                {isEditMode &&
                    formData.file && (

                        <div className="download-current-file">

                            <FileText
                                size={20}
                            />

                            <div>

                                <strong>
                                    Current file
                                </strong>

                                <span>
                                    {formData.fileName ||
                                        formData.file}
                                </span>

                            </div>

                        </div>

                    )}

            </div>


            {/* ==================================================
               ACTIONS
            ================================================== */}

            <div className="download-form-actions">

                <button
                    type="button"
                    className="download-cancel-btn"
                    onClick={handleCancel}
                    disabled={
                        isSubmitting
                    }
                >

                    <X
                        size={18}
                    />

                    Cancel

                </button>


                <button
                    type="submit"
                    className="download-submit-btn"
                    disabled={
                        isSubmitting
                    }
                >

                    <Save
                        size={18}
                    />

                    {isSubmitting
                        ? "Saving..."
                        : isEditMode
                            ? "Update Download"
                            : "Save Download"
                    }

                </button>

            </div>

        </form>

    );

};


export default DownloadForm;