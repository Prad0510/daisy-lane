
import { Link } from "react-router-dom";
import { Minus, Plus, Trash2, ArrowLeft, Tag, ArrowRight } from "lucide-react";
import { useShop } from "../context/ShopContext.jsx";
import { calculateBagTotals, formatPrice } from "../utils/calculations.js";

function Bag() {
    const {
        state,
        updateQuantity,
        removeFromBag,
        removeCoupon,
        dismissCouponNotice,
        bagCount,
    } = useShop();

    const totals = calculateBagTotals(state.bag, state.coupon);

    const amountForFreeDelivery = Math.max(0, 999 - totals.subtotal);

    return (
        <div className="bag-page">
            <header className="bag-header">
                <Link to="/" className="logo">daisy lane<span>.</span></Link>
                <Link to="/" className="back-link">
                    <ArrowLeft size={16} /> Continue shopping
                </Link>
            </header>

            <main className="bag-container">
                <div className="bag-title">
                    <div>
                        <p className="section-eyebrow">YOUR LITTLE COLLECTION</p>
                        <h1>Shopping bag</h1>
                        <p>{bagCount} {bagCount === 1 ? "item" : "items"} in your bag</p>
                    </div>
                </div>

                {state.couponNotice && (
                    <div className="coupon-notice" role="status">
                        <span>{state.couponNotice}</span>
                        <button type="button" onClick={dismissCouponNotice}>
                            Dismiss
                        </button>
                    </div>
                )}

                {state.bag.length === 0 ? (
                    <div className="empty-bag">
                        <div className="empty-bag-icon">♡</div>
                        <h2>Your bag is feeling lonely!</h2>
                        <p>Looks like you haven't added anything lovely yet.</p>
                        <Link to="/" className="shop-button">
                            Explore the collection
                        </Link>
                    </div>
                ) : (
                    <div className="bag-layout">
                        <section className="bag-items">
                            {state.bag.map((item) => (
                                <article
                                    className="bag-item"
                                    key={`${item.id}-${item.size}`}
                                >
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="bag-item-image"
                                    />

                                    <div className="bag-item-details">
                                        <p className="product-brand">{item.brand}</p>
                                        <h3>{item.name}</h3>
                                        <p className="bag-item-size">
                                            Size: <strong>{item.size}</strong>
                                        </p>

                                        <div className="bag-item-prices">
                                            <strong>{formatPrice(item.price)}</strong>
                                            {item.mrp > item.price && (
                                                <span>{formatPrice(item.mrp)}</span>
                                            )}
                                            {item.isNewArrival && (
                                                <small className="bag-new-arrival-pill">New Arrival</small>
                                            )}
                                        </div>

                                        <div className="bag-item-actions">
                                            <div className="quantity-control">
                                                <button
                                                    onClick={() =>
                                                        updateQuantity(
                                                            item.id,
                                                            item.size,
                                                            item.quantity - 1
                                                        )
                                                    }
                                                    aria-label="Decrease quantity"
                                                >
                                                    <Minus size={14} />
                                                </button>

                                                <span>{item.quantity}</span>

                                                <button
                                                    onClick={() =>
                                                        updateQuantity(
                                                            item.id,
                                                            item.size,
                                                            item.quantity + 1
                                                        )
                                                    }
                                                    aria-label="Increase quantity"
                                                >
                                                    <Plus size={14} />
                                                </button>
                                            </div>

                                            <button
                                                className="remove-item"
                                                onClick={() =>
                                                    removeFromBag(item.id, item.size)
                                                }
                                            >
                                                <Trash2 size={15} /> Remove
                                            </button>
                                        </div>
                                    </div>
                                </article>
                            ))}
                        </section>

                        <aside className="price-card">
                            <h2>Order summary</h2>

                            <div className="delivery-message">
                                {amountForFreeDelivery > 0 ? (
                                    <p>
                                        Add <strong>{formatPrice(amountForFreeDelivery)}</strong>
                                        {" "}more for free delivery!
                                    </p>
                                ) : (
                                    <p>Yay! You've unlocked free delivery ♡</p>
                                )}
                            </div>

                            <div className="price-row">
                                <span>Total MRP</span>
                                <span>{formatPrice(totals.totalMRP)}</span>
                            </div>

                            <div className="price-row discount-row">
                                <span>Product discount</span>
                                <span>-{formatPrice(totals.productDiscount)}</span>
                            </div>

                            <div className="price-row">
                                <span>
                                    Coupon discount
                                    {state.coupon ? ` (${state.coupon.code})` : ""}
                                </span>
                                <span>-{formatPrice(totals.couponDiscount)}</span>
                            </div>

                            <div className="price-row">
                                <span>Delivery fee</span>
                                <span>
                                    {totals.deliveryFee === 0
                                        ? "FREE"
                                        : formatPrice(totals.deliveryFee)}
                                </span>
                            </div>

                            <div className="coupon-entry">
                                <div>
                                    <Tag size={17} />
                                    <span>
                                        {state.coupon
                                            ? `Applied: ${state.coupon.code}`
                                            : "Have a coupon?"}
                                    </span>
                                </div>

                                {state.coupon ? (
                                    <button onClick={removeCoupon}>Remove</button>
                                ) : (
                                    <Link to="/coupons">Apply</Link>
                                )}
                            </div>

                            <div className="price-total">
                                <strong>Amount payable</strong>
                                <strong>{formatPrice(totals.payable)}</strong>
                            </div>

                            <Link to="/checkout" className="checkout-button">
                                Proceed to checkout <ArrowRight size={17} />
                            </Link>

                            <p className="secure-note">
                                ♡ A little happiness, packed with love.
                            </p>
                        </aside>
                    </div>
                )}
            </main>

            <footer className="footer">
                Made with ❤️ by Pradnya
            </footer>
        </div>
    );
}

export default Bag;
