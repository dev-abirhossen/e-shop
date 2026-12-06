import { useState } from 'react'
import { FaInfoCircle } from 'react-icons/fa'
import checkoutData from '../../../dummyData/checkoutData'
import formatPrice from '../../../utils/formatPrice'

const CheckoutMain = () => {
    const [orderMessage, setOrderMessage] = useState('')
    const labelClassName = 'mb-2 block text-sm font-semibold text-[#303030]'
    const inputClassName = 'w-full rounded-lg border border-[#E0E0E0] bg-white px-4 py-3 text-sm text-[#303030] placeholder:text-[#999999] focus:border-[#FF624C] focus:outline-none'

    const handleOrderSubmit = (event) => {
        event.preventDefault()
        setOrderMessage('Your order has been placed successfully.')
    }

    return (
        <section className="mb-12">
            <form onSubmit={handleOrderSubmit}>
                <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
                    <div className="lg:col-span-7">
                        <h2 className="mb-6 text-2xl font-bold text-[#303030]">
                            Billing Details
                        </h2>

                        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                            <div>
                                <label className={labelClassName} htmlFor="first-name">
                                    First Name <span className="text-[#FF624C]">*</span>
                                </label>
                                <input
                                    className={inputClassName}
                                    id="first-name"
                                    name="firstName"
                                    placeholder="Amelia Robert"
                                    required
                                />
                            </div>

                            <div>
                                <label className={labelClassName} htmlFor="last-name">
                                    Last Name <span className="text-[#FF624C]">*</span>
                                </label>
                                <input
                                    className={inputClassName}
                                    id="last-name"
                                    name="lastName"
                                    placeholder="Watson"
                                    required
                                />
                            </div>

                            <div>
                                <label className={labelClassName} htmlFor="phone-number">
                                    Phone Number <span className="text-[#FF624C]">*</span>
                                </label>
                                <input
                                    className={inputClassName}
                                    id="phone-number"
                                    name="phone"
                                    placeholder="+123 456 7890"
                                    required
                                    type="tel"
                                />
                            </div>

                            <div>
                                <label className={labelClassName} htmlFor="email-address">
                                    Email Address <span className="text-[#FF624C]">*</span>
                                </label>
                                <input
                                    className={inputClassName}
                                    id="email-address"
                                    name="email"
                                    placeholder="amelia.watson@eshop.com"
                                    required
                                    type="email"
                                />
                            </div>

                            <div className="md:col-span-2">
                                <label className={labelClassName} htmlFor="address">
                                    Address <span className="text-[#FF624C]">*</span>
                                </label>
                                <input
                                    className={inputClassName}
                                    id="address"
                                    name="address"
                                    placeholder="Home Address, Auxiliary St. 12345, Anywhere State"
                                    required
                                />
                            </div>

                            <div>
                                <label className={labelClassName} htmlFor="country">
                                    Country <span className="text-[#FF624C]">*</span>
                                </label>
                                <select
                                    className={inputClassName}
                                    defaultValue="Indonesia"
                                    id="country"
                                    name="country"
                                    required
                                >
                                    <option value="Indonesia">Indonesia</option>
                                    <option value="Malaysia">Malaysia</option>
                                    <option value="Singapore">Singapore</option>
                                </select>
                            </div>

                            <div>
                                <label className={labelClassName} htmlFor="state">
                                    State <span className="text-[#FF624C]">*</span>
                                </label>
                                <select
                                    className={inputClassName}
                                    defaultValue="Kalimantan Timur"
                                    id="state"
                                    name="state"
                                    required
                                >
                                    <option value="Kalimantan Timur">Kalimantan Timur</option>
                                    <option value="Bali">Bali</option>
                                    <option value="Jakarta">Jakarta</option>
                                </select>
                            </div>

                            <div>
                                <label className={labelClassName} htmlFor="city">
                                    City <span className="text-[#FF624C]">*</span>
                                </label>
                                <select
                                    className={inputClassName}
                                    defaultValue="Samarinda"
                                    id="city"
                                    name="city"
                                    required
                                >
                                    <option value="Samarinda">Samarinda</option>
                                    <option value="Balikpapan">Balikpapan</option>
                                </select>
                            </div>

                            <div>
                                <label className={labelClassName} htmlFor="zip-code">
                                    ZIP Code
                                </label>
                                <input
                                    className={inputClassName}
                                    id="zip-code"
                                    name="zipCode"
                                    placeholder="555555"
                                />
                            </div>

                            <div className="md:col-span-2">
                                <label className={labelClassName} htmlFor="order-notes">
                                    Order Notes
                                </label>
                                <textarea
                                    className={inputClassName}
                                    id="order-notes"
                                    name="orderNotes"
                                    placeholder="Enter your order notes..."
                                    rows={4}
                                />
                            </div>
                        </div>
                    </div>

                    <aside className="rounded-2xl bg-[#F4F4F4] p-6 md:p-8 lg:col-span-5">
                        <h2 className="mb-6 text-xl font-bold text-[#303030]">
                            Order Summary
                        </h2>

                        <ul>
                            {checkoutData.map((item) => (
                                <li
                                    className="flex items-start justify-between gap-4 border-b border-[#E2E2E2] py-4"
                                    key={item.id}
                                >
                                    <p className="max-w-[180px] text-sm leading-relaxed text-[#303030]">
                                        {item.title}
                                    </p>
                                    <span className="text-sm font-semibold text-[#303030]">
                                        {item.quantity}
                                    </span>
                                    <span className="text-sm font-bold text-[#303030]">
                                        {formatPrice(item.price * item.quantity)}
                                    </span>
                                </li>
                            ))}
                        </ul>

                        <div className="flex items-center justify-between py-4">
                            <span className="flex items-center gap-2 text-sm text-[#303030]">
                                Shipping Fee
                                <span
                                    aria-label="Shipping fee information"
                                    className="flex h-3.5 w-3.5 items-center justify-center rounded-full border border-gray-400 text-[9px] text-gray-500"
                                    title="Shipping fee information"
                                >
                                    i
                                </span>
                            </span>
                            <span className="text-sm font-bold text-[#303030]">
                                $10.00
                            </span>
                        </div>

                        <div className="mt-2 rounded-xl bg-white p-5">
                            <div className="mb-4 flex items-center justify-between">
                                <span className="text-sm font-bold text-[#303030]">
                                    Total
                                </span>
                                <span className="text-base font-bold text-[#303030]">
                                    $4,999.00
                                </span>
                            </div>
                            <button
                                className="w-full rounded-lg bg-[#FF624C] py-3.5 font-semibold text-white transition hover:bg-[#e8533e]"
                                type="submit"
                            >
                                Order Now
                            </button>
                            {orderMessage && (
                                <p className="mt-3 text-center text-sm text-green-700" role="status">
                                    {orderMessage}
                                </p>
                            )}
                        </div>
                    </aside>
                </div>
            </form>
        </section>
    )
}

export default CheckoutMain
