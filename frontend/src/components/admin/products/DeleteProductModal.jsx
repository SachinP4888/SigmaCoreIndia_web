import {
    TriangleAlert,
    X
} from "lucide-react";

function DeleteProductModal({

    isOpen,
    onClose,
    onConfirm,
    productName

}) {

    if (!isOpen) return null;

    return (

        <div className="delete-modal-overlay">

            <div className="delete-modal">

                <button
                    className="delete-modal-close"
                    onClick={onClose}
                    type="button"
                >

                    <X size={20} />

                </button>

                <div className="delete-modal-icon">

                    <TriangleAlert size={42} />

                </div>

                <h2>

                    Delete Product?

                </h2>

                <p>

                    Are you sure you want to delete

                    <strong>

                        {" "}{productName}

                    </strong>

                    ?

                </p>

                <p className="delete-warning">

                    This action cannot be undone.

                </p>

                <div className="delete-modal-actions">

                    <button
                        className="delete-cancel-btn"
                        onClick={onClose}
                        type="button"
                    >

                        Cancel

                    </button>

                    <button
                        className="delete-confirm-btn"
                        onClick={onConfirm}
                        type="button"
                    >

                        Delete Product

                    </button>

                </div>

            </div>

        </div>

    );

}

export default DeleteProductModal;