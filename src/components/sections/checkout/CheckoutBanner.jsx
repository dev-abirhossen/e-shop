import { useState } from 'react'

const CheckoutBanner = () => {
    const [email, setEmail] = useState('')
    const [message, setMessage] = useState('')

    const handleSubscribe = (event) => {
        event.preventDefault()
        setEmail('')
        setMessage('Thanks for subscribing!')
    }

    const handleEmailChange = (event) => {
        setEmail(event.target.value)
        setMessage('')
    }

    return (
        <section className="my-12">
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#F5F5F5] via-[#EBEBEB] to-[#D4D4D4] px-8 py-12 md:px-14 md:py-16">
                <div
                    aria-hidden="true"
                    className="absolute inset-y-0 right-0 w-1/2 bg-[#D4D4D4]"
                />
                <div className="relative z-10 max-w-md">
                    <h2 className="mb-3 text-2xl font-bold text-[#303030] md:text-3xl">
                        Get Our Updates
                    </h2>
                    <p className="mb-6 text-sm leading-relaxed text-[#666666]">
                        Browse our wide selection of electronics and find the perfect promo for you from newsletter.
                    </p>

                    <form className="flex max-w-sm flex-col items-start" onSubmit={handleSubscribe}>
                        <label className="sr-only" htmlFor="checkout-updates-email">
                            Email address
                        </label>
                        <input
                            className="mb-4 w-full rounded-lg border border-[#E0E0E0] bg-white px-4 py-3 text-sm placeholder:text-[#999999] focus:outline-none focus:border-[#FF624C]"
                            id="checkout-updates-email"
                            onChange={handleEmailChange}
                            placeholder="Enter your email address..."
                            required
                            type="email"
                            value={email}
                        />
                        <button
                            className="rounded-lg bg-[#FF624C] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#e8533e]"
                            type="submit"
                        >
                            Subscribe
                        </button>
                        {message && (
                            <p className="mt-3 text-sm text-green-700" role="status">
                                {message}
                            </p>
                        )}
                    </form>
                </div>
            </div>
        </section>
    )
}

export default CheckoutBanner
