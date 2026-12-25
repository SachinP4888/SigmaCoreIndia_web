import { ArrowLeft } from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";

import useFetch from "../../../hooks/useFetch";
import Loading from "../../../components/common/Loading";
import DownloadForm from "../../../components/admin/downloads/DownloadForm";

import {
    getDownloadById,
} from "../../../services/downloadService";

import "../../../styles/admin/downloads.css";


const EditDownload = () => {

    const {
        id,
    } = useParams();

    const navigate =
        useNavigate();


    /* ==========================================================
       GET DOWNLOAD
    ========================================================== */

    const { data: download, loading } = useFetch(() => getDownloadById(id), id);

    if (loading) {
        return <Loading />;
    }


    /* ==========================================================
       NOT FOUND
    ========================================================== */

    if (!download) {

        return (

            <section className="admin-downloads">

                <div className="admin-downloads-header">

                    <div>

                        <h1>
                            Download Not Found
                        </h1>

                        <p>
                            The download you are trying to edit
                            could not be found.
                        </p>

                    </div>


                    <Link
                        to="/admin/downloads"
                        className="download-back-btn"
                    >

                        <ArrowLeft
                            size={18}
                        />

                        Back to Downloads

                    </Link>

                </div>


                <div className="download-form-container">

                    <div className="download-form-card">

                        <div className="download-not-found">

                            <h2>
                                Download Not Found
                            </h2>

                            <p>
                                No download was found with ID:
                                {" "}
                                <strong>
                                    {id}
                                </strong>
                            </p>

                            <Link
                                to="/admin/downloads"
                                className="download-submit-btn"
                            >

                                <ArrowLeft
                                    size={18}
                                />

                                Back to Downloads

                            </Link>

                        </div>

                    </div>

                </div>

            </section>

        );

    }


    /* ==========================================================
       SUCCESS
    ========================================================== */

    const handleSuccess = () => {

        navigate(
            "/admin/downloads"
        );

    };


    /* ==========================================================
       RENDER
    ========================================================== */

    return (

        <section className="admin-downloads">

            {/* ==================================================
               HEADER
            ================================================== */}

            <div className="admin-downloads-header">

                <div>

                    <h1>
                        Edit Download
                    </h1>

                    <p>
                        Update download information and save
                        your changes.
                    </p>

                </div>


                <Link
                    to="/admin/downloads"
                    className="download-back-btn"
                >

                    <ArrowLeft
                        size={18}
                    />

                    Back to Downloads

                </Link>

            </div>


            {/* ==================================================
               FORM
            ================================================== */}

            <div className="download-form-container">

                <DownloadForm
                    mode="edit"
                    download={download}
                    onSuccess={
                        handleSuccess
                    }
                />

            </div>

        </section>

    );

};


export default EditDownload;