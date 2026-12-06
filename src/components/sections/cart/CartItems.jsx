import { FaRegShareSquare, FaTrashAlt } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import formatPrice from '../../../utils/formatPrice'

const CartItems = ({ items, onIncrement, onDecrement, onRemove, onShare }) => {
    if (items.length === 0) {
        return (
            <div className="rounded-md border border-gray-200 px-5 py-12 text-center">
                <h2 className="text-lg font-semibold text-[#303030]">Your cart is empty</h2>
                <p className="mt-2 text-sm text-gray-500">Add something you love and it will appear here.</p>
                <Link
                    className="mt-5 inline-flex rounded-sm bg-[#FF624C] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#e8533f]"
                    to="/products"
                >
                    Browse products
                </Link>
            </div>
        )
    }

    return (
        <section aria-label="Cart items" className="overflow-hidden rounded-md border border-gray-200">
            <div className="hidden grid-cols-[minmax(0,3fr)_minmax(90px,1fr)_minmax(115px,1fr)_minmax(100px,1fr)_76px] items-center gap-4 bg-gray-50 px-5 py-3 text-[10px] font-semibold tracking-[0.12em] text-gray-500 md:grid lg:px-7">
                <span>PRODUCT</span>
                <span>PRICE</span>
                <span>QTY</span>
                <span>TOTAL</span>
                <span className="sr-only">ACTIONS</span>
            </div>
            <ul className="divide-y divide-gray-100">
                {items.map((item) => (
                    <li
                        className="grid grid-cols-2 gap-x-4 gap-y-4 px-4 py-5 sm:px-5 md:grid-cols-[minmax(0,3fr)_minmax(90px,1fr)_minmax(115px,1fr)_minmax(100px,1fr)_76px] md:items-center md:gap-4 lg:px-7"
                        key={item.id}
                    >
                        <div className="col-span-2 flex min-w-0 items-center gap-4 md:col-span-1">
                            <Link
                                aria-label={`View ${item.title}`}
                                className="h-20 w-20 shrink-0 overflow-hidden rounded-sm bg-gray-100 sm:h-24 sm:w-24"
                                to={item.to}
                            >
                                <img
                                    alt={item.imageAlt}
                                    className="h-full w-full object-contain mix-blend-multiply"
                                    src={item.image}
                                />
                            </Link>
                            <div className="min-w-0">
                                <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-gray-400">
                                    {item.category}
                                </p>
                                <Link
                                    className="mt-1 block text-sm font-semibold leading-5 text-[#303030] transition hover:text-[#FF624C]"
                                    to={item.to}
                                >
                                    {item.title}
                                </Link>
                                <p className="mt-1 text-xs text-gray-500">{item.variant}</p>
                            </div>
                        </div>

                        <div>
                            <p className="mb-1 text-[10px] font-medium tracking-wide text-gray-400 md:hidden">
                                PRICE
                            </p>
                            <span className="text-sm text-[#303030]">{formatPrice(item.price)}</span>
                        </div>

                        <div>
                            <p className="mb-1 text-[10px] font-medium tracking-wide text-gray-400 md:hidden">
                                QTY
                            </p>
                            <div className="flex items-center gap-2">
                                <button
                                    aria-label={`Decrease ${item.title} quantity`}
                                    className="flex h-7 w-7 items-center justify-center rounded-full border border-gray-200 text-sm text-gray-600 transition hover:border-[#FF624C] hover:text-[#FF624C] disabled:cursor-not-allowed disabled:opacity-40"
                                    disabled={item.quantity <= 1}
                                    onClick={() => onDecrement(item.id)}
                                    type="button"
                                >
                                    −
                                </button>
                                <span
                                    aria-label={`${item.quantity} ${item.quantity === 1 ? 'item' : 'items'}`}
                                    className="min-w-4 text-center text-sm font-medium text-[#303030]"
                                >
                                    {item.quantity}
                                </span>
                                <button
                                    aria-label={`Increase ${item.title} quantity`}
                                    className="flex h-7 w-7 items-center justify-center rounded-full border border-gray-200 text-sm text-gray-600 transition hover:border-[#FF624C] hover:text-[#FF624C]"
                                    onClick={() => onIncrement(item.id)}
                                    type="button"
                                >
                                    +
                                </button>
                            </div>
                        </div>

                        <div>
                            <p className="mb-1 text-[10px] font-medium tracking-wide text-gray-400 md:hidden">
                                TOTAL
                            </p>
                            <span className="text-sm font-semibold text-[#303030]">
                                {formatPrice(item.price * item.quantity)}
                            </span>
                        </div>

                        <div className="flex items-center justify-end gap-2 md:justify-start">
                            <button
                                aria-label={`Share ${item.title}`}
                                className="flex h-8 w-8 items-center justify-center rounded-full border border-gray-200 text-gray-500 transition hover:border-[#FF624C] hover:text-[#FF624C]"
                                onClick={() => onShare(item)}
                                type="button"
                            >
                                <FaRegShareSquare aria-hidden="true" className="h-3.5 w-3.5" />
                            </button>
                            <button
                                aria-label={`Remove ${item.title} from cart`}
                                className="flex h-8 w-8 items-center justify-center rounded-full border border-gray-200 text-gray-500 transition hover:border-red-400 hover:text-red-500"
                                onClick={() => onRemove(item.id)}
                                type="button"
                            >
                                <FaTrashAlt aria-hidden="true" className="h-3 w-3" />
                            </button>
                        </div>
                    </li>
                ))}
            </ul>
        </section>
    )
}

export default CartItems
