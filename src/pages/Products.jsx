
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
    ShoppingBag,
    SlidersHorizontal,
    Gift,
    Sparkles,
    Snowflake,
    ArrowRight,
} from "lucide-react";
import ProductCard from "../components/ProductCard.jsx";
import { useShop } from "../context/ShopContext.jsx";
import products from "../data/products.js";

function Products() {
    const { addToBag, bagCount } = useShop();

    const [category, setCategory] = useState("All");
    const [sortBy, setSortBy] = useState("featured");
    const superDeal = [...products].sort(
        (a, b) => b.discount - a.discount
    )[0];
    const filteredProducts = useMemo(() => {
        let result = [...products];

        if (category === "Christmas Sale") {
            result = result.filter(
                (product) => product.isChristmas && product.discount > 0
            );
        } else if (category === "New Arrivals") {
            result = result.filter((product) => product.isNewArrival);
        } else if (category !== "All") {
            result = result.filter(
                (product) => product.category === category
            );
        }

        if (sortBy === "low-high") {
            result.sort((a, b) => a.price - b.price);
        } else if (sortBy === "high-low") {
            result.sort((a, b) => b.price - a.price);
        } else if (sortBy === "discount") {
            result.sort((a, b) => b.discount - a.discount);
        }

        return result;
    }, [category, sortBy]);

    const exploreCollection = () => {
        document.getElementById("shop-products")?.scrollIntoView({
            behavior: "smooth",
        });
    };

    const exploreSale = () => {
        setCategory("Christmas Sale");
        setSortBy("discount");
        document.getElementById("shop-products")?.scrollIntoView({
            behavior: "smooth",
        });
    };

    return (
        <div className="shop-page christmas-home">

            {/* Christmas announcement */}
            <div className="christmas-announcement">
                <Sparkles size={14} />
                <span>THE CHRISTMAS EDIT IS HERE — A SEASON OF LOVELY SURPRISES</span>
                <Sparkles size={14} />
            </div>

            {/* Navbar */}
            <header className="navbar">
                <Link to="/" className="logo">
                    daisy lane<span>.</span>
                </Link>

                <nav className="nav-links">
                    <button onClick={() => setCategory("All")}>Home</button>
                    <button onClick={() => setCategory("Dresses")}>Dresses</button>
                    <button onClick={() => setCategory("Tops")}>Tops</button>
                </nav>

                <Link to="/bag" className="bag-link" aria-label="Shopping bag">
                    <ShoppingBag size={21} />
                    <span>Bag</span>
                    {bagCount > 0 && (
                        <span className="bag-count">{bagCount}</span>
                    )}
                </Link>
            </header>

            <main>

                {/* Christmas Flash Sale Banner */}
                <section className="christmas-flash-sale">
                    <div className="flash-sale-stars">✦ ✧ ✦ ✧ ✦</div>

                    <p className="flash-sale-eyebrow">THE SEASON OF GIVING</p>

                    <h2>
                        Christmas <span>Flash Sale</span>
                    </h2>

                    <p className="flash-sale-message">
                        A little festive magic, a lot of lovely savings.
                    </p>

                    <div className="flash-sale-offer">
                        UP TO {Math.max(...products.map(p => p.discount))}% OFF
                    </div>

                    <button onClick={exploreSale}>
                        EXPLORE THE SALE <ArrowRight size={15} />
                    </button>

                    <div className="flash-sale-sleigh" aria-hidden="true">
                        <svg viewBox="0 0 240 90" width="200" xmlns="http://www.w3.org/2000/svg">
                            {/* Reindeer */}
                            <g fill="#A66B38" stroke="#70401F" strokeWidth="2">
                                <ellipse cx="35" cy="53" rx="19" ry="12" />
                                <circle cx="52" cy="39" r="10" />
                                <path d="M57 31 L63 17 L69 25 L73 12" fill="none" />
                                <path d="M47 30 L43 17 L37 22 L35 12" fill="none" />
                                <path d="M25 62 L23 78 M40 62 L43 78" />
                                <ellipse cx="59" cy="40" rx="3" ry="3" fill="#F20D24" />
                            </g>

                            <g fill="#A66B38" stroke="#70401F" strokeWidth="2">
                                <ellipse cx="91" cy="53" rx="19" ry="12" />
                                <circle cx="108" cy="39" r="10" />
                                <path d="M113 31 L119 17 L125 25 L129 12" fill="none" />
                                <path d="M103 30 L99 17 L93 22 L91 12" fill="none" />
                                <path d="M81 62 L79 78 M96 62 L99 78" />
                                <ellipse cx="115" cy="40" rx="3" ry="3" fill="#F20D24" />
                            </g>

                            {/* Sleigh */}
                            <path d="M124 51 Q155 70 202 54 L192 72 Q154 82 126 62 Z"
                                fill="#9B1C31" stroke="#E6C46B" strokeWidth="3" />
                            <path d="M124 76 Q164 88 211 72"
                                fill="none" stroke="#E6C46B" strokeWidth="3" />

                            {/* Santa */}
                            <circle cx="161" cy="31" r="12" fill="#F1C5A5" />
                            <path d="M150 30 Q151 8 176 20 L170 29 Z" fill="#B5142D" />
                            <circle cx="174" cy="20" r="5" fill="#FFF4E5" />
                            <path d="M151 39 Q163 54 175 38 L173 52 Q160 62 149 48 Z"
                                fill="#FFF4E5" />
                            <path d="M145 42 Q162 34 177 46 L180 61 L142 61 Z"
                                fill="#B5142D" />
                            <path d="M143 61 L180 61" stroke="#E6C46B" strokeWidth="4" />
                            <circle cx="164" cy="45" r="3" fill="#E6C46B" />
                        </svg>
                    </div>
                </section>

                {/* Christmas hero */}
                <section className="christmas-hero">
                    <div className="christmas-hero-decoration decoration-left">
                        ✳
                    </div>
                    <div className="christmas-hero-decoration decoration-right">
                        ✧
                    </div>

                    <div className="christmas-hero-content">
                        <div className="christmas-label">
                            <Snowflake size={14} />
                            THE MOST WONDERFUL TIME OF THE YEAR
                            <Snowflake size={14} />
                        </div>

                        <p className="christmas-hero-eyebrow">
                            PRESENTING THE HOLIDAY COLLECTION
                        </p>

                        <h1>
                            All dressed up
                            <br />
                            for the <em>holidays.</em>
                        </h1>

                        <p className="christmas-hero-description">
                            A little sparkle, a little sweetness,
                            and outfits made for your favourite moments.
                        </p>

                        <button
                            className="christmas-hero-button"
                            onClick={exploreCollection}
                        >
                            Explore the collection
                            <ArrowRight size={16} />
                        </button>

                        <div className="christmas-hero-bottom">
                            <span>GIVE A LITTLE LOVE</span>
                            <span>♡</span>
                            <span>WEAR A LITTLE JOY</span>
                        </div>

                    </div>

                    <div className="christmas-side-note">
                        <Gift size={19} />
                        <span>Wrapped in love</span>
                    </div>
                </section>

                {/* Festive sale strip */}
                <section className="christmas-sale-strip">
                    <div className="sale-strip-item">
                        <Gift size={20} />
                        <div>
                            <strong>Christmas Sale</strong>
                            <span>Little treats, lovely prices</span>
                        </div>
                    </div>

                    <div className="sale-strip-divider" />

                    <div className="sale-strip-item">
                        <Sparkles size={20} />
                        <div>
                            <strong>Holiday favourites</strong>
                            <span>Find your festive outfit</span>
                        </div>
                    </div>

                    <div className="sale-strip-divider" />

                    <div className="sale-strip-item">
                        <Snowflake size={20} />
                        <div>
                            <strong>Made for the season</strong>
                            <span>Feel-good festive dressing</span>
                        </div>
                    </div>
                </section>

                {/* Product collection */}
                <section className="collection-section" id="shop-products">
                    <div className="collection-heading">
                        <div>
                            <p className="section-eyebrow">
                                <Sparkles size={13} />{" "}
                                {category === "Christmas Sale"
                                    ? "CHRISTMAS FESTIVE SALE"
                                    : category === "New Arrivals"
                                        ? "JUST LANDED"
                                        : "THE DAISY HOLIDAY EDIT"}
                            </p>

                            <h2>
                                {category === "Christmas Sale" ? (
                                    <>Party looks on <em>sale.</em></>
                                ) : category === "New Arrivals" ? (
                                    <>Fresh <em>new arrivals.</em></>
                                ) : (
                                    <>A little extra <em>magic.</em></>
                                )}
                            </h2>

                            <p className="product-count">
                                {filteredProducts.length}{" "}
                                {category === "Christmas Sale"
                                    ? "festive party pieces on sale"
                                    : category === "New Arrivals"
                                        ? "brand-new styles with no markdowns"
                                        : "lovely pieces to explore"}
                            </p>
                        </div>

                        {category === "Christmas Sale" ? (
                            <button
                                className="view-all-link"
                                onClick={() => setCategory("All")}
                            >
                                View all pieces
                            </button>
                        ) : (
                            <span className="holiday-collection-note">
                                Picked with love ♡
                            </span>
                        )}
                    </div>

                    <div className="shop-toolbar">
                        <div className="category-filters">
                            {["All", "Christmas Sale", "New Arrivals", "Dresses", "Tops"].map((item) => (
                                <button
                                    key={item}
                                    className={`filter-button ${category === item ? "active" : ""
                                        } ${item === "Christmas Sale" ? "christmas-filter-button" : ""}`}
                                    onClick={() => setCategory(item)}
                                >
                                    {item}
                                </button>
                            ))}
                        </div>

                        <div className="sort-control">
                            <SlidersHorizontal size={16} />
                            <select
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                                aria-label="Sort products"
                            >
                                <option value="featured">Featured</option>
                                <option value="low-high">Price: Low to High</option>
                                <option value="high-low">Price: High to Low</option>
                                <option value="discount">Best Discount</option>
                            </select>
                        </div>
                    </div>

                    {filteredProducts.length > 0 ? (
                        <div className="product-grid">
                            {filteredProducts.map((product) => (
                                <ProductCard
                                    key={product.id}
                                    product={product}
                                    onAddToBag={addToBag}
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="empty-products">
                            <h3>No products found</h3>
                            <p>Try selecting another category.</p>
                        </div>
                    )}
                </section>

            </main>

            <footer className="footer christmas-footer">
                <span>Made with ❤️ by Pradnya</span>
                <span>Have yourself a lovely little Christmas ✨</span>
            </footer>
        </div>
    );
}

export default Products;
