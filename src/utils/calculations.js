export function getEligibleSubtotal(bag, scope = "all") {
    return bag
        .filter((item) => {
            if (scope === "christmas") return Boolean(item.isChristmas);
            if (scope === "newArrival") return Boolean(item.isNewArrival);
            return true;
        })
        .reduce((total, item) => total + item.price * item.quantity, 0);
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

    const productDiscount = totalMRP - subtotal;

    const deliveryFee = subtotal >= 999 || subtotal === 0 ? 0 : 49;

    let couponDiscount = 0;

    if (coupon) {
        const eligibleSubtotal = getEligibleSubtotal(bag, coupon.scope || "all");

        if (eligibleSubtotal > 0) {
            if (coupon.type === "flat") {
                couponDiscount = Math.min(coupon.discount, eligibleSubtotal);
            } else if (coupon.type === "percentage") {
                couponDiscount = Math.min(
                    Math.round((eligibleSubtotal * coupon.discount) / 100),
                    coupon.maxDiscount
                );
            }
        }
    }

    const payable = Math.max(
        0,
        subtotal - couponDiscount + deliveryFee
    );

    return {
        totalMRP,
        subtotal,
        productDiscount,
        deliveryFee,
        couponDiscount,
        payable,
    };
}
