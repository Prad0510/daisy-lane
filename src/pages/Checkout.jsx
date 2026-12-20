
import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, MapPin, Pencil, Check, AlertCircle, RotateCcw } from "lucide-react";
import { useShop } from "../context/ShopContext.jsx";
import { calculateBagTotals, formatPrice } from "../utils/calculations.js";

function Checkout() {
    const { state, clearBag, addOrder, updateProfile } = useShop();
    const navigate = useNavigate();
    const orderTimerRef = useRef(null);
    const totals = calculateBagTotals(state.bag, state.coupon);

    useEffect(() => {
        return () => {
            if (orderTimerRef.current) {
                clearTimeout(orderTimerRef.current);
            }
        };
    }, []);

    const [address, setAddress] = useState({
        name: state.profile.name,
        phone: state.profile.phone,
        house: state.profile.house,
        area: state.profile.area,
        city: state.profile.city,
        pincode: state.profile.pincode,
    });

    useEffect(() => {
        setAddress({
            name: state.profile.name,
            phone: state.profile.phone,
            house: state.profile.house,
            area: state.profile.area,
            city: state.profile.city,
            pincode: state.profile.pincode,
        });
    }, [state.profile]);

    const [editingAddress, setEditingAddress] = useState(false);

    const [addressForm, setAddressForm] = useState(address);


    const [paymentMethod, setPaymentMethod] = useState("upi");
    const [upiOption, setUpiOption] = useState("Google Pay");
    const [upiId, setUpiId] = useState("");
    const [cardDetails, setCardDetails] = useState({
        number: "",
        expiry: "",
        cvv: "",
        name: "",
    });
    const [selectedBank, setSelectedBank] = useState("");
    const [paymentError, setPaymentError] = useState("");
    const [paymentFailure, setPaymentFailure] = useState("");
    const [isProcessing, setIsProcessing] = useState(false);

    const detectCardType = (number) => {
        const cleanNumber = number.replace(/\s/g, "");

        if (/^4/.test(cleanNumber)) return "Visa";
        if (/^5[1-5]/.test(cleanNumber)) return "Mastercard";
        if (/^(60|65|81|82|508)/.test(cleanNumber)) return "RuPay";

        return "";
    };

    const formatCardNumber = (value) => {
        return value
            .replace(/\D/g, "")
            .slice(0, 19)
            .replace(/(.{4})/g, "$1 ")
            .trim();
    };

    const handleCardChange = (e) => {
        const { name, value } = e.target;

        let formattedValue = value;

        if (name === "number") {
            formattedValue = formatCardNumber(value);
        }

        if (name === "expiry") {
            const digits = value.replace(/\D/g, "").slice(0, 4);
            formattedValue = digits.length > 2
                ? `${digits.slice(0, 2)}/${digits.slice(2)}`
                : digits;
        }

        if (name === "cvv") {
            formattedValue = value.replace(/\D/g, "").slice(0, 4);
        }

        setCardDetails((previous) => ({
            ...previous,
            [name]: formattedValue,
        }));
    };

    const validatePayment = () => {
        if (paymentMethod === "upi") {
            if (upiId.trim() !== "") {
                const upiPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z]{2,}$/;

                if (!upiPattern.test(upiId.trim())) {
                    return "Please enter a valid UPI ID.";
                }
            }
        }

        if (paymentMethod === "card") {
            const cardNumber = cardDetails.number.replace(/\s/g, "");
            const expiryMatch = cardDetails.expiry.match(/^(\d{2})\/(\d{2})$/);

            if (!cardDetails.name.trim()) {
                return "Please enter the cardholder name.";
            }

            if (!/^\d{13,19}$/.test(cardNumber)) {
                return "Please enter a valid card number.";
            }

            if (!expiryMatch) {
                return "Please enter expiry in MM/YY format.";
            }

            const month = Number(expiryMatch[1]);
            const year = 2000 + Number(expiryMatch[2]);
            const today = new Date();
            const expiryDate = new Date(year, month, 1);

            if (month < 1 || month > 12 || expiryDate <= new Date(today.getFullYear(), today.getMonth(), 1)) {
                return "Please enter a valid, future expiry date.";
            }

            if (!/^\d{3,4}$/.test(cardDetails.cvv)) {
                return "Please enter a valid CVV.";
            }
        }

        if (paymentMethod === "netbanking" && !selectedBank) {
            return "Please select your bank.";
        }

        if (paymentMethod === "cod" && totals.payable >= 5000) {
            return "Cash on Delivery is unavailable for orders of ₹5,000 or more.";
        }

        return "";
    };

    const getMockPaymentFailure = () => {
        if (paymentMethod === "upi" && upiId.trim().toLowerCase() === "fail@upi") {
            return "UPI payment failed for fail@upi. Your bank did not approve this request (simulated).";
        }
        if (paymentMethod === "card" && /^0{3,4}$/.test(cardDetails.cvv.trim())) {
            return "Card payment was declined by the issuing bank (simulated).";
        }
        return "";
    };

    const handlePlaceOrder = () => {
        if (isProcessing) return;

        const error = validatePayment();

        if (error) {
            setPaymentError(error);
            setPaymentFailure("");
            return;
        }

        setPaymentError("");
        setPaymentFailure("");
        setIsProcessing(true);

        const simulatedFailure = getMockPaymentFailure();

        orderTimerRef.current = setTimeout(() => {
            if (simulatedFailure) {
                setIsProcessing(false);
                setPaymentFailure(simulatedFailure);
                return;
            }

            const order = {
                id: `DL${Date.now().toString().slice(-8)}`,
                amount: totals.payable,
                totalMRP: totals.totalMRP,
                subtotal: totals.subtotal,
                productDiscount: totals.productDiscount,
                couponCode: totals.isCouponValid && state.coupon ? state.coupon.code : null,
                couponDiscount: totals.couponDiscount,
                deliveryFee: totals.deliveryFee,
                paymentMethod:
                    paymentMethod === "upi"
                        ? `UPI (${upiId.trim() ? upiId.trim() : upiOption})`
                        : paymentMethod === "card"
                            ? `Card (${detectCardType(cardDetails.number) || "Other"})`
                            : paymentMethod === "netbanking"
                                ? `Net Banking (${selectedBank})`
                                : "Cash on Delivery",
                address,
                items: state.bag,
                date: new Date().toLocaleString("en-IN"),
                deliveryDate: "Within 5–7 business days",
                currentStage: 0,
            };

            sessionStorage.setItem("daisy-lane-order", JSON.stringify(order));
            addOrder(order);
            clearBag();
            navigate("/success", { replace: true });
        }, 1200);
    };

    const handleAddressChange = (e) => {
        setAddressForm({
            ...addressForm,
            [e.target.name]: e.target.value,
        });
    };

    const saveAddress = (e) => {
        e.preventDefault();
        setAddress(addressForm);
        updateProfile(addressForm);
        setEditingAddress(false);
    };

    if (state.bag.length === 0) {
        return (
            <main className="checkout-empty">
                <h2>Your bag is empty</h2>
                <Link to="/">Continue shopping</Link>
            </main>
        );
    }

    return (
        <div className="checkout-page">
            <header className="checkout-header">
                <Link to="/bag" className="back-link">
                    <ArrowLeft size={18} /> Back to bag
                </Link>

                <Link to="/" className="checkout-logo">
                    daisy lane<span>.</span>
                </Link>

                <p>SECURE CHECKOUT</p>
            </header>

            <main className="checkout-container">
                <div className="checkout-main">
                    <div className="checkout-heading">
                        <p className="section-eyebrow">ALMOST YOURS</p>
                        <h1>Checkout</h1>
                        <p>Just a few more steps to your happy mail.</p>
                    </div>

                    <section className="checkout-section">
                        <div className="checkout-section-title">
                            <div>
                                <span className="step-number">01</span>
                                <h2>Delivery address</h2>
                            </div>

                            {!editingAddress && (
                                <button
                                    className="edit-address-btn"
                                    onClick={() => {
                                        setAddressForm(address);
                                        setEditingAddress(true);
                                    }}
                                >
                                    <Pencil size={15} /> Change
                                </button>
                            )}
                        </div>

                        {editingAddress ? (
                            <form className="address-form" onSubmit={saveAddress}>
                                {[
                                    ["name", "Full name"],
                                    ["phone", "Phone number"],
                                    ["house", "House / Flat / Building"],
                                    ["area", "Area / Street"],
                                    ["city", "City"],
                                    ["pincode", "PIN code"],
                                ].map(([field, label]) => (
                                    <label key={field}>
                                        {label}
                                        <input
                                            name={field}
                                            value={addressForm[field]}
                                            onChange={handleAddressChange}
                                            required
                                        />
                                    </label>
                                ))}

                                <div className="address-form-actions">
                                    <button type="button" onClick={() => setEditingAddress(false)}>
                                        Cancel
                                    </button>
                                    <button type="submit">
                                        <Check size={16} /> Save address
                                    </button>
                                </div>
                            </form>
                        ) : (
                            <div className="address-card">
                                <div className="address-icon">
                                    <MapPin size={20} />
                                </div>

                                <div className="address-details">
                                    <h3>{address.name}</h3>
                                    <p>{address.house}, {address.area}</p>
                                    <p>{address.city} - {address.pincode}</p>
                                    <p>Phone: {address.phone}</p>
                                    <span className="address-type">HOME</span>
                                </div>
                            </div>
                        )}
                    </section>


                    <section className="checkout-section payment-section">
                        <div className="checkout-section-title">
                            <div>
                                <span className="step-number">02</span>
                                <h2>Payment method</h2>
                            </div>
                        </div>

                        <div className="payment-options">
                            {[
                                { id: "upi", label: "UPI", description: "Google Pay, PhonePe, Paytm" },
                                { id: "card", label: "Credit / Debit Card", description: "Visa, Mastercard, RuPay" },
                                { id: "netbanking", label: "Net Banking", description: "Pay using your bank account" },
                                { id: "cod", label: "Cash on Delivery", description: "Pay when your order arrives" },
                            ].map((method) => (
                                <button
                                    key={method.id}
                                    type="button"
                                    className={`payment-option ${paymentMethod === method.id ? "selected" : ""}`}
                                    onClick={() => {
                                        setPaymentMethod(method.id);
                                        setPaymentError("");
                                        setPaymentFailure("");
                                    }}
                                    disabled={method.id === "cod" && totals.payable >= 5000}
                                >
                                    <span className="payment-radio">
                                        {paymentMethod === method.id ? "●" : ""}
                                    </span>
                                    <span>
                                        <strong>{method.label}</strong>
                                        <small>{method.description}</small>
                                        {method.id === "cod" && totals.payable >= 5000 && (
                                            <small className="payment-warning">
                                                Not available for orders of ₹5,000 or more
                                            </small>
                                        )}
                                    </span>
                                </button>
                            ))}
                        </div>

                        {paymentMethod === "upi" && (
                            <div className="payment-details">
                                <h3>Choose your UPI app</h3>

                                <div className="upi-apps">
                                    {["Google Pay", "PhonePe", "Paytm"].map((app) => (
                                        <button
                                            type="button"
                                            key={app}
                                            className={upiOption === app ? "active" : ""}
                                            onClick={() => setUpiOption(app)}
                                        >
                                            {app}
                                        </button>
                                    ))}
                                </div>

                                <label className="payment-label">
                                    Or enter your UPI ID
                                    <input
                                        type="text"
                                        placeholder="yourname@bank"
                                        value={upiId}
                                        onChange={(e) => {
                                            setUpiId(e.target.value);
                                            if (paymentFailure) setPaymentFailure("");
                                        }}
                                    />
                                    <small className="mock-payment-note">
                                        Tip: Enter <code>fail@upi</code> to test a failed payment &amp; retry flow.
                                    </small>
                                </label>
                            </div>
                        )}

                        {paymentMethod === "card" && (
                            <div className="payment-details">
                                <h3>Card details</h3>

                                <label className="payment-label">
                                    Cardholder name
                                    <input
                                        name="name"
                                        placeholder="Name on card"
                                        value={cardDetails.name}
                                        onChange={handleCardChange}
                                    />
                                </label>

                                <label className="payment-label">
                                    Card number
                                    <input
                                        name="number"
                                        placeholder="1234 5678 9012 3456"
                                        value={cardDetails.number}
                                        onChange={handleCardChange}
                                        inputMode="numeric"
                                    />
                                    {detectCardType(cardDetails.number) && (
                                        <small className="card-type">
                                            {detectCardType(cardDetails.number)} card detected
                                        </small>
                                    )}
                                </label>

                                <div className="card-input-row">
                                    <label className="payment-label">
                                        Expiry (MM/YY)
                                        <input
                                            name="expiry"
                                            placeholder="MM/YY"
                                            value={cardDetails.expiry}
                                            onChange={handleCardChange}
                                            inputMode="numeric"
                                        />
                                    </label>

                                    <label className="payment-label">
                                        CVV
                                        <input
                                            name="cvv"
                                            type="password"
                                            placeholder="CVV"
                                            value={cardDetails.cvv}
                                            onChange={handleCardChange}
                                            inputMode="numeric"
                                        />
                                    </label>
                                </div>

                                <p className="mock-payment-note">
                                    Demo checkout only. Do not enter real card details.
                                </p>
                            </div>
                        )}

                        {paymentMethod === "netbanking" && (
                            <div className="payment-details">
                                <h3>Select your bank</h3>

                                <div className="upi-apps">
                                    {[
                                        "State Bank of India",
                                        "HDFC Bank",
                                        "ICICI Bank",
                                        "Axis Bank",
                                    ].map((bank) => (
                                        <button
                                            type="button"
                                            key={bank}
                                            className={selectedBank === bank ? "active" : ""}
                                            onClick={() => {
                                                setSelectedBank(bank);
                                                setPaymentError("");
                                                setPaymentFailure("");
                                            }}
                                        >
                                            {bank}
                                        </button>
                                    ))}
                                </div>

                                <select
                                    value={selectedBank}
                                    onChange={(e) => {
                                        setSelectedBank(e.target.value);
                                        setPaymentError("");
                                        setPaymentFailure("");
                                    }}
                                    aria-label="Choose a bank"
                                >
                                    <option value="">Choose another bank</option>
                                    {[
                                        "State Bank of India",
                                        "HDFC Bank",
                                        "ICICI Bank",
                                        "Axis Bank",
                                        "Kotak Mahindra Bank",
                                        "Punjab National Bank",
                                        "Bank of Baroda",
                                        "Canara Bank",
                                        "Union Bank of India",
                                        "IDFC FIRST Bank",
                                    ].map((bank) => (
                                        <option key={bank} value={bank}>{bank}</option>
                                    ))}
                                </select>
                            </div>
                        )}

                        {paymentMethod === "cod" && (
                            <div className="payment-details">
                                <p>Pay {formatPrice(totals.payable)} in cash when your order is delivered.</p>
                            </div>
                        )}

                        {paymentError && (
                            <p className="payment-error">{paymentError}</p>
                        )}

                        {paymentFailure && (
                            <div className="payment-failure-banner" role="alert">
                                <AlertCircle size={18} />
                                <div className="payment-failure-body">
                                    <strong>Payment failed</strong>
                                    <p>{paymentFailure}</p>
                                    <p className="payment-failure-hint">
                                        Update your UPI ID (or switch payment method) and try again. Your bag is untouched.
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    className="payment-retry-btn"
                                    onClick={handlePlaceOrder}
                                    disabled={isProcessing}
                                >
                                    <RotateCcw size={14} /> Retry payment
                                </button>
                            </div>
                        )}
                    </section>

                </div>

                <aside className="checkout-summary">
                    <h2>Order summary</h2>

                    <div className="summary-items">
                        {state.bag.map((item) => (
                            <div className="summary-item" key={`${item.id}-${item.size}`}>
                                <img src={item.image} alt={item.name} />
                                <div>
                                    <h4>{item.name}</h4>
                                    <p>Size: {item.size} · Qty: {item.quantity}</p>
                                </div>
                                <strong>{formatPrice(item.price * item.quantity)}</strong>
                            </div>
                        ))}
                    </div>

                    <div className="summary-divider" />

                    <div className="summary-row">
                        <span>Total MRP</span>
                        <span>{formatPrice(totals.totalMRP)}</span>
                    </div>

                    <div className="summary-row discount-row">
                        <span>Product discount</span>
                        <span>-{formatPrice(totals.productDiscount)}</span>
                    </div>

                    <div className="summary-row">
                        <span>
                            Coupon discount
                            {totals.isCouponValid && state.coupon
                                ? ` (${state.coupon.code})`
                                : ""}
                        </span>
                        <span>-{formatPrice(totals.couponDiscount)}</span>
                    </div>

                    <div className="summary-row">
                        <span>Delivery fee</span>
                        <span>{totals.deliveryFee === 0 ? "FREE" : formatPrice(totals.deliveryFee)}</span>
                    </div>

                    <div className="summary-divider" />

                    <div className="summary-total">
                        <span>Payable amount</span>
                        <strong>{formatPrice(totals.payable)}</strong>
                    </div>

                    <p className="checkout-note">
                        Your order details and final amount will be confirmed before payment.
                    </p>

                    <button
                        className="place-order-btn"
                        onClick={handlePlaceOrder}
                        disabled={isProcessing || validatePayment() !== ""}
                    >
                        {isProcessing
                            ? "Processing your order..."
                            : `Pay ${formatPrice(totals.payable)}`}
                    </button>

                    <p className="secure-payment-text">
                        ♡ Your little shopping moment is almost here!
                    </p>

                </aside>
            </main>

            <footer className="checkout-footer">
                Made with ❤️ by Pradnya
            </footer>

            <div className="mobile-sticky-pay">
                <div>
                    <span>Payable</span>
                    <strong>{formatPrice(totals.payable)}</strong>
                </div>
                <button
                    type="button"
                    className="place-order-btn"
                    onClick={handlePlaceOrder}
                    disabled={isProcessing || validatePayment() !== ""}
                >
                    {isProcessing
                        ? "Processing..."
                        : `Pay ${formatPrice(totals.payable)}`}
                </button>
            </div>
        </div>
    );
}

export default Checkout;
