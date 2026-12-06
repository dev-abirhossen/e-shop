import { Link } from 'react-router-dom'
import formatPrice from '../../../utils/formatPrice'

const CartSummary = ({
    couponCode,
    couponMessage,
    discount,
    itemCount,
    onApplyCoupon,
    onCouponChange,
    onUpdateCart,
    subtotal,
    updateMessage,
}) => (
    <section aria-label="Coupon and cart summary" className="mt-7 grid gap-6 lg:grid-cols-[1fr_0.85fr] lg:gap-10">
        <form className="flex h-fit flex-col gap-3 sm:flex-row sm:flex-wrap" onSubmit={onApplyCoupon}>
            <label className="sr-only" htmlFor="coupon-code">Coupon code</label>
            <input
                className="h-11 min-w-0 flex-1 rounded-sm border border-gray-200 px-4 text-sm text-[#303030] outline-none transition placeholder:text-gray-400 focus:border-[#FF624C]"
                id="coupon-code"
                onChange={(event) => onCouponChange(event.target.value)}
                placeholder="Enter your coupon code"
                value={couponCode}
            />
            <button className="h-11 shrink-0 rounded-sm border border-[#303030] px-6 text-xs font-semibold text-[#303030] transition hover:border-[#FF624C] hover:bg-[#FF624C] hover:text-white" type="submit">
                Apply Code
            </button>
            {couponMessage && <p className="text-sm text-gray-600 sm:basis-full" role="status">{couponMessage}</p>}
        </form>

        <div className="rounded-sm bg-gray-50 p-5 sm:p-6">
            <div className="flex items-center justify-between text-sm text-[#303030]">
                <span>Subtotal ({itemCount} items)</span>
                <span className="font-semibold">{formatPrice(subtotal)}</span>
            </div>
            {discount > 0 && (
                <div className="mt-3 flex items-center justify-between text-sm text-green-700">
                    <span>Coupon discount</span>
                    <span className="font-semibold">−{formatPrice(discount)}</span>
                </div>
            )}
            <p className="mt-2 text-xs text-gray-500">Tax and shipping calculated at checkout.</p>
            <div className="mt-4 flex items-center justify-between border-t border-gray-200 pt-4 text-sm font-semibold text-[#303030]">
                <span>Estimated total</span>
                <span className="text-[#FF624C]">{formatPrice(subtotal - discount)}</span>
            </div>
            <div className="mt-5 flex flex-col-reverse items-stretch gap-3 sm:flex-row sm:justify-end">
                <Link className="inline-flex h-11 items-center justify-center px-4 text-xs font-semibold text-[#303030] transition hover:text-[#FF624C]" to="/products">
                    Continue Shopping
                </Link>
                <button
                    className="h-11 rounded-sm bg-[#FF624C] px-6 text-xs font-semibold text-white transition hover:bg-[#e8533f] disabled:cursor-not-allowed disabled:opacity-50"
                    disabled={itemCount === 0}
                    onClick={onUpdateCart}
                    type="button"
                >
                    Update Cart
                </button>
            </div>
            {updateMessage && <p className="mt-3 text-right text-sm text-gray-600" role="status">{updateMessage}</p>}
        </div>
    </section>
)

export default CartSummary
