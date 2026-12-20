import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
    ArrowLeft,
    ShoppingBag,
    User,
    Package,
    Heart,
    MapPin,
    Check,
    RotateCcw,
    ChevronDown,
    ChevronUp,
    XCircle,
} from "lucide-react";
import { useShop } from "../context/ShopContext.jsx";
import products from "../data/products.js";
import { formatPrice } from "../utils/calculations.js";
import ProductCard from "../components/ProductCard.jsx";
import OrderTimeline from "../components/OrderTimeline.jsx";

const CANCEL_REASONS = [
    "Changed my mind",
    "Ordered wrong size",
    "Found a better offer",
    "Delivery taking too long",
    "Other",
];

function Account() {
    const {
        state,
        bagCount,
        wishlistCount,
        addToBag,
        cancelOrder,
        updateProfile,
        resetDemoData,
    } = useShop();
    const navigate = useNavigate();

    const [activeTab, setActiveTab] = useState("orders");
    const [expandedOrderId, setExpandedOrderId] = useState(
        state.orders[0]?.id || null
    );
    const [cancellingOrderId, setCancellingOrderId] = useState(null);
    const [cancelReason, setCancelReason] = useState(CANCEL_REASONS[0]);
    const [profileForm, setProfileForm] = useState(state.profile);
    const [savedMessage, setSavedMessage] = useState("");
    const [buyAgainMessage, setBuyAgainMessage] = useState("");

    useEffect(() => {
        setProfileForm(state.profile);
    }, [state.profile]);

    const wishlistProducts = products.filter((product) =>
        state.wishlist.includes(product.id)
    );

    const totalSpent = state.orders
        .filter((order) => order.status !== "cancelled")
        .reduce((sum, order) => sum + Number(order.amount || 0), 0);

    const handleProfileChange = (e) => {
        setProfileForm((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
        setSavedMessage("");
    };

    const handleSaveProfile = (e) => {
        e.preventDefault();
        updateProfile(profileForm);
        setSavedMessage("Profile and default address saved locally.");
    };

    const handleBuyAgain = (order) => {
        order.items.forEach((item) => {
            const latestProduct = products.find((p) => p.id === item.id) || item;
            const qty = Math.max(1, Number(item.quantity) || 1);
            for (let i = 0; i < qty; i += 1) {
                addToBag(latestProduct, item.size);
            }
        });
        setBuyAgainMessage(`Added items from order ${order.id} to your bag.`);
    };

    const handleConfirmCancel = (orderId) => {
        cancelOrder(orderId, cancelReason);
        setCancellingOrderId(null);
        setCancelReason(CANCEL_REASONS[0]);
    };

    const handleResetDemo = () => {
        const confirmed = window.confirm(
            "Reset all local prototype data (orders, wishlist, bag, coupon, and profile)?"
        );
        if (!confirmed) return;
        resetDemoData();
        setExpandedOrderId(null);
        setSavedMessage("Demo data cleared.");
        setBuyAgainMessage("");
    };

    return (
        <div className="account-page">
            <header className="navbar">
                <Link to="/" className="logo">
                    daisy lane<span>.</span>
                </Link>

                <div className="navbar-actions">
                    <Link to="/" className="back-link">
                        <ArrowLeft size={16} /> Shop
                    </Link>

                    <Link to="/bag" className="bag-link" aria-label="Shopping bag">
                        <ShoppingBag size={20} />
                        <span>Bag</span>
                        {bagCount > 0 && (
                            <span className="bag-count">{bagCount}</span>
                        )}
                    </Link>
                </div>
            </header>

            <main className="account-container">


                <div className="account-header-card">
                    <div className="account-avatar">
                        <User size={28} />
                    </div>

                    <div className="account-identity">
                        <p className="section-eyebrow">MY DAISY LANE</p>
                        <h1>Hi, {state.profile.name || "Guest"}</h1>
                        <p>{state.profile.email}</p>
                    </div>

                    <div className="account-stats">
                        <div>
                            <strong>{state.orders.length}</strong>
                            <span>Orders</span>
                        </div>
                        <div>
                            <strong>{wishlistCount}</strong>
                            <span>Wishlist</span>
                        </div>
                        <div>
                            <strong>{formatPrice(totalSpent)}</strong>
                            <span>Spent</span>
                        </div>
                    </div>
                </div>

                <div className="account-tabs" role="tablist">
                    <button
                        role="tab"
                        aria-selected={activeTab === "orders"}
                        className={`filter-button ${activeTab === "orders" ? "active" : ""}`}
                        onClick={() => setActiveTab("orders")}
                    >
                        <Package size={15} /> Orders ({state.orders.length})
                    </button>
                    <button
                        role="tab"
                        aria-selected={activeTab === "wishlist"}
                        className={`filter-button ${activeTab === "wishlist" ? "active" : ""}`}
                        onClick={() => setActiveTab("wishlist")}
                    >
                        <Heart size={15} /> Wishlist ({wishlistCount})
                    </button>
                    <button
                        role="tab"
                        aria-selected={activeTab === "profile"}
                        className={`filter-button ${activeTab === "profile" ? "active" : ""}`}
                        onClick={() => setActiveTab("profile")}
                    >
                        <MapPin size={15} /> Profile & Address
                    </button>
                </div>

                {buyAgainMessage && activeTab === "orders" && (
                    <div className="coupon-notice account-success-notice" role="status">
                        <span>{buyAgainMessage}</span>
                        <button type="button" onClick={() => navigate("/bag")}>
                            View bag
                        </button>
                    </div>
                )}

                {activeTab === "orders" && (
                    <section className="account-section">
                        {state.orders.length === 0 ? (
                            <div className="empty-bag">
                                <div className="empty-bag-icon">
                                    <Package size={44} />
                                </div>
                                <h2>No orders yet</h2>
                                <p>Once you place an order, it will appear here so you can track or reorder it.</p>
                                <Link to="/" className="shop-button">
                                    Explore the collection
                                </Link>
                            </div>
                        ) : (
                            <div className="account-orders-list">
                                {state.orders.map((order) => {
                                    const isExpanded = expandedOrderId === order.id;
                                    const isCancelled = order.status === "cancelled";
                                    const canCancel = !isCancelled && (order.currentStage ?? 0) < 2;
                                    const isCancelling = cancellingOrderId === order.id;

                                    return (
                                        <article
                                            className={`account-order-card ${isCancelled ? "cancelled" : ""}`}
                                            key={order.id}
                                        >
                                            <div className="account-order-top">
                                                <div>
                                                    <span className="account-order-label">ORDER ID</span>
                                                    <h3>{order.id}</h3>
                                                    <p className="account-order-meta">
                                                        {order.date} · {order.paymentMethod}
                                                    </p>
                                                </div>

                                                <div className="account-order-right">
                                                    <span className={isCancelled ? "cancelled-label" : "confirmed-label"}>
                                                        {isCancelled ? "CANCELLED" : "CONFIRMED"}
                                                    </span>
                                                    <strong>{formatPrice(order.amount)}</strong>
                                                </div>
                                            </div>

                                            <div className="account-order-items">
                                                {order.items.map((item) => (
                                                    <div
                                                        className="success-product"
                                                        key={`${order.id}-${item.id}-${item.size}`}
                                                    >
                                                        <img src={item.image} alt={item.name} />
                                                        <div>
                                                            <strong>{item.name}</strong>
                                                            <p>Size: {item.size} · Qty: {item.quantity}</p>
                                                        </div>
                                                        <strong>{formatPrice(item.price * item.quantity)}</strong>
                                                    </div>
                                                ))}
                                            </div>

                                            <div className="account-order-actions">
                                                <button
                                                    type="button"
                                                    className="account-secondary-btn"
                                                    onClick={() =>
                                                        setExpandedOrderId(isExpanded ? null : order.id)
                                                    }
                                                >
                                                    {isExpanded ? (
                                                        <>Hide details <ChevronUp size={15} /></>
                                                    ) : (
                                                        <>
                                                            {isCancelled ? "Order details" : "Track & details"}{" "}
                                                            <ChevronDown size={15} />
                                                        </>
                                                    )}
                                                </button>

                                                {canCancel && !isCancelling && (
                                                    <button
                                                        type="button"
                                                        className="account-cancel-btn"
                                                        onClick={() => {
                                                            setCancellingOrderId(order.id);
                                                            setCancelReason(CANCEL_REASONS[0]);
                                                        }}
                                                    >
                                                        <XCircle size={14} /> Cancel order
                                                    </button>
                                                )}

                                                <button
                                                    type="button"
                                                    className="account-primary-btn"
                                                    onClick={() => handleBuyAgain(order)}
                                                >
                                                    <RotateCcw size={14} /> Buy again
                                                </button>
                                            </div>

                                            {isCancelling && (
                                                <div className="cancel-confirm-box">
                                                    <p className="cancel-confirm-title">
                                                        Cancel order <strong>{order.id}</strong>?
                                                    </p>
                                                    <p className="cancel-confirm-subtitle">
                                                        Select a reason (optional):
                                                    </p>
                                                    <div className="cancel-reasons">
                                                        {CANCEL_REASONS.map((reason) => (
                                                            <button
                                                                type="button"
                                                                key={reason}
                                                                className={`filter-button ${cancelReason === reason ? "active" : ""}`}
                                                                onClick={() => setCancelReason(reason)}
                                                            >
                                                                {reason}
                                                            </button>
                                                        ))}
                                                    </div>
                                                    <div className="cancel-confirm-actions">
                                                        <button
                                                            type="button"
                                                            className="account-secondary-btn"
                                                            onClick={() => setCancellingOrderId(null)}
                                                        >
                                                            Keep order
                                                        </button>
                                                        <button
                                                            type="button"
                                                            className="account-confirm-cancel-btn"
                                                            onClick={() => handleConfirmCancel(order.id)}
                                                        >
                                                            Confirm cancellation
                                                        </button>
                                                    </div>
                                                </div>
                                            )}

                                            {isExpanded && (
                                                <div className="account-order-details">
                                                    {order.address && (
                                                        <div className="account-order-address">
                                                            <strong>Delivering to {order.address.name}</strong>
                                                            <p>
                                                                {order.address.house}, {order.address.area}, {order.address.city} - {order.address.pincode}
                                                            </p>
                                                            <p>Phone: {order.address.phone}</p>
                                                        </div>
                                                    )}

                                                    {order.totalMRP != null && (
                                                        <div className="success-price-breakdown">
                                                            <div className="summary-row">
                                                                <span>Total MRP</span>
                                                                <span>{formatPrice(order.totalMRP)}</span>
                                                            </div>
                                                            <div className="summary-row discount-row">
                                                                <span>Product discount</span>
                                                                <span>-{formatPrice(order.productDiscount)}</span>
                                                            </div>
                                                            <div className="summary-row">
                                                                <span>
                                                                    Coupon discount
                                                                    {order.couponCode ? ` (${order.couponCode})` : ""}
                                                                </span>
                                                                <span>-{formatPrice(order.couponDiscount)}</span>
                                                            </div>
                                                            <div className="summary-row">
                                                                <span>Delivery fee</span>
                                                                <span>
                                                                    {order.deliveryFee === 0
                                                                        ? "FREE"
                                                                        : formatPrice(order.deliveryFee)}
                                                                </span>
                                                            </div>
                                                            <div className="summary-divider" />
                                                            <div className="summary-total">
                                                                <span>{isCancelled ? "Order total" : "Total paid"}</span>
                                                                <strong>{formatPrice(order.amount)}</strong>
                                                            </div>
                                                        </div>
                                                    )}

                                                    {isCancelled ? (
                                                        <div className="order-cancelled-banner">
                                                            <XCircle size={18} />
                                                            <div>
                                                                <strong>Order cancelled</strong>
                                                                <p>
                                                                    Cancelled on {order.cancelledAt || order.date}
                                                                    {order.cancelReason ? ` · Reason: ${order.cancelReason}` : ""}
                                                                </p>
                                                            </div>
                                                        </div>
                                                    ) : (
                                                        <OrderTimeline currentStage={order.currentStage ?? 0} />
                                                    )}
                                                </div>
                                            )}
                                        </article>
                                    );
                                })}
                            </div>
                        )}
                    </section>
                )}

                {activeTab === "wishlist" && (
                    <section className="account-section">
                        {wishlistProducts.length === 0 ? (
                            <div className="empty-bag">
                                <div className="empty-bag-icon">♡</div>
                                <h2>Your wishlist is empty</h2>
                                <p>Tap the heart on any dress or top to save it here for later.</p>
                                <Link to="/" className="shop-button">
                                    Browse outfits
                                </Link>
                            </div>
                        ) : (
                            <div className="account-wishlist-grid">
                                {wishlistProducts.map((product) => (
                                    <ProductCard
                                        key={product.id}
                                        product={product}
                                        onAddToBag={addToBag}
                                    />
                                ))}
                            </div>
                        )}
                    </section>
                )}

                {activeTab === "profile" && (
                    <section className="account-section account-profile-card">
                        <h2>Profile & default delivery address</h2>
                        <p className="account-profile-note">
                            Changes here stay synced automatically with Checkout.
                        </p>

                        <form className="address-form" onSubmit={handleSaveProfile}>
                            {[
                                ["name", "Full name", "text"],
                                ["email", "Email (demo)", "email"],
                                ["phone", "Phone number", "tel"],
                                ["house", "House / Flat / Building", "text"],
                                ["area", "Area / Street", "text"],
                                ["city", "City", "text"],
                                ["pincode", "PIN code", "text"],
                            ].map(([field, label, type]) => (
                                <label key={field}>
                                    {label}
                                    <input
                                        type={type}
                                        name={field}
                                        value={profileForm[field] || ""}
                                        onChange={handleProfileChange}
                                        required
                                    />
                                </label>
                            ))}

                            <div className="address-form-actions">
                                <button type="submit">
                                    <Check size={16} /> Save changes
                                </button>
                            </div>
                        </form>

                        {savedMessage && (
                            <p className="coupon-success">{savedMessage}</p>
                        )}

                        <div className="account-reset-box">
                            <div>
                                <strong>Reset prototype data</strong>
                                <p>Clears saved orders, wishlist, bag, coupon, and resets profile to defaults.</p>
                            </div>
                            <button
                                type="button"
                                className="account-reset-btn"
                                onClick={handleResetDemo}
                            >
                                Reset demo
                            </button>
                        </div>
                    </section>
                )}
            </main>

            <footer className="footer">
                Made with ❤️ by Pradnya
            </footer>
        </div>
    );
}

export default Account;
