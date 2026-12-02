import { useEffect, useState } from 'react'
import { FaChevronDown, FaChevronRight, FaTimes } from 'react-icons/fa'
import faqData from '../../../dummyData/faqData'
import Container from '../../common/Container'

const getDotClass = (color) => {
    if (color === 'dark') return 'bg-[#303030]'
    if (color === 'coral') return 'bg-[#FF624C]'
    return 'bg-white'
}

const FaqSection = () => {
    const [openItem, setOpenItem] = useState(faqData.defaultOpenId)
    const [isFormOpen, setIsFormOpen] = useState(false)
    const [isSubmitted, setIsSubmitted] = useState(false)

    useEffect(() => {
        if (!isFormOpen) return undefined

        const handleKeyDown = (event) => {
            if (event.key === 'Escape') {
                setIsFormOpen(false)
                setIsSubmitted(false)
            }
        }

        document.addEventListener('keydown', handleKeyDown)
        return () => document.removeEventListener('keydown', handleKeyDown)
    }, [isFormOpen])

    const closeForm = () => {
        setIsFormOpen(false)
        setIsSubmitted(false)
    }

    const submitQuestion = (event) => {
        event.preventDefault()
        setIsSubmitted(true)
    }

    const toggleQuestion = (itemId) => {
        if (openItem === itemId) {
            setOpenItem('')
        } else {
            setOpenItem(itemId)
        }
    }

    const openQuestionForm = () => {
        setIsSubmitted(false)
        setIsFormOpen(true)
    }

    return (
        <section className=" px-4 py-10 font-Montserrat bg-gray1">
          <Container>
              <div className="grid grid-cols-1 items-center gap-10 rounded-2xl bg-[#F2F2F2] px-6 py-12 sm:px-10 md:px-14 md:py-16 lg:grid-cols-12 lg:gap-12">
                <div className="flex flex-col gap-4 lg:col-span-7">
                    {faqData.items.map((item) => {
                        const isOpen = openItem === item.id
                        let cardClassName = 'rounded-xl bg-white px-6 py-5 transition-all duration-200 border border-transparent'
                        let badgeClassName = 'flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FF624C] text-white'
                        let answerClassName = 'grid transition-[grid-template-rows] duration-200 grid-rows-[0fr]'
                        let ArrowIcon = FaChevronRight

                        if (isOpen) {
                            cardClassName = 'rounded-xl bg-white px-6 py-5 transition-all duration-200 border border-gray-200'
                            badgeClassName = 'flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#FF624C]/50 text-[#FF624C]'
                            answerClassName = 'grid transition-[grid-template-rows] duration-200 grid-rows-[1fr]'
                            ArrowIcon = FaChevronDown
                        }

                        return (
                            <article
                                className={cardClassName}
                                key={item.id}
                            >
                                <button
                                    aria-controls={`faq-answer-${item.id}`}
                                    aria-expanded={isOpen}
                                    className="flex w-full items-center gap-4 text-left"
                                    onClick={() => toggleQuestion(item.id)}
                                    type="button"
                                >
                                    <span className={badgeClassName}>
                                        <ArrowIcon aria-hidden="true" className="h-2 w-2" />
                                    </span>
                                    <span className="text-sm font-semibold text-[#2B2B2B] sm:text-base">
                                        {item.question}
                                    </span>
                                </button>
                                <div
                                    aria-hidden={!isOpen}
                                    className={answerClassName}
                                    id={`faq-answer-${item.id}`}
                                >
                                    <div className="overflow-hidden">
                                        <p className="mt-3 pl-9 text-xs leading-relaxed text-[#666666] sm:text-sm">
                                            {item.answer}
                                        </p>
                                    </div>
                                </div>
                            </article>
                        )
                    })}
                </div>

                <div className="relative flex flex-col justify-center lg:col-span-5">
                    <div aria-hidden="true" className="absolute -top-8 right-0 grid grid-cols-5 gap-3">
                        {faqData.dotPattern.map((color, index) => (
                            <span className={`h-1.5 w-1.5 rounded-full ${getDotClass(color)}`} key={index} />
                        ))}
                    </div>
                    <h2 className="whitespace-pre-line text-3xl font-bold leading-[1.15] text-[#2B2B2B] sm:text-4xl">
                        {faqData.content.heading}
                    </h2>
                    <p className="mb-6 mt-3 text-sm text-[#666666]">
                        {faqData.content.subtitle}
                    </p>
                    <button
                        className="w-fit rounded-md bg-[#FF624C] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#e8533f]"
                        onClick={openQuestionForm}
                        type="button"
                    >
                        {faqData.content.askButtonText}
                    </button>
                </div>
            </div>

            {isFormOpen && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4 py-8"
                    onClick={(event) => {
                        if (event.target === event.currentTarget) closeForm()
                    }}
                >
                    <div
                        aria-labelledby="faq-form-title"
                        aria-modal="true"
                        className="relative w-full max-w-md rounded-xl bg-white p-6 shadow-xl"
                        role="dialog"
                    >
                        <button
                            aria-label="Close question form"
                            className="absolute right-4 top-4 text-gray-500 transition-colors hover:text-[#FF624C]"
                            onClick={closeForm}
                            type="button"
                        >
                            <FaTimes aria-hidden="true" />
                        </button>
                        <h2 className="pr-8 text-xl font-bold text-[#2B2B2B]" id="faq-form-title">
                            {faqData.content.askFormTitle}
                        </h2>
                        {isSubmitted ? (
                            <p className="mt-5 text-sm leading-relaxed text-[#666666]" role="status">
                                {faqData.content.successMessage}
                            </p>
                        ) : (
                            <form className="mt-5 flex flex-col gap-4" onSubmit={submitQuestion}>
                                <label className="flex flex-col gap-1.5 text-sm font-medium text-[#2B2B2B]">
                                    {faqData.content.nameLabel}
                                    <input
                                        autoComplete="name"
                                        className="rounded-md border border-gray-300 px-3 py-2 font-normal outline-none focus:border-[#FF624C]"
                                        name="name"
                                        required
                                    />
                                </label>
                                <label className="flex flex-col gap-1.5 text-sm font-medium text-[#2B2B2B]">
                                    {faqData.content.emailLabel}
                                    <input
                                        autoComplete="email"
                                        className="rounded-md border border-gray-300 px-3 py-2 font-normal outline-none focus:border-[#FF624C]"
                                        name="email"
                                        required
                                        type="email"
                                    />
                                </label>
                                <label className="flex flex-col gap-1.5 text-sm font-medium text-[#2B2B2B]">
                                    {faqData.content.questionLabel}
                                    <textarea
                                        className="min-h-24 resize-y rounded-md border border-gray-300 px-3 py-2 font-normal outline-none focus:border-[#FF624C]"
                                        name="question"
                                        required
                                        rows="4"
                                    />
                                </label>
                                <button
                                    className="w-fit rounded-md bg-[#FF624C] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#e8533f]"
                                    type="submit"
                                >
                                    {faqData.content.submitButtonText}
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            )}
          </Container>
        </section>
    )
}

export default FaqSection
