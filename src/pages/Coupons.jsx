import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Tag, CheckCircle2, Sparkles, Gift, AlertCircle } from "lucide-react";
import { useShop } from "../context/ShopContext.jsx";
import {
    calculateBagTotals,
    formatPrice,
    validateCoupon,
    validateManualCouponCode,
} from "../utils/calculations.js";
import coupons from "../data/coupons.js";

const COUPON_FILTERS = ["All Offers", "Christmas Offers", "New Arrivals", "Everyday"];

function Coupons() {
    const { state, applyCoupon, bagCount } = useShop();
    const navigate = useNavigate();
    const redirectTimerRef = useRef(null);

    const [couponCode, setCouponCode] = useState("");
    const [activeFilter, setActiveFilter] = useState("All Offers");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    useEffect(() => {
        return () => {
            if (redirectTimerRef.current) {
                clearTimeout(redirectTimerRef.current);
            }
        };
    }, []);

    const totals = calculateBagTotals(state.bag, state.coupon);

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

    const checkCoupon = (coupon) => validateCoupon(coupon, state.bag);

    const handleApply = (coupon) => {
        const reason = checkCoupon(coupon);

        if (reason) {
            setError(reason);
            setSuccess("");
            return;
        }

        applyCoupon(coupon);
        setError("");
        setSuccess(`${coupon.code} applied! Redirecting to your bag...`);

        if (redirectTimerRef.current) {
            clearTimeout(redirectTimerRef.current);
        }
        redirectTimerRef.current = setTimeout(() => navigate("/bag"), 700);
    };

    const handleManualApply = (e) => {
        e.preventDefault();
        const { coupon, error: validationError } = validateManualCouponCode(
            couponCode,
            state.bag,
            coupons,
            state.coupon
        );

        if (validationError) {
            setError(validationError);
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

                <div className="coupon-bag-sync">
                    <span>
                        Bag: <strong>{bagCount} {bagCount === 1 ? "item" : "items"}</strong> · Subtotal <strong>{formatPrice(totals.subtotal)}</strong>
                    </span>
                    <span>
                        {state.coupon ? (
                            <>Applied: <strong>{state.coupon.code}</strong> (-{formatPrice(totals.couponDiscount)})</>
                        ) : (
                            <>Payable: <strong>{formatPrice(totals.payable)}</strong></>
                        )}
                    </span>
                </div>

                <form
                    className={`manual-coupon ${error ? "has-error" : ""}`}
                    onSubmit={handleManualApply}
                    noValidate
                >
                    <Tag size={20} />
                    <input
                        type="text"
                        placeholder="Enter coupon code (e.g. XMAS25, NEWDROP15)"
                        value={couponCode}
                        onChange={(e) => {
                            setCouponCode(e.target.value.toUpperCase());
                            if (error) setError("");
                            if (success) setSuccess("");
                        }}
                        aria-label="Coupon code"
                        aria-invalid={Boolean(error)}
                    />
                    <button type="submit">Apply</button>
                </form>

                {error && (
                    <p className="coupon-feedback coupon-error" role="alert">
                        <AlertCircle size={15} />
                        <span>{error}</span>
                    </p>
                )}
                {success && (
                    <p className="coupon-feedback coupon-success" role="status">
                        <CheckCircle2 size={15} />
                        <span>{success}</span>
                    </p>
                )}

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
