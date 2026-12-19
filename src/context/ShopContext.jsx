import { createContext, useContext, useReducer, useEffect } from "react";

const ShopContext = createContext();

const initialState = {
    bag: JSON.parse(localStorage.getItem("daisy-lane-bag")) || [],
    coupon: null,
};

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

            return { ...state, bag: updatedBag };
        }
        case "UPDATE_QUANTITY":
            return {
                ...state,
                bag: state.bag
                    .map((item) =>
                        item.id === action.id && item.size === action.size
                            ? { ...item, quantity: action.quantity }
                            : item
                    )
                    .filter((item) => item.quantity > 0),
            };

        case "REMOVE_FROM_BAG":
            return {
                ...state,
                bag: state.bag.filter(
                    (item) => !(item.id === action.id && item.size === action.size)
                ),
            };

        case "APPLY_COUPON":
            return { ...state, coupon: action.coupon };

        case "REMOVE_COUPON":
            return { ...state, coupon: null };
        default:
            return state;
    }
}

export function ShopProvider({ children }) {
    const [state, dispatch] = useReducer(shopReducer, initialState);

    useEffect(() => {
        localStorage.setItem("daisy-lane-bag", JSON.stringify(state.bag));
    }, [state.bag]);

    const addToBag = (product, size) => {
        dispatch({ type: "ADD_TO_BAG", product, size });
    };

    const bagCount = state.bag.reduce(
        (total, item) => total + item.quantity,
        0
    );
    const updateQuantity = (id, size, quantity) => {
        dispatch({ type: "UPDATE_QUANTITY", id, size, quantity });
    };

    const removeFromBag = (id, size) => {
        dispatch({ type: "REMOVE_FROM_BAG", id, size });
    };

    const applyCoupon = (coupon) => {
        dispatch({ type: "APPLY_COUPON", coupon });
    };

    const removeCoupon = () => {
        dispatch({ type: "REMOVE_COUPON" });
    };

    return (
        <ShopContext.Provider
            value={{
                state,
                addToBag,
                bagCount,
                updateQuantity,
                removeFromBag,
                applyCoupon,
                removeCoupon,
            }}
        >
            {children}
        </ShopContext.Provider>
    );
}

export function useShop() {
    return useContext(ShopContext);
}