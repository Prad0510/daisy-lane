import { Link } from "react-router-dom";
import { Check, AlertCircle, X, ShoppingBag } from "lucide-react";
import { useShop } from "../context/ShopContext.jsx";

function BagToast() {
    const { toast, dismissToast } = useShop();

    if (!toast) return null;

    const isWarning = toast.type === "warning";

    return (
        <div
            className={`bag-toast ${isWarning ? "bag-toast-warning" : ""}`}
            role="status"
            aria-live="polite"
            key={toast.id}
        >
            {toast.image ? (
                <div className="bag-toast-thumb">
                    <img src={toast.image} alt="" />
                    <span className="bag-toast-check">
                        <Check size={11} strokeWidth={3} />
                    </span>
                </div>
            ) : (
                <div className="bag-toast-icon">
                    {isWarning ? (
                        <AlertCircle size={19} />
                    ) : (
                        <Check size={19} strokeWidth={2.5} />
                    )}
                </div>
            )}

            <div className="bag-toast-content">
                <strong>{toast.title}</strong>
                <span>{toast.message}</span>
            </div>

            {toast.showBagLink && (
                <Link
                    to="/bag"
                    className="bag-toast-link"
                    onClick={dismissToast}
                >
                    <ShoppingBag size={13} />
                    View bag
                </Link>
            )}

            <button
                type="button"
                className="bag-toast-close"
                onClick={dismissToast}
                aria-label="Close notification"
            >
                <X size={16} />
            </button>
        </div>
    );
}

export default BagToast;
