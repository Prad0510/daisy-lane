
import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { Check, Package, ArrowRight, ShoppingBag } from "lucide-react";
import { useShop } from "../context/ShopContext.jsx";
import OrderTimeline from "../components/OrderTimeline.jsx";

function Success() {
    const { state, removeFromBag, removeCoupon } = useShop();
    const [order, setOrder] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const savedOrder = sessionStorage.getItem("daisy-lane-order");

        if (savedOrder) {
            setOrder(JSON.parse(savedOrder));
        }
    }, []);

    const handleContinueShopping = () => {
        state.bag.forEach((item) => {
            removeFromBag(item.id, item.size);
        });

        removeCoupon();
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
                            <strong>₹{order.amount}</strong>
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

                                <strong>₹{item.price * item.quantity}</strong>
                            </div>
                        ))}
                    </div>
                    <OrderTimeline currentStage={0} />
                </div>

                <button
                    className="continue-shopping-btn"
                    onClick={handleContinueShopping}
                >
                    <ShoppingBag size={17} />
                    Continue shopping
                    <ArrowRight size={17} />
                </button>

                <p className="success-footer-note">
                    Made with ❤️ by Pradnya
                </p>
            </main>
        </div>
    );
}

export default Success;
