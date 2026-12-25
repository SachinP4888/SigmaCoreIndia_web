import { ArrowLeft } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

import DownloadForm from "../../../components/admin/downloads/DownloadForm";

import "../../../styles/admin/downloads.css";


const AddDownload = () => {

    const navigate = useNavigate();


    const handleSuccess = () => {

        navigate("/admin/downloads");

    };


    return (

        <section className="admin-downloads">

            {/* ==================================================
               HEADER
            ================================================== */}

            <div className="admin-downloads-header">

                <div>

                    <h1>
                        Add Download
                    </h1>

                    <p>
                        Add a new product document, manual,
                        firmware or mobile application.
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
                    mode="add"
                    onSuccess={handleSuccess}
                />

            </div>

        </section>

    );

};


export default AddDownload;