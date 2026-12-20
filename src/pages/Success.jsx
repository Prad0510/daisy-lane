
import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { Check, Package, ArrowRight, ShoppingBag, Download, Share2 } from "lucide-react";
import { useShop } from "../context/ShopContext.jsx";
import { formatPrice } from "../utils/calculations.js";
import OrderTimeline from "../components/OrderTimeline.jsx";

function buildReceiptText(order) {
    const lines = [
        "====================================",
        "         DAISY LANE RECEIPT",
        "====================================",
        `Order ID       : ${order.id}`,
        `Date           : ${order.date}`,
        `Payment Method : ${order.paymentMethod}`,
        `Status         : ${order.status === "cancelled" ? "CANCELLED" : "CONFIRMED"}`,
        "",
        "Delivering To:",
        `  ${order.address.name}`,
        `  ${order.address.house}, ${order.address.area}`,
        `  ${order.address.city} - ${order.address.pincode}`,
        `  Phone: ${order.address.phone}`,
        "",
        "Items:",
        ...order.items.map(
            (item) =>
                `  - ${item.name} (Size: ${item.size}, Qty: ${item.quantity}) : ${formatPrice(item.price * item.quantity)}`
        ),
        "",
    ];

    if (order.totalMRP != null) {
        lines.push(
            `Total MRP       : ${formatPrice(order.totalMRP)}`,
            `Product Discount: -${formatPrice(order.productDiscount)}`,
            `Coupon Discount : -${formatPrice(order.couponDiscount)}${order.couponCode ? ` (${order.couponCode})` : ""}`,
            `Delivery Fee    : ${order.deliveryFee === 0 ? "FREE" : formatPrice(order.deliveryFee)}`
        );
    }

    lines.push(
        "------------------------------------",
        `Total Paid      : ${formatPrice(order.amount)}`,
        "====================================",
        "Thank you for shopping with daisy lane."
    );

    return lines.join("\n");
}

function Success() {
    const { showToast } = useShop();
    const [order, setOrder] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const savedOrder = sessionStorage.getItem("daisy-lane-order");

        if (savedOrder) {
            try {
                setOrder(JSON.parse(savedOrder));
            } catch {
                setOrder(null);
            }
        }
    }, []);

    const handleDownloadReceipt = () => {
        if (!order) return;
        const receipt = buildReceiptText(order);
        const blob = new Blob([receipt], { type: "text/plain;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `daisy-lane-receipt-${order.id}.txt`;
        document.body.appendChild(link);
        link.click();
        link.remove();
        URL.revokeObjectURL(url);

        showToast({
            type: "success",
            title: "Receipt downloaded",
            message: `Saved daisy-lane-receipt-${order.id}.txt`,
        });
    };

    const handleShareReceipt = async () => {
        if (!order) return;
        const receipt = buildReceiptText(order);

        if (navigator.share) {
            try {
                await navigator.share({
                    title: `Daisy Lane Receipt - ${order.id}`,
                    text: receipt,
                });
                return;
            } catch (err) {
                if (err?.name === "AbortError") return;
            }
        }

        try {
            await navigator.clipboard.writeText(receipt);
            showToast({
                type: "success",
                title: "Receipt copied",
                message: `Receipt for ${order.id} copied to clipboard.`,
            });
        } catch {
            showToast({
                type: "warning",
                title: "Unable to share",
                message: "Please use Download receipt instead.",
            });
        }
    };

    const handleContinueShopping = () => {
        sessionStorage.removeItem("daisy-lane-order");
        navigate("/");
    };

    if (!order) {
        return (
            <div className="success-empty">
                <h2>No recent order found</h2>
                <Link to="/">Continue shopping</Link>
            </div>
        );
    }

    return (
        <div className="success-page">
            <header className="success-header">
                <Link to="/" className="checkout-logo">
                    daisy lane<span>.</span>
                </Link>
            </header>

            <main className="success-container">
                <div className="success-icon">
                    <Check size={35} strokeWidth={2.5} />
                </div>

                <p className="success-eyebrow">A LITTLE SOMETHING TO CELEBRATE</p>

                <h1>Yay! Your order is placed.</h1>

                <p className="success-message">
                    Thank you for shopping with daisy lane.
                    Your new favourites will be on their way soon!
                </p>

                <div className="order-confirmation-card">
                    <div className="order-confirmation-heading">
                        <div>
                            <Package size={20} />
                            <span>Order confirmed</span>
                        </div>
                        <span className="confirmed-label">CONFIRMED</span>
                    </div>

                    <div className="order-id-section">
                        <span>ORDER ID</span>
                        <strong>{order.id}</strong>
                    </div>

                    <div className="success-details-grid">
                        <div>
                            <span>Amount</span>
                            <strong>{formatPrice(order.amount)}</strong>
                        </div>

                        <div>
                            <span>Payment method</span>
                            <strong>{order.paymentMethod}</strong>
                        </div>

                        <div>
                            <span>Order date</span>
                            <strong>{order.date}</strong>
                        </div>

                        <div>
                            <span>Estimated delivery</span>
                            <strong>{order.deliveryDate}</strong>
                        </div>
                    </div>

                    <div className="success-address">
                        <h3>Delivering to</h3>
                        <strong>{order.address.name}</strong>
                        <p>
                            {order.address.house}, {order.address.area},
                            {" "}{order.address.city} - {order.address.pincode}
                        </p>
                        <p>Phone: {order.address.phone}</p>
                    </div>

                    <div className="success-products">
                        <h3>Your lovely picks</h3>

                        {order.items.map((item) => (
                            <div
                                className="success-product"
                                key={`${item.id}-${item.size}`}
                            >
                                <img src={item.image} alt={item.name} />

                                <div>
                                    <strong>{item.name}</strong>
                                    <p>Size: {item.size} · Qty: {item.quantity}</p>
                                </div>

                                <strong>{formatPrice(item.price * item.quantity)}</strong>
                            </div>
                        ))}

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
                                    <span>Total paid</span>
                                    <strong>{formatPrice(order.amount)}</strong>
                                </div>
                            </div>
                        )}
                    </div>
                    <OrderTimeline currentStage={0} />
                </div>

                <div className="receipt-actions">
                    <button
                        type="button"
                        className="receipt-action-btn"
                        onClick={handleDownloadReceipt}
                    >
                        <Download size={16} />
                        Download receipt
                    </button>

                    <button
                        type="button"
                        className="receipt-action-btn"
                        onClick={handleShareReceipt}
                    >
                        <Share2 size={16} />
                        Share receipt
                    </button>
                </div>

                <button
                    className="continue-shopping-btn"
                    onClick={handleContinueShopping}
                >
                    <ShoppingBag size={17} />
                    Continue shopping
                    <ArrowRight size={17} />
                </button>

                <Link to="/account" className="view-orders-link">
                    View all orders in Account
                </Link>

                <p className="success-footer-note">
                    Made with ❤️ by Pradnya
                </p>
            </main>
        </div>
    );
}

export default Success;
