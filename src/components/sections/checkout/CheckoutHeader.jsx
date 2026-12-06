import { Link } from 'react-router-dom'

const CheckoutHeader = () => {
    return (
        <section>
            <nav aria-label="Breadcrumb" className="pt-6 text-sm text-[#999999]">
                <Link className="hover:text-[#303030]" to="/">
                    Home
                </Link>
                <span className="mx-3">|</span>
                <Link className="hover:text-[#303030]" to="/cart">
                    Cart
                </Link>
                <span className="mx-3">|</span>
                <span className="font-semibold text-[#303030]">Checkout</span>
            </nav>

            <h1 className="mb-6 mt-10 text-center text-3xl font-bold text-[#303030]">
                Checkout
            </h1>

            <div
                aria-label="Checkout progress"
                className="mb-10 flex items-center justify-center gap-12 text-sm"
            >
                <div aria-current="step" className="flex items-center gap-2 text-[#303030]">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FF624C] text-xs font-bold text-white">
                        01
                    </span>
                    <span className="border-b-2 border-[#FF624C] pb-2 font-bold">
                        Information
                    </span>
                </div>
                <span className="font-medium text-[#999999]">Shipping</span>
                <span className="font-medium text-[#999999]">Payment</span>
            </div>
        </section>
    )
}

export default CheckoutHeader
