import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
    Plus,
    Search,
    Pencil,
    Trash2,
    Download,
    FileText,
    Smartphone,
    RefreshCw,
} from "lucide-react";

import {
    getDownloads,
    deleteDownload,
} from "../../../services/downloadService";

import "../../../styles/admin/downloads.css";


const Downloads = () => {

    const [downloads, setDownloads] = useState([]);

    const [searchTerm, setSearchTerm] = useState("");

    const [category, setCategory] = useState("all");

    const [status, setStatus] = useState("all");


    /* ==========================================================
       LOAD DOWNLOADS
    ========================================================== */

    const loadDownloads = () => {

        getDownloads()
            .then(setDownloads)
            .catch((error) => window.alert(error.message));

    };


    useEffect(() => {

        loadDownloads();

    }, []);


    /* ==========================================================
       DELETE DOWNLOAD
    ========================================================== */

    const handleDelete = async (id) => {

        const download =
            downloads.find(
                (item) =>
                    String(item.id) ===
                    String(id)
            );


        if (!download) {

            return;

        }


        const confirmed =
            window.confirm(
                `Are you sure you want to delete "${download.title}"?`
            );


        if (!confirmed) {

            return;

        }


        await deleteDownload(id).catch((error) => window.alert(error.message));

        loadDownloads();

    };


    /* ==========================================================
       FILTER DOWNLOADS
    ========================================================== */

    const filteredDownloads =
        downloads.filter(
            (download) => {

                const search =
                    searchTerm
                        .toLowerCase()
                        .trim();


                const matchesSearch =
                    !search ||
                    download.title
                        ?.toLowerCase()
                        .includes(search) ||
                    download.type
                        ?.toLowerCase()
                        .includes(search) ||
                    download.product
                        ?.toLowerCase()
                        .includes(search);


                const matchesCategory =
                    category === "all" ||
                    download.category === category;


                const matchesStatus =
                    status === "all" ||
                    download.status === status;


                return (
                    matchesSearch &&
                    matchesCategory &&
                    matchesStatus
                );

            }
        );


    /* ==========================================================
       ICON
    ========================================================== */

    const getDownloadIcon = (type) => {

        if (
            type === "Mobile App"
        ) {

            return (
                <Smartphone
                    size={20}
                />
            );

        }


        return (
            <FileText
                size={20}
            />
        );

    };


    /* ==========================================================
       RENDER
    ========================================================== */

    return (

        <section className="admin-downloads">

            {/* ==================================================
               PAGE HEADER
            ================================================== */}

            <div className="admin-downloads-header">

                <div>

                    <h1>
                        Downloads
                    </h1>

                    <p>
                        Manage product documents, manuals,
                        firmware and mobile app downloads.
                    </p>

                </div>


                <Link
                    to="/admin/downloads/add"
                    className="download-add-btn"
                >

                    <Plus
                        size={18}
                    />

                    Add Download

                </Link>

            </div>


            {/* ==================================================
               STATISTICS
            ================================================== */}

            <div className="download-stats">

                <div className="download-stat-card">

                    <div className="download-stat-icon">

                        <Download
                            size={20}
                        />

                    </div>

                    <div>

                        <span>
                            Total Downloads
                        </span>

                        <strong>
                            {downloads.length}
                        </strong>

                    </div>

                </div>


                <div className="download-stat-card">

                    <div className="download-stat-icon">

                        <FileText
                            size={20}
                        />

                    </div>

                    <div>

                        <span>
                            Documents
                        </span>

                        <strong>
                            {
                                downloads.filter(
                                    (item) =>
                                        item.category ===
                                        "Product"
                                ).length
                            }
                        </strong>

                    </div>

                </div>


                <div className="download-stat-card">

                    <div className="download-stat-icon">

                        <Smartphone
                            size={20}
                        />

                    </div>

                    <div>

                        <span>
                            Mobile Apps
                        </span>

                        <strong>
                            {
                                downloads.filter(
                                    (item) =>
                                        item.category ===
                                        "App"
                                ).length
                            }
                        </strong>

                    </div>

                </div>


                <div className="download-stat-card">

                    <div className="download-stat-icon">

                        <Download
                            size={20}
                        />

                    </div>

                    <div>

                        <span>
                            Active
                        </span>

                        <strong>
                            {
                                downloads.filter(
                                    (item) =>
                                        item.status ===
                                        "active"
                                ).length
                            }
                        </strong>

                    </div>

                </div>

            </div>


            {/* ==================================================
               FILTER BAR
            ================================================== */}

            <div className="download-filter-card">

                <div className="download-search">

                    <Search
                        size={18}
                    />

                    <input
                        type="text"
                        placeholder="Search downloads..."
                        value={searchTerm}
                        onChange={(e) =>
                            setSearchTerm(
                                e.target.value
                            )
                        }
                    />

                </div>


                <select
                    value={category}
                    onChange={(e) =>
                        setCategory(
                            e.target.value
                        )
                    }
                    className="download-filter-select"
                >

                    <option value="all">
                        All Categories
                    </option>

                    <option value="Product">
                        Product
                    </option>

                    <option value="App">
                        App
                    </option>

                </select>


                <select
                    value={status}
                    onChange={(e) =>
                        setStatus(
                            e.target.value
                        )
                    }
                    className="download-filter-select"
                >

                    <option value="all">
                        All Status
                    </option>

                    <option value="active">
                        Active
                    </option>

                    <option value="inactive">
                        Inactive
                    </option>

                </select>


                <button
                    type="button"
                    className="download-refresh-btn"
                    onClick={loadDownloads}
                    title="Refresh"
                >

                    <RefreshCw
                        size={18}
                    />

                </button>

            </div>


            {/* ==================================================
               TABLE
            ================================================== */}

            <div className="download-table-card">

                <div className="download-table-wrapper">

                    <table className="download-table">

                        <thead>

                            <tr>

                                <th>
                                    Download
                                </th>

                                <th>
                                    Type
                                </th>

                                <th>
                                    Product
                                </th>

                                <th>
                                    Version
                                </th>

                                <th>
                                    File Size
                                </th>

                                <th>
                                    Status
                                </th>

                                <th>
                                    Actions
                                </th>

                            </tr>

                        </thead>


                        <tbody>

                            {filteredDownloads.length >
                            0 ? (

                                filteredDownloads.map(
                                    (download) => (

                                        <tr
                                            key={
                                                download.id
                                            }
                                        >

                                            <td>

                                                <div className="download-product-info">

                                                    <div className="download-file-icon">

                                                        {getDownloadIcon(
                                                            download.type
                                                        )}

                                                    </div>

                                                    <div>

                                                        <strong>
                                                            {
                                                                download.title
                                                            }
                                                        </strong>

                                                        <span>
                                                            {
                                                                download.fileName ||
                                                                "No file"
                                                            }
                                                        </span>

                                                    </div>

                                                </div>

                                            </td>


                                            <td>

                                                <span className="download-type-badge">

                                                    {
                                                        download.type
                                                    }

                                                </span>

                                            </td>


                                            <td>

                                                <span className="download-product-name">

                                                    {
                                                        download.product ===
                                                        "all"
                                                            ? "All Products"
                                                            : download.product
                                                    }

                                                </span>

                                            </td>


                                            <td>

                                                {
                                                    download.version ||
                                                    "—"
                                                }

                                            </td>


                                            <td>

                                                {
                                                    download.fileSize ||
                                                    "—"
                                                }

                                            </td>


                                            <td>

                                                <span
                                                    className={`download-status ${
                                                        download.status ===
                                                        "active"
                                                            ? "active"
                                                            : "inactive"
                                                    }`}
                                                >

                                                    {
                                                        download.status ===
                                                        "active"
                                                            ? "Active"
                                                            : "Inactive"
                                                    }

                                                </span>

                                            </td>


                                            <td>

                                                <div className="download-actions">

                                                    <a
                                                        href={
                                                            download.file ||
                                                            "#"
                                                        }
                                                        target="_blank"
                                                        rel="noreferrer"
                                                        className="download-action-btn view"
                                                        title="Download"
                                                        onClick={(e) => {

                                                            if (
                                                                !download.file ||
                                                                download.file ===
                                                                "#"
                                                            ) {

                                                                e.preventDefault();

                                                                window.alert(
                                                                    "No download file is available yet."
                                                                );

                                                            }

                                                        }}
                                                    >

                                                        <Download
                                                            size={16}
                                                        />

                                                    </a>


                                                    <Link
                                                        to={`/admin/downloads/edit/${download.id}`}
                                                        className="download-action-btn edit"
                                                        title="Edit"
                                                    >

                                                        <Pencil
                                                            size={16}
                                                        />

                                                    </Link>


                                                    <button
                                                        type="button"
                                                        className="download-action-btn delete"
                                                        title="Delete"
                                                        onClick={() =>
                                                            handleDelete(
                                                                download.id
                                                            )
                                                        }
                                                    >

                                                        <Trash2
                                                            size={16}
                                                        />

                                                    </button>

                                                </div>

                                            </td>

                                        </tr>

                                    )
                                )

                            ) : (

                                <tr>

                                    <td
                                        colSpan="7"
                                    >

                                        <div className="download-empty-state">

                                            <Download
                                                size={42}
                                            />

                                            <h3>
                                                No downloads found
                                            </h3>

                                            <p>
                                                Try changing your search
                                                or filter.
                                            </p>

                                        </div>

                                    </td>

                                </tr>

                            )}

                        </tbody>

                    </table>

                </div>

            </div>

        </section>

    );

};

export default Downloads;