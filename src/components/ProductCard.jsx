import { useState } from "react";
import { Heart, ShoppingBag } from "lucide-react";
import { useShop } from "../context/ShopContext.jsx";

function ProductCard({ product, onAddToBag }) {
    const { state, toggleWishlist, showToast } = useShop();
    const [selectedSize, setSelectedSize] = useState("");
    const isWishlisted = state.wishlist.includes(product.id);

    const handleAddToBag = () => {
        if (!selectedSize) {
            showToast({
                type: "warning",
                title: "Select a size",
                message: `Please pick a size for ${product.name}.`,
            });
            return;
        }

        onAddToBag(product, selectedSize);
        setSelectedSize("");
    };

    const hasDiscount = product.discount > 0 && product.mrp > product.price;

    return (
        <article className={`product-card ${product.isChristmas ? "christmas-product-card" : ""}`}>
            <div className="product-image-container">
                <img
                    src={product.image}
                    alt={product.name}
                    className="product-image"
                />

                {product.isNewArrival ? (
                    <span className="new-arrival-badge">
                        NEW ARRIVAL
                    </span>
                ) : hasDiscount ? (
                    <span className={`discount-badge ${product.isChristmas ? "christmas-discount-badge" : ""}`}>
                        {product.discount}% OFF{product.isChristmas ? " • HOLIDAY" : ""}
                    </span>
                ) : null}

                <button
                    className={`wishlist-button ${isWishlisted ? "active" : ""}`}
                    onClick={() => toggleWishlist(product.id)}
                    aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
                    aria-pressed={isWishlisted}
                >
                    <Heart
                        size={19}
                        fill={isWishlisted ? "currentColor" : "none"}
                    />
                </button>
            </div>

            <div className="product-details">
                <p className="product-brand">
                    {product.brand}
                    {product.isChristmas && (
                        <span className="product-holiday-tag"> • Festive Edit</span>
                    )}
                </p>
                <h3 className="product-name">{product.name}</h3>

                <div className="product-pricing">
                    <span className="selling-price">
                        ₹{product.price.toLocaleString("en-IN")}
                    </span>

                    {hasDiscount ? (
                        <>
                            <span className="original-price">
                                ₹{product.mrp.toLocaleString("en-IN")}
                            </span>

                            <span className="discount-text">
                                ({product.discount}% off)
                            </span>
                        </>
                    ) : product.isNewArrival ? (
                        <span className="new-arrival-text">
                            Just launched
                        </span>
                    ) : null}
                </div>

                <div className="size-selector">
                    {product.sizes.map((size) => (
                        <button
                            key={size}
                            className={`size-option ${selectedSize === size ? "selected" : ""
                                }`}
                            onClick={() => setSelectedSize(size)}
                        >
                            {size}
                        </button>
                    ))}
                </div>

                <button
                    className="add-to-bag-button"
                    onClick={handleAddToBag}
                >
                    <ShoppingBag size={16} />
                    Add to bag
                </button>
            </div>
        </article>
    );
}

export default ProductCard;