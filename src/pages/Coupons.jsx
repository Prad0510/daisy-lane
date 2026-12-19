import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Tag, CheckCircle2, Sparkles, Gift } from "lucide-react";
import { useShop } from "../context/ShopContext.jsx";
import { getEligibleSubtotal } from "../utils/calculations.js";
import coupons from "../data/coupons.js";

const COUPON_FILTERS = ["All Offers", "Christmas Offers", "New Arrivals", "Everyday"];

function Coupons() {
    const { state, applyCoupon } = useShop();
    const navigate = useNavigate();

    const [couponCode, setCouponCode] = useState("");
    const [activeFilter, setActiveFilter] = useState("All Offers");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const filteredCoupons = useMemo(() => {
        if (activeFilter === "Christmas Offers") {
            return coupons.filter((coupon) => coupon.isChristmas);
        }
        if (activeFilter === "New Arrivals") {
            return coupons.filter((coupon) => coupon.isNewArrival);
        }
        if (activeFilter === "Everyday") {
            return coupons.filter(
                (coupon) => !coupon.isChristmas && !coupon.isNewArrival
            );
        }
        return coupons;
    }, [activeFilter]);

    const checkCoupon = (coupon) => {
        const couponDate = new Date(
            coupon.expiry.replace(
                /(\d{2}) (\w{3}) (\d{4})/,
                "$2 $1, $3"
            )
        );
        couponDate.setHours(23, 59, 59, 999);

        if (couponDate < new Date()) {
            return "This coupon has expired.";
        }

        const scope = coupon.scope || "all";
        const eligibleSubtotal = getEligibleSubtotal(state.bag, scope);

        if (scope === "christmas" && eligibleSubtotal === 0) {
            return "Add a Christmas Festive Edit piece to unlock this offer.";
        }

        if (scope === "newArrival" && eligibleSubtotal === 0) {
            return "Add a New Arrival piece to unlock this offer.";
        }

        if (eligibleSubtotal < coupon.minOrder) {
            const label =
                scope === "christmas"
                    ? " in Christmas Festive items"
                    : scope === "newArrival"
                        ? " in New Arrival items"
                        : "";
            return `Add ₹${(coupon.minOrder - eligibleSubtotal).toLocaleString("en-IN")} more${label} to use this coupon.`;
        }

        return "";
    };

    const handleApply = (coupon) => {
        const reason = checkCoupon(coupon);

        if (reason) {
            setError(reason);
            setSuccess("");
            return;
        }

        applyCoupon(coupon);
        setError("");
        setSuccess(`${coupon.code} applied successfully!`);

        setTimeout(() => navigate("/bag"), 700);
    };

    const handleManualApply = () => {
        const enteredCode = couponCode.trim().toUpperCase();

        const coupon = coupons.find(
            (item) => item.code === enteredCode
        );

        if (!coupon) {
            setError("Invalid coupon code. Please try again.");
            setSuccess("");
            return;
        }

        handleApply(coupon);
    };

    return (
        <div className="coupon-page">
            <header className="bag-header">
                <Link to="/" className="logo">daisy lane<span>.</span></Link>
                <Link to="/bag" className="back-link">
                    <ArrowLeft size={16} /> Back to bag
                </Link>
            </header>

            <main className="coupon-container">
                <p className="section-eyebrow">
                    <Sparkles size={12} /> A LITTLE SOMETHING EXTRA
                </p>
                <h1>Offers just for you</h1>
                <p className="coupon-subtitle">
                    Festive Christmas treats, New Arrival perks, and everyday Daisy Lane savings.
                </p>

                <div className="manual-coupon">
                    <Tag size={20} />
                    <input
                        type="text"
                        placeholder="Enter coupon code (e.g. XMAS25, NEWDROP15)"
                        value={couponCode}
                        onChange={(e) => setCouponCode(e.target.value)}
                    />
                    <button onClick={handleManualApply}>Apply</button>
                </div>

                {error && <p className="coupon-error">{error}</p>}
                {success && <p className="coupon-success">{success}</p>}

                <div className="coupon-heading-row">
                    <h2 className="available-heading">Available offers</h2>
                    <div className="coupon-filters">
                        {COUPON_FILTERS.map((filter) => (
                            <button
                                key={filter}
                                className={`filter-button ${activeFilter === filter ? "active" : ""}`}
                                onClick={() => setActiveFilter(filter)}
                            >
                                {filter}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="coupon-list">
                    {filteredCoupons.map((coupon) => {
                        const reason = checkCoupon(coupon);
                        const isApplied = state.coupon?.code === coupon.code;
                        const cardThemeClass = coupon.isChristmas
                            ? "christmas-coupon"
                            : coupon.isNewArrival
                                ? "new-arrival-coupon"
                                : "";

                        return (
                            <article
                                className={`coupon-card ${cardThemeClass} ${reason ? "unavailable" : ""}`}
                                key={coupon.code}
                            >
                                <div className="coupon-card-top">
                                    <div className="coupon-icon">
                                        {coupon.isChristmas ? (
                                            <Gift size={22} />
                                        ) : coupon.isNewArrival ? (
                                            <Sparkles size={22} />
                                        ) : (
                                            <Tag size={22} />
                                        )}
                                    </div>

                                    <div className="coupon-info">
                                        <div className="coupon-code-row">
                                            <span className="coupon-code">{coupon.code}</span>
                                            {coupon.badge && (
                                                <span className="coupon-theme-badge">
                                                    {coupon.badge}
                                                </span>
                                            )}
                                        </div>
                                        <h3>{coupon.title}</h3>
                                        <p>{coupon.description}</p>
                                    </div>
                                </div>

                                <div className="coupon-terms">
                                    <span>{coupon.scopeLabel || "Valid on all orders"}</span>
                                    <span>Min order: ₹{coupon.minOrder.toLocaleString("en-IN")}</span>
                                    <span>Valid till: {coupon.expiry}</span>
                                </div>

                                <div className="coupon-card-bottom">
                                    {reason ? (
                                        <span className="coupon-unavailable-text">
                                            {reason}
                                        </span>
                                    ) : (
                                        <span className="coupon-available-text">
                                            <CheckCircle2 size={15} /> Available
                                        </span>
                                    )}

                                    <button
                                        disabled={!!reason || isApplied}
                                        onClick={() => handleApply(coupon)}
                                    >
                                        {isApplied ? "Applied" : reason ? "Unavailable" : "Apply"}
                                    </button>
                                </div>
                            </article>
                        );
                    })}
                </div>
            </main>

            <footer className="footer">
                Made with ❤️ by Pradnya
            </footer>
        </div>
    );
}

export default Coupons;
