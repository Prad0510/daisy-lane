import { createContext, useContext, useReducer, useEffect, useRef, useState } from "react";
import products from "../data/products.js";
import coupons from "../data/coupons.js";
import { validateCoupon } from "../utils/calculations.js";

const BAG_STORAGE_KEY = "daisy-lane-bag";
const COUPON_STORAGE_KEY = "daisy-lane-coupon";
const ORDERS_STORAGE_KEY = "daisy-lane-orders";
const WISHLIST_STORAGE_KEY = "daisy-lane-wishlist";
const PROFILE_STORAGE_KEY = "daisy-lane-profile";

export const DEFAULT_PROFILE = {
    name: "Pradnya",
    email: "pradnya@daisylane.demo",
    phone: "9876543210",
    house: "Flat 402, Green Heights",
    area: "Sector 15, Vashi",
    city: "Navi Mumbai",
    pincode: "400703",
};

const ShopContext = createContext();

function safeParseJSON(value, fallback) {
    if (!value) return fallback;
    try {
        return JSON.parse(value);
    } catch {
        return fallback;
    }
}

function hydrateBag(rawBag) {
    if (!Array.isArray(rawBag)) return [];

    return rawBag
        .filter(
            (item) =>
                item &&
                typeof item === "object" &&
                item.id != null &&
                typeof item.size === "string" &&
                Number(item.quantity) > 0
        )
        .map((item) => {
            const latestProduct = products.find((p) => p.id === item.id);
            const quantity = Math.max(1, Math.floor(Number(item.quantity)));

            if (latestProduct) {
                return {
                    ...latestProduct,
                    size: item.size,
                    quantity,
                };
            }

            return {
                ...item,
                quantity,
            };
        });
}

function hydrateCoupon(rawCoupon, bag) {
    if (!rawCoupon || !rawCoupon.code) return null;

    const latestCoupon = coupons.find((c) => c.code === rawCoupon.code);
    if (!latestCoupon) return null;

    return validateCoupon(latestCoupon, bag) === "" ? latestCoupon : null;
}

function hydrateOrders(rawOrders) {
    if (!Array.isArray(rawOrders)) return [];
    return rawOrders.filter(
        (order) => order && typeof order === "object" && order.id && Array.isArray(order.items)
    );
}

function hydrateWishlist(rawWishlist) {
    if (!Array.isArray(rawWishlist)) return [];
    const validIds = new Set(products.map((p) => p.id));
    return [...new Set(rawWishlist.filter((id) => validIds.has(id)))];
}

function hydrateProfile(rawProfile) {
    if (!rawProfile || typeof rawProfile !== "object") {
        return { ...DEFAULT_PROFILE };
    }
    return {
        ...DEFAULT_PROFILE,
        ...rawProfile,
    };
}

function loadInitialState() {
    const rawBag = safeParseJSON(localStorage.getItem(BAG_STORAGE_KEY), []);
    const bag = hydrateBag(rawBag);

    const rawCoupon = safeParseJSON(localStorage.getItem(COUPON_STORAGE_KEY), null);
    const coupon = hydrateCoupon(rawCoupon, bag);

    const orders = hydrateOrders(
        safeParseJSON(localStorage.getItem(ORDERS_STORAGE_KEY), [])
    );
    const wishlist = hydrateWishlist(
        safeParseJSON(localStorage.getItem(WISHLIST_STORAGE_KEY), [])
    );
    const profile = hydrateProfile(
        safeParseJSON(localStorage.getItem(PROFILE_STORAGE_KEY), null)
    );

    return {
        bag,
        coupon,
        couponNotice: "",
        orders,
        wishlist,
        profile,
    };
}

function syncCouponWithBag(bag, coupon) {
    if (!coupon) {
        return { coupon: null, couponNotice: "" };
    }

    const reason = validateCoupon(coupon, bag);
    if (reason) {
        return {
            coupon: null,
            couponNotice: `${coupon.code} was removed: ${reason}`,
        };
    }

    return { coupon, couponNotice: "" };
}

function shopReducer(state, action) {
    switch (action.type) {
        case "ADD_TO_BAG": {
            const existing = state.bag.find(
                (item) =>
                    item.id === action.product.id &&
                    item.size === action.size
            );

            const updatedBag = existing
                ? state.bag.map((item) =>
                    item.id === action.product.id && item.size === action.size
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                )
                : [
                    ...state.bag,
                    { ...action.product, size: action.size, quantity: 1 },
                ];

            const synced = syncCouponWithBag(updatedBag, state.coupon);

            return {
                ...state,
                bag: updatedBag,
                coupon: synced.coupon,
                couponNotice: synced.couponNotice,
            };
        }

        case "UPDATE_QUANTITY": {
            const nextQty = Math.max(0, Math.floor(Number(action.quantity) || 0));
            const updatedBag = state.bag
                .map((item) =>
                    item.id === action.id && item.size === action.size
                        ? { ...item, quantity: nextQty }
                        : item
                )
                .filter((item) => item.quantity > 0);

            const synced = syncCouponWithBag(updatedBag, state.coupon);

            return {
                ...state,
                bag: updatedBag,
                coupon: synced.coupon,
                couponNotice: synced.couponNotice,
            };
        }

        case "REMOVE_FROM_BAG": {
            const updatedBag = state.bag.filter(
                (item) => !(item.id === action.id && item.size === action.size)
            );

            const synced = syncCouponWithBag(updatedBag, state.coupon);

            return {
                ...state,
                bag: updatedBag,
                coupon: synced.coupon,
                couponNotice: synced.couponNotice,
            };
        }

        case "UPDATE_SIZE": {
            const { id, oldSize, newSize } = action;
            if (!newSize || oldSize === newSize) return state;

            const targetExisting = state.bag.find(
                (item) => item.id === id && item.size === newSize
            );
            const sourceItem = state.bag.find(
                (item) => item.id === id && item.size === oldSize
            );
            if (!sourceItem) return state;

            const updatedBag = targetExisting
                ? state.bag
                    .map((item) =>
                        item.id === id && item.size === newSize
                            ? { ...item, quantity: item.quantity + sourceItem.quantity }
                            : item
                    )
                    .filter((item) => !(item.id === id && item.size === oldSize))
                : state.bag.map((item) =>
                    item.id === id && item.size === oldSize
                        ? { ...item, size: newSize }
                        : item
                );

            return {
                ...state,
                bag: updatedBag,
            };
        }

        case "APPLY_COUPON": {
            const reason = validateCoupon(action.coupon, state.bag);
            if (reason) {
                return {
                    ...state,
                    couponNotice: reason,
                };
            }

            return {
                ...state,
                coupon: action.coupon,
                couponNotice: "",
            };
        }

        case "REMOVE_COUPON":
            return {
                ...state,
                coupon: null,
                couponNotice: "",
            };

        case "CLEAR_BAG":
            return {
                ...state,
                bag: [],
                coupon: null,
                couponNotice: "",
            };

        case "DISMISS_COUPON_NOTICE":
            return {
                ...state,
                couponNotice: "",
            };

        case "ADD_ORDER": {
            if (!action.order?.id) return state;
            const filtered = state.orders.filter((o) => o.id !== action.order.id);
            return {
                ...state,
                orders: [action.order, ...filtered],
            };
        }

        case "CANCEL_ORDER": {
            return {
                ...state,
                orders: state.orders.map((order) =>
                    order.id === action.orderId
                        ? {
                            ...order,
                            status: "cancelled",
                            cancelledAt: action.cancelledAt,
                            cancelReason: action.reason || "",
                        }
                        : order
                ),
            };
        }

        case "TOGGLE_WISHLIST": {
            const exists = state.wishlist.includes(action.productId);
            const updatedWishlist = exists
                ? state.wishlist.filter((id) => id !== action.productId)
                : [...state.wishlist, action.productId];
            return {
                ...state,
                wishlist: updatedWishlist,
            };
        }

        case "UPDATE_PROFILE":
            return {
                ...state,
                profile: {
                    ...state.profile,
                    ...action.profile,
                },
            };

        case "RESET_DEMO_DATA":
            return {
                bag: [],
                coupon: null,
                couponNotice: "",
                orders: [],
                wishlist: [],
                profile: { ...DEFAULT_PROFILE },
            };

        case "SYNC_FROM_STORAGE": {
            const bag = hydrateBag(action.bag);
            const coupon = hydrateCoupon(action.coupon, bag);
            return {
                ...state,
                bag,
                coupon,
                couponNotice: "",
                orders: hydrateOrders(action.orders),
                wishlist: hydrateWishlist(action.wishlist),
                profile: hydrateProfile(action.profile),
            };
        }

        default:
            return state;
    }
}

export function ShopProvider({ children }) {
    const [state, dispatch] = useReducer(shopReducer, undefined, loadInitialState);
    const [toast, setToast] = useState(null);
    const toastTimerRef = useRef(null);

    const dismissToast = () => {
        if (toastTimerRef.current) {
            clearTimeout(toastTimerRef.current);
            toastTimerRef.current = null;
        }
        setToast(null);
    };

    const showToast = (nextToast) => {
        if (toastTimerRef.current) {
            clearTimeout(toastTimerRef.current);
        }
        setToast({ id: Date.now(), ...nextToast });
        toastTimerRef.current = setTimeout(() => {
            setToast(null);
            toastTimerRef.current = null;
        }, 3200);
    };

    useEffect(() => {
        return () => {
            if (toastTimerRef.current) {
                clearTimeout(toastTimerRef.current);
            }
        };
    }, []);

    useEffect(() => {
        try {
            localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(state.bag));
        } catch {
            // Ignore storage quota / privacy mode errors
        }
    }, [state.bag]);

    useEffect(() => {
        try {
            if (state.coupon) {
                localStorage.setItem(COUPON_STORAGE_KEY, JSON.stringify(state.coupon));
            } else {
                localStorage.removeItem(COUPON_STORAGE_KEY);
            }
        } catch {
            // Ignore storage quota / privacy mode errors
        }
    }, [state.coupon]);

    useEffect(() => {
        try {
            localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(state.orders));
        } catch {
            // Ignore storage quota / privacy mode errors
        }
    }, [state.orders]);

    useEffect(() => {
        try {
            localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(state.wishlist));
        } catch {
            // Ignore storage quota / privacy mode errors
        }
    }, [state.wishlist]);

    useEffect(() => {
        try {
            localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(state.profile));
        } catch {
            // Ignore storage quota / privacy mode errors
        }
    }, [state.profile]);

    useEffect(() => {
        const trackedKeys = new Set([
            BAG_STORAGE_KEY,
            COUPON_STORAGE_KEY,
            ORDERS_STORAGE_KEY,
            WISHLIST_STORAGE_KEY,
            PROFILE_STORAGE_KEY,
        ]);

        const handleStorage = (event) => {
            if (event.key && !trackedKeys.has(event.key)) {
                return;
            }

            dispatch({
                type: "SYNC_FROM_STORAGE",
                bag: safeParseJSON(localStorage.getItem(BAG_STORAGE_KEY), []),
                coupon: safeParseJSON(localStorage.getItem(COUPON_STORAGE_KEY), null),
                orders: safeParseJSON(localStorage.getItem(ORDERS_STORAGE_KEY), []),
                wishlist: safeParseJSON(localStorage.getItem(WISHLIST_STORAGE_KEY), []),
                profile: safeParseJSON(localStorage.getItem(PROFILE_STORAGE_KEY), null),
            });
        };

        window.addEventListener("storage", handleStorage);
        return () => window.removeEventListener("storage", handleStorage);
    }, []);

    const addToBag = (product, size) => {
        dispatch({ type: "ADD_TO_BAG", product, size });
        showToast({
            type: "success",
            title: "Added to bag",
            message: `${product.name} · Size ${size}`,
            image: product.image,
            showBagLink: true,
        });
    };

    const bagCount = state.bag.reduce(
        (total, item) => total + item.quantity,
        0
    );

    const wishlistCount = state.wishlist.length;

    const updateQuantity = (id, size, quantity) => {
        dispatch({ type: "UPDATE_QUANTITY", id, size, quantity });
    };

    const removeFromBag = (id, size) => {
        dispatch({ type: "REMOVE_FROM_BAG", id, size });
    };

    const updateSize = (id, oldSize, newSize) => {
        dispatch({ type: "UPDATE_SIZE", id, oldSize, newSize });
        showToast({
            type: "success",
            title: "Size updated",
            message: `Changed size from ${oldSize} to ${newSize}`,
        });
    };

    const applyCoupon = (coupon) => {
        dispatch({ type: "APPLY_COUPON", coupon });
    };

    const removeCoupon = () => {
        dispatch({ type: "REMOVE_COUPON" });
    };

    const clearBag = () => {
        dispatch({ type: "CLEAR_BAG" });
    };

    const dismissCouponNotice = () => {
        dispatch({ type: "DISMISS_COUPON_NOTICE" });
    };

    const addOrder = (order) => {
        dispatch({ type: "ADD_ORDER", order });
    };

    const cancelOrder = (orderId, reason = "") => {
        const cancelledAt = new Date().toLocaleString("en-IN");
        dispatch({ type: "CANCEL_ORDER", orderId, reason, cancelledAt });

        try {
            const recentOrder = safeParseJSON(
                sessionStorage.getItem("daisy-lane-order"),
                null
            );
            if (recentOrder?.id === orderId) {
                sessionStorage.setItem(
                    "daisy-lane-order",
                    JSON.stringify({
                        ...recentOrder,
                        status: "cancelled",
                        cancelledAt,
                        cancelReason: reason,
                    })
                );
            }
        } catch {
            // Ignore sessionStorage errors
        }

        showToast({
            type: "warning",
            title: "Order cancelled",
            message: `Order ${orderId} has been cancelled.`,
        });
    };

    const toggleWishlist = (productId) => {
        dispatch({ type: "TOGGLE_WISHLIST", productId });
    };

    const updateProfile = (profile) => {
        dispatch({ type: "UPDATE_PROFILE", profile });
    };

    const resetDemoData = () => {
        sessionStorage.removeItem("daisy-lane-order");
        dispatch({ type: "RESET_DEMO_DATA" });
    };

    return (
        <ShopContext.Provider
            value={{
                state,
                addToBag,
                bagCount,
                wishlistCount,
                updateQuantity,
                updateSize,
                removeFromBag,
                applyCoupon,
                removeCoupon,
                clearBag,
                dismissCouponNotice,
                addOrder,
                cancelOrder,
                toggleWishlist,
                updateProfile,
                resetDemoData,
                toast,
                showToast,
                dismissToast,
            }}
        >
            {children}
        </ShopContext.Provider>
    );
}

export function useShop() {
    return useContext(ShopContext);
}
