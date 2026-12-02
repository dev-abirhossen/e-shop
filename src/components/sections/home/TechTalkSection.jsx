import { useState } from 'react'
import { FaArrowRight } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import Container from '../../common/Container'
import BlogCard from '../../common/BlogCard'
import techTalkData from '../../../dummyData/techTalkData'

const TechTalkSection = () => {
    const [email, setEmail] = useState('')
    const [newsletterMessage, setNewsletterMessage] = useState('')
    const [isSubscribed, setIsSubscribed] = useState(false)

    const submitNewsletter = (event) => {
        event.preventDefault()

        const normalizedEmail = email.trim()

        if (!normalizedEmail) {
            setNewsletterMessage(techTalkData.newsletter.validation.empty)
            setIsSubscribed(false)
            return
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
            setNewsletterMessage(techTalkData.newsletter.validation.invalid)
            setIsSubscribed(false)
            return
        }

        setEmail('')
        setNewsletterMessage(techTalkData.newsletter.validation.success)
        setIsSubscribed(true)
    }

    const handleEmailChange = (event) => {
        setEmail(event.target.value)
        setNewsletterMessage('')
        setIsSubscribed(false)
    }

    let messageClass = 'text-red-600'
    let messageRole = 'alert'

    if (isSubscribed) {
        messageClass = 'text-green-700'
        messageRole = 'status'
    }

    return (
        <section className="py-10 font-Montserrat">
            <Container className="px-4">
                <div className="flex flex-wrap items-end justify-between gap-4">
                    <div>
                        <h2 className="text-2xl font-bold text-[#2B2B2B] md:text-[28px]">{techTalkData.title}</h2>
                        <p className="mt-1 text-sm text-[#666666]">{techTalkData.subtitle}</p>
                    </div>
                    <Link
                        className="flex items-center gap-2 text-xs font-medium text-[#FF624C] transition-colors hover:text-[#e8533f]"
                        to={techTalkData.viewAllRoute}
                    >
                        {techTalkData.viewAllText}
                        <FaArrowRight aria-hidden="true" className="h-3 w-3" />
                    </Link>
                </div>

                <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-3">
                    {techTalkData.articles.map((article) => (
                        <BlogCard article={article} key={article.id} />
                    ))}
                </div>

                <div aria-label="Our brands" className="my-14 flex flex-wrap items-center justify-between gap-8 py-4">
                    {techTalkData.brands.map((brand) => {
                        let brandClassName = 'text-lg font-bold tracking-tight text-[#303030] transition-opacity hover:opacity-70 sm:text-xl'

                        if (brand.id === 'tencent') {
                            brandClassName += ' italic'
                        }

                        return (
                            <Link
                                aria-label={brand.name}
                                className={brandClassName}
                                key={brand.id}
                                to={brand.route}
                            >
                                {brand.name}
                            </Link>
                        )
                    })}
                </div>

                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#F2F2F2] via-[#ECECEC] to-[#D9D9D9] px-8 py-12 sm:px-12 md:px-16 md:py-14">
                    <div className="relative z-10 max-w-md">
                        <h2 className="text-2xl font-bold text-[#2B2B2B] sm:text-3xl">{techTalkData.newsletter.title}</h2>
                        <p className="mb-6 mt-2 text-sm text-[#666666]">{techTalkData.newsletter.subtitle}</p>
                        <form noValidate onSubmit={submitNewsletter}>
                            <input
                                aria-describedby={newsletterMessage ? 'newsletter-message' : undefined}
                                aria-invalid={Boolean(newsletterMessage && !isSubscribed)}
                                className="w-full max-w-xs rounded-md border border-gray-200 bg-white px-4 py-3 text-sm placeholder:text-gray-400 focus:border-[#FF624C] focus:outline-none"
                                onChange={handleEmailChange}
                                placeholder={techTalkData.newsletter.emailPlaceholder}
                                type="email"
                                value={email}
                            />
                            <button
                                className="mt-3 block rounded-md bg-[#FF624C] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#e8533f]"
                                type="submit"
                            >
                                {techTalkData.newsletter.buttonText}
                            </button>
                            {newsletterMessage && (
                                <p
                                    className={`mt-3 text-sm ${messageClass}`}
                                    id="newsletter-message"
                                    role={messageRole}
                                >
                                    {newsletterMessage}
                                </p>
                            )}
                        </form>
                    </div>
                </div>
            </Container>
        </section>
    )
}

export default TechTalkSection
