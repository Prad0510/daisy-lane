
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
    ShoppingBag,
    SlidersHorizontal,
    Gift,
    Sparkles,
    Snowflake,
    ArrowRight,
    User,
} from "lucide-react";
import ProductCard from "../components/ProductCard.jsx";
import { useShop } from "../context/ShopContext.jsx";
import products from "../data/products.js";

function Products() {
    const { addToBag, bagCount, wishlistCount } = useShop();

    const [category, setCategory] = useState("All");
    const [sortBy, setSortBy] = useState("featured");
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setIsLoading(false), 450);
        return () => clearTimeout(timer);
    }, []);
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

                <div className="navbar-actions">
                    <Link to="/account" className="bag-link" aria-label="Account and orders">
                        <User size={20} />
                        <span>Account</span>
                        {wishlistCount > 0 && (
                            <span className="bag-count wishlist-nav-count">{wishlistCount}</span>
                        )}
                    </Link>

                    <Link to="/bag" className="bag-link" aria-label="Shopping bag">
                        <ShoppingBag size={21} />
                        <span>Bag</span>
                        {bagCount > 0 && (
                            <span className="bag-count">{bagCount}</span>
                        )}
                    </Link>
                </div>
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
                        <svg viewBox="0 0 360 100" xmlns="http://www.w3.org/2000/svg">
                            <defs>
                                <radialGradient id="rudolphGlow" cx="50%" cy="50%" r="50%">
                                    <stop offset="0%" stopColor="#FF3B4E" stopOpacity="0.95" />
                                    <stop offset="55%" stopColor="#FF3B4E" stopOpacity="0.35" />
                                    <stop offset="100%" stopColor="#FF3B4E" stopOpacity="0" />
                                </radialGradient>
                            </defs>

                            {/* Subtle magic sparkle trail behind sleigh */}
                            <g fill="#F8DC84" opacity="0.85">
                                <circle cx="10" cy="68" r="1.4" opacity="0.5" />
                                <circle cx="19" cy="62" r="1.9" opacity="0.7" />
                                <circle cx="26" cy="73" r="1.3" opacity="0.55" />
                                <path d="M16 49 L17.3 52.2 L20.5 53.5 L17.3 54.8 L16 58 L14.7 54.8 L11.5 53.5 L14.7 52.2 Z" opacity="0.85" />
                            </g>

                            {/* Back Reindeer (slightly higher for depth) */}
                            <g transform="translate(172, 4)">
                                {/* Back legs */}
                                <path d="M8 53 L-2 64 L-12 73" stroke="#663A1B" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                                <path d="M16 56 L7 69 L-1 78" stroke="#7A4824" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                                {/* Front legs */}
                                <path d="M40 53 L53 60 L64 56" stroke="#663A1B" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                                <path d="M42 56 L51 67 L62 67" stroke="#7A4824" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                                {/* Hooves */}
                                <circle cx="-13" cy="73.5" r="2.1" fill="#3B2010" />
                                <circle cx="-2" cy="78.5" r="2.1" fill="#3B2010" />
                                <circle cx="65" cy="55.5" r="2.1" fill="#3B2010" />
                                <circle cx="63" cy="67" r="2.1" fill="#3B2010" />
                                {/* Antlers */}
                                <g stroke="#543018" strokeWidth="1.9" strokeLinecap="round" fill="none">
                                    <path d="M56 27 Q54 15 44 10" />
                                    <path d="M52 17 L55 10" />
                                    <path d="M48 13 L45 6" />
                                    <path d="M60 27 Q62 14 70 8" />
                                    <path d="M63 16 L60 9" />
                                    <path d="M67 12 L72 13" />
                                </g>
                                {/* Ear */}
                                <path d="M55 29 Q47 22 44 21 Q47 27 52 31 Z" fill="#8A532B" stroke="#5E351A" strokeWidth="1.2" />
                                {/* Fluffy tail */}
                                <path d="M4 47 Q-4 43 -6 47 Q-2 52 5 51 Z" fill="#F2DEC6" />
                                {/* Body, arched neck & tapered head */}
                                <path
                                    d="M4 50 C4 42, 16 41, 30 43 C38 44, 46 39, 52 31 C55 27, 61 25, 65 28 L75 33 C78 34, 78 38, 74 39 L63 40 C58 45, 52 54, 43 58 C31 62, 15 61, 6 55 Z"
                                    fill="#8F572E"
                                    stroke="#5A3319"
                                    strokeWidth="1.4"
                                    strokeLinejoin="round"
                                />
                                {/* Cream belly & neck highlight */}
                                <path d="M12 56 C22 59, 34 59, 43 54" stroke="#E4C6A6" strokeWidth="2.4" strokeLinecap="round" fill="none" opacity="0.65" />
                                {/* Collar & bell */}
                                <path d="M45 43 Q51 47 55 48" stroke="#A61C31" strokeWidth="3.5" strokeLinecap="round" fill="none" />
                                <circle cx="52" cy="50" r="2.6" fill="#F5D77C" stroke="#B28426" strokeWidth="0.9" />
                                {/* Eye & nose */}
                                <circle cx="64" cy="32" r="1.4" fill="#2A160C" />
                                <circle cx="76" cy="35" r="2.2" fill="#3B2010" />
                            </g>

                            {/* Golden Harness Reins */}
                            <path
                                d="M108 42 Q156 58 222 50 Q254 47 288 57"
                                stroke="#F2D47C"
                                strokeWidth="1.8"
                                fill="none"
                                strokeLinecap="round"
                            />
                            <path
                                d="M108 43 Q166 64 287 58"
                                stroke="#E8C25D"
                                strokeWidth="1.3"
                                fill="none"
                                strokeLinecap="round"
                                opacity="0.7"
                            />

                            {/* Front Reindeer (Rudolph leading!) */}
                            <g transform="translate(238, 11)">
                                {/* Back legs */}
                                <path d="M8 53 L-3 64 L-14 74" stroke="#6E3D1C" strokeWidth="4.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                                <path d="M17 56 L8 70 L-1 79" stroke="#854D27" strokeWidth="4.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                                {/* Front legs */}
                                <path d="M41 53 L55 59 L67 54" stroke="#6E3D1C" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                                <path d="M43 56 L53 68 L65 69" stroke="#854D27" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                                {/* Hooves */}
                                <circle cx="-15" cy="74.5" r="2.2" fill="#3B2010" />
                                <circle cx="-2" cy="79.5" r="2.2" fill="#3B2010" />
                                <circle cx="68" cy="53.5" r="2.2" fill="#3B2010" />
                                <circle cx="66" cy="69" r="2.2" fill="#3B2010" />
                                {/* Antlers */}
                                <g stroke="#543018" strokeWidth="2" strokeLinecap="round" fill="none">
                                    <path d="M56 27 Q54 14 43 8" />
                                    <path d="M52 17 L55 9" />
                                    <path d="M47 12 L44 4" />
                                    <path d="M60 27 Q62 13 71 7" />
                                    <path d="M63 16 L60 8" />
                                    <path d="M67 11 L73 12" />
                                </g>
                                {/* Ear */}
                                <path d="M55 29 Q47 22 44 21 Q47 27 52 31 Z" fill="#A66A3A" stroke="#5E351A" strokeWidth="1.2" />
                                {/* Fluffy tail */}
                                <path d="M4 47 Q-5 42 -7 47 Q-2 53 5 51 Z" fill="#F8E7D2" />
                                {/* Body, arched neck & tapered head */}
                                <path
                                    d="M4 50 C4 41, 16 40, 30 43 C38 44, 46 39, 52 31 C55 27, 61 25, 65 28 L76 33 C79 34, 79 38, 75 39 L63 40 C58 45, 52 54, 43 58 C31 62, 15 61, 6 55 Z"
                                    fill="#AC6E3E"
                                    stroke="#5E351A"
                                    strokeWidth="1.5"
                                    strokeLinejoin="round"
                                />
                                {/* Cream chest & belly highlight */}
                                <path d="M12 56 C22 59, 34 59, 43 54" stroke="#F0D4B4" strokeWidth="2.6" strokeLinecap="round" fill="none" opacity="0.72" />
                                {/* Festive collar & jingle bell */}
                                <path d="M45 43 Q51 47 55 48" stroke="#C41E3A" strokeWidth="3.8" strokeLinecap="round" fill="none" />
                                <circle cx="52" cy="50" r="2.8" fill="#FFE082" stroke="#B28426" strokeWidth="0.9" />
                                {/* Eye */}
                                <circle cx="64" cy="32" r="1.5" fill="#2A160C" />
                                <circle cx="64.5" cy="31.5" r="0.45" fill="#FFFFFF" />
                                {/* Rudolph's glowing red nose */}
                                <circle cx="78" cy="35" r="7.5" fill="url(#rudolphGlow)" />
                                <circle cx="78" cy="35" r="3" fill="#FF2B3F" stroke="#B51226" strokeWidth="0.7" />
                                <circle cx="77" cy="34" r="0.9" fill="#FFD1D6" />
                            </g>

                            {/* Stacked Gifts inside back of sleigh */}
                            <g>
                                <rect x="40" y="42" width="16" height="16" rx="2" fill="#F5D77C" stroke="#B28426" strokeWidth="1" />
                                <rect x="47" y="42" width="2.4" height="16" fill="#A61C31" />
                                <rect x="40" y="49" width="16" height="2.4" fill="#A61C31" />

                                <rect x="52" y="37" width="14" height="14" rx="2" fill="#FFF3E0" stroke="#D1B292" strokeWidth="1" />
                                <rect x="58" y="37" width="2.2" height="14" fill="#2A7B56" />
                            </g>

                            {/* Santa Claus seated facing right */}
                            <g>
                                {/* Coat torso */}
                                <path d="M67 60 C68 41, 77 35, 89 37 C98 38, 102 47, 102 60 Z" fill="#C41E3A" stroke="#7E1226" strokeWidth="1.2" />
                                {/* Belt & gold buckle */}
                                <rect x="70" y="51" width="31" height="4.5" rx="1" fill="#2C1A1D" />
                                <rect x="85" y="50" width="6.5" height="6.5" rx="1" fill="none" stroke="#F5D77C" strokeWidth="1.6" />
                                {/* Reaching arm & white fur cuff holding reins */}
                                <path d="M90 42 L106 43" stroke="#C41E3A" strokeWidth="7" strokeLinecap="round" />
                                <circle cx="104" cy="43" r="3.6" fill="#FFF8EB" />
                                <circle cx="108" cy="43" r="3" fill="#4A2B26" />
                                {/* Head */}
                                <circle cx="86" cy="28" r="8.8" fill="#F6CFB2" stroke="#D9A786" strokeWidth="0.9" />
                                {/* Rosy cheek & cheerful eye */}
                                <circle cx="91" cy="29.5" r="1.9" fill="#E88D96" opacity="0.55" />
                                <circle cx="90" cy="26.5" r="1.2" fill="#2C1A1D" />
                                {/* Beard & mustache */}
                                <path d="M77 29 C77 39, 85 45, 93 40 C96 38, 97 33, 95 29 C93 33, 88 34, 83 31 Z" fill="#FFF9F0" stroke="#E4D7C8" strokeWidth="0.8" />
                                <path d="M85 31 Q89 29 94 31" stroke="#FFF9F0" strokeWidth="2.8" strokeLinecap="round" fill="none" />
                                {/* Santa hat */}
                                <path d="M76 24 C77 10, 62 9, 55 15 C64 16, 69 20, 74 24 Z" fill="#C41E3A" stroke="#7E1226" strokeWidth="1" />
                                <ellipse cx="85" cy="23" rx="10" ry="3.2" fill="#FFF9F0" />
                                <circle cx="54" cy="15.5" r="3.6" fill="#FFF9F0" />
                            </g>

                            {/* Ornate Burgundy & Gold Sleigh */}
                            <g>
                                {/* Runner struts */}
                                <path d="M52 74 L50 86 M96 74 L98 85" stroke="#E6C46B" strokeWidth="3.2" strokeLinecap="round" />
                                {/* Graceful curled gold runner */}
                                <path
                                    d="M28 84 Q68 92 119 83 Q136 79 135 68 Q134 62 127 64 Q124 68 128 70"
                                    stroke="#F2D47C"
                                    strokeWidth="3.6"
                                    fill="none"
                                    strokeLinecap="round"
                                />
                                {/* Main curved sleigh body */}
                                <path
                                    d="M28 45 C30 69, 44 77, 68 77 L107 76 C122 74, 128 64, 128 52 C117 50, 111 58, 102 60 L66 60 C52 60, 44 52, 41 42 Z"
                                    fill="#8F1A2E"
                                    stroke="#F2D47C"
                                    strokeWidth="2.6"
                                    strokeLinejoin="round"
                                />
                                {/* Gold decorative swirl along side */}
                                <path
                                    d="M44 63 Q64 73 94 69 Q111 67 119 60"
                                    stroke="#F5D77C"
                                    strokeWidth="1.6"
                                    fill="none"
                                    strokeLinecap="round"
                                    opacity="0.85"
                                />
                            </g>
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

                    {isLoading ? (
                        <div className="product-grid" aria-busy="true" aria-label="Loading products">
                            {Array.from({ length: 8 }).map((_, idx) => (
                                <div className="product-skeleton-card" key={idx}>
                                    <div className="skeleton-image" />
                                    <div className="skeleton-body">
                                        <div className="skeleton-line short" />
                                        <div className="skeleton-line" />
                                        <div className="skeleton-line medium" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : filteredProducts.length > 0 ? (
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
