export function formatPrice(amount) {
    return `₹${Number(amount || 0).toLocaleString("en-IN")}`;
}

export function getEligibleSubtotal(bag, scope = "all") {
    return bag
        .filter((item) => {
            if (scope === "christmas") return Boolean(item.isChristmas);
            if (scope === "newArrival") return Boolean(item.isNewArrival);
            return true;
        })
        .reduce((total, item) => total + item.price * item.quantity, 0);
}

export function isCouponExpired(coupon) {
    if (!coupon?.expiry) return false;

    const couponDate = new Date(
        coupon.expiry.replace(/(\d{2}) (\w{3}) (\d{4})/, "$2 $1, $3")
    );
    couponDate.setHours(23, 59, 59, 999);

    return Number.isNaN(couponDate.getTime()) ? false : couponDate < new Date();
}

export function validateCoupon(coupon, bag) {
    if (!coupon) return "";

    if (isCouponExpired(coupon)) {
        return "This coupon has expired.";
    }

    const scope = coupon.scope || "all";
    const eligibleSubtotal = getEligibleSubtotal(bag, scope);

    if (scope === "christmas" && eligibleSubtotal === 0) {
        return "Add a Christmas Festive Edit piece to unlock this offer.";
    }

    if (scope === "newArrival" && eligibleSubtotal === 0) {
        return "Add a New Arrival piece to unlock this offer.";
    }

    if (eligibleSubtotal < (coupon.minOrder || 0)) {
        const label =
            scope === "christmas"
                ? " in Christmas Festive items"
                : scope === "newArrival"
                    ? " in New Arrival items"
                    : "";
        return `Add ${formatPrice(coupon.minOrder - eligibleSubtotal)} more${label} to use this coupon.`;
    }

    return "";
}

export function validateManualCouponCode(rawCode, bag, couponsList, activeCoupon = null) {
    const code = String(rawCode || "").trim().toUpperCase();

    if (!code) {
        return { coupon: null, error: "Please enter a coupon code." };
    }

    if (!/^[A-Z0-9]{3,20}$/.test(code)) {
        return {
            coupon: null,
            error: "Enter a valid code using only letters and numbers (e.g. XMAS25).",
        };
    }

    if (!Array.isArray(bag) || bag.length === 0) {
        return {
            coupon: null,
            error: "Your bag is empty. Add items to your bag before applying a coupon.",
        };
    }

    const coupon = couponsList.find((item) => item.code === code);
    if (!coupon) {
        return {
            coupon: null,
            error: `Coupon "${code}" is invalid. Please check the code and try again.`,
        };
    }

    if (activeCoupon?.code === coupon.code) {
        return {
            coupon: null,
            error: `${coupon.code} is already applied to your bag.`,
        };
    }

    const reason = validateCoupon(coupon, bag);
    if (reason) {
        return { coupon: null, error: reason };
    }

    return { coupon, error: "" };
}

export function calculateBagTotals(bag, coupon = null) {
    const totalMRP = bag.reduce(
        (total, item) => total + item.mrp * item.quantity,
        0
    );

    const subtotal = bag.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    const productDiscount = Math.max(0, totalMRP - subtotal);

    const deliveryFee = subtotal >= 999 || subtotal === 0 ? 0 : 49;

    const isCouponValid = Boolean(coupon) && validateCoupon(coupon, bag) === "";
    let couponDiscount = 0;

    if (isCouponValid) {
        const eligibleSubtotal = getEligibleSubtotal(bag, coupon.scope || "all");

        if (eligibleSubtotal > 0) {
            if (coupon.type === "flat") {
                couponDiscount = Math.min(coupon.discount, eligibleSubtotal);
            } else if (coupon.type === "percentage") {
                couponDiscount = Math.min(
                    Math.round((eligibleSubtotal * coupon.discount) / 100),
                    coupon.maxDiscount ?? Infinity
                );
            }
        }
    }

    const payable = Math.max(0, subtotal - couponDiscount + deliveryFee);

    return {
        totalMRP,
        subtotal,
        productDiscount,
        deliveryFee,
        couponDiscount,
        payable,
        isCouponValid,
    };
}
