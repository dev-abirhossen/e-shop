import { FaHeart, FaShareAlt, FaShoppingCart } from 'react-icons/fa'
import { Link } from 'react-router-dom'

const ProductCard = ({
    product,
    stockBar,
    onAddToCart,
    onToggleWishlist,
    onShare,
    viewMode = 'grid',
}) => {
    const discountPercent = product.discountPercent ?? product.discount
    const hasDiscount = Boolean(discountPercent)

    return (
        <article
            className={`group relative rounded-md border border-transparent bg-white p-2.5 transition-colors duration-200 hover:border-gray-200 ${
                viewMode === 'list' ? 'flex gap-4' : ''
            }`}
        >
            <div className={`relative overflow-hidden ${viewMode === 'list' ? 'w-28 shrink-0 sm:w-40' : ''}`}>
                <Link
                    aria-label={`View ${product.title}`}
                    className={`block overflow-hidden bg-gray-100 ${viewMode === 'list' ? 'aspect-square' : 'aspect-[1.1]'}`}
                    state={{ product }}
                    to={product.to}
                >
                    <img
                        alt={product.imageAlt || product.title}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        src={product.image}
                    />
                </Link>

                {hasDiscount && (
                    <span className="absolute right-0 top-0 rounded-bl-md bg-[#FF624C] px-2.5 py-1 text-xs font-semibold text-white">
                        {discountPercent}%
                    </span>
                )}

                <div className="absolute inset-x-0 bottom-2 flex translate-y-2 items-center justify-center gap-2 opacity-0 transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100 focus-within:translate-y-0 focus-within:opacity-100">
                    <button
                        aria-label={`Add ${product.title} to cart`}
                        className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FF624C] text-white transition-colors duration-200 hover:bg-[#e8533f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF624C]"
                        onClick={() => onAddToCart?.(product)}
                        type="button"
                    >
                        <FaShoppingCart aria-hidden="true" className="h-3.5 w-3.5" />
                    </button>
                    <button
                        aria-label={`Add ${product.title} to wishlist`}
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-[#FF624C] bg-white text-[#FF624C] transition-colors duration-200 hover:border-rose-500 hover:bg-rose-500 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-500"
                        onClick={() => onToggleWishlist?.(product)}
                        type="button"
                    >
                        <FaHeart aria-hidden="true" className="h-3.5 w-3.5" />
                    </button>
                    <button
                        aria-label={`Share ${product.title}`}
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-[#FF624C] bg-white text-[#FF624C] transition-colors duration-200 hover:border-sky-500 hover:bg-sky-500 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
                        onClick={() => onShare?.(product)}
                        type="button"
                    >
                        <FaShareAlt aria-hidden="true" className="h-3.5 w-3.5" />
                    </button>
                </div>
            </div>

            <div className={viewMode === 'list' ? 'flex-1 py-2' : 'pt-4'}>
                <p className="text-[10px] uppercase tracking-[0.2em] text-gray-500 transition-colors duration-200 group-hover:text-[#FF3B30]">
                    {product.category}
                </p>
                <Link
                    className="mt-2 block text-sm font-semibold leading-5 text-[#303030] transition-colors duration-200 group-hover:text-[#FF3B30]"
                    state={{ product }}
                    to={product.to}
                >
                    {product.title}
                </Link>

                {product.rating != null && (
                    <div aria-label={`${product.rating} out of 5 stars`} className="mt-1 flex items-center gap-1 text-xs">
                        <span aria-hidden="true" className="tracking-tight text-[#FED550]">
                            {'★'.repeat(Math.max(0, Math.min(5, Math.round(product.rating))))}
                        </span>
                        {product.reviewCount != null && (
                            <span className="text-gray-500">({product.reviewCount})</span>
                        )}
                    </div>
                )}

                <div className="mt-2 flex items-center gap-2">
                    <span className={`text-sm font-bold transition-colors duration-200 ${hasDiscount ? 'text-[#FF3B30]' : 'text-[#303030] group-hover:text-[#FF3B30]'}`}>
                        {product.price}
                    </span>
                    {hasDiscount && product.oldPrice != null && (
                        <span className="text-xs text-gray-400 line-through">{product.oldPrice}</span>
                    )}
                </div>
            </div>

            {stockBar && (
                <div
                    aria-label={`${stockBar.label}, ${stockBar.percent}%`}
                    className="mt-2 h-3 overflow-hidden rounded-full bg-gray-200"
                    role="img"
                >
                    <div
                        className={`flex h-full items-center justify-center rounded-full text-[7px] font-semibold text-white ${stockBar.tone === 'dark' ? 'bg-[#303030]' : 'bg-[#FF624C]'}`}
                        style={{ width: `${stockBar.percent}%` }}
                    >
                        {stockBar.label}
                    </div>
                </div>
            )}
        </article>
    )
}

export default ProductCard
