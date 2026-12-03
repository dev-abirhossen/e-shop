import { useState } from 'react'
import { FaRegCommentDots, FaThumbsUp } from 'react-icons/fa'

const initialComments = [
    {
        id: 'angelo-powers',
        name: 'Angelo Powers',
        timeAgo: '2 months ago',
        review:
            "Thanks for this informative article! I'm particularly excited about the potential of 5G connectivity to enable new applications and transform industries. It's amazing to think about the possibilities this technology could unlock.",
        liked: true,
    },
    {
        id: 'edward-paul',
        name: 'Edward Paul',
        timeAgo: '1 month ago',
        review:
            "I'm glad you mentioned blockchain as one of the latest tech trends to watch. I believe this technology has the potential to revolutionize many industries, from finance and healthcare to supply chain management and beyond.",
        liked: false,
    },
    {
        id: 'emilia-chen',
        name: 'Emilia Chen',
        timeAgo: '1 month ago',
        review:
            'I appreciate this overview of the latest tech trends. As someone interested in emerging technologies, I find it helpful to have a broad understanding of what is happening in the industry.',
        liked: false,
    },
]

const BlogComments = () => {
    const [comments, setComments] = useState(initialComments)
    const [formData, setFormData] = useState({
        review: '',
        name: '',
        email: '',
    })
    const [errors, setErrors] = useState({})
    const [successMessage, setSuccessMessage] = useState('')

    const handleChange = (event) => {
        const { name, value } = event.target

        setFormData({ ...formData, [name]: value })
        setErrors({ ...errors, [name]: '' })
        setSuccessMessage('')
    }

    const handleSubmit = (event) => {
        event.preventDefault()

        const nextErrors = {}

        if (!formData.review.trim()) {
            nextErrors.review = 'Please enter your review.'
        }

        if (!formData.name.trim()) {
            nextErrors.name = 'Please enter your name.'
        }

        if (!formData.email.trim()) {
            nextErrors.email = 'Please enter your email address.'
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            nextErrors.email = 'Please enter a valid email address.'
        }

        setErrors(nextErrors)

        if (Object.keys(nextErrors).length > 0) {
            setSuccessMessage('')
            return
        }

        setComments((currentComments) => [
            ...currentComments,
            {
                id: `comment-${Date.now()}`,
                name: formData.name.trim(),
                timeAgo: 'Just now',
                review: formData.review.trim(),
                liked: false,
            },
        ])
        setFormData({ review: '', name: '', email: '' })
        setSuccessMessage('Your comment has been added.')
    }

    const toggleLike = (commentId) => {
        setComments((currentComments) =>
            currentComments.map((comment) =>
                comment.id === commentId ? { ...comment, liked: !comment.liked } : comment,
            ),
        )
    }

    return (
        <div className="font-Montserrat">
            <section className="mt-8 border-t border-gray-200 pt-8">
                <h2 className="mb-6 text-xl font-bold text-[#303030] md:text-2xl">Comments</h2>

                {comments.map((comment) => (
                    <article className="mb-5 flex items-start gap-3" key={comment.id}>
                        <div aria-hidden="true" className="h-11 w-11 shrink-0 rounded-full bg-gray-200" />
                        <div className="min-w-0 flex-1">
                            <h3 className="text-xs font-semibold text-[#303030]">{comment.name}</h3>
                            <div className="mt-1 flex flex-wrap items-center gap-2 text-[10px] text-gray-500">
                                <span aria-label="5 out of 5 stars" className="text-[#FED550]">
                                    ★★★★★
                                </span>
                                <span aria-hidden="true" className="text-gray-300">|</span>
                                <span>{comment.timeAgo}</span>
                                <span aria-hidden="true" className="text-gray-300">|</span>
                                <button
                                    aria-label={`Like ${comment.name}'s comment`}
                                    aria-pressed={comment.liked}
                                    className={comment.liked ? 'text-[#FF624C]' : 'text-gray-400'}
                                    onClick={() => toggleLike(comment.id)}
                                    type="button"
                                >
                                    <FaThumbsUp aria-hidden="true" />
                                </button>
                                <FaRegCommentDots aria-hidden="true" className="text-gray-400" />
                            </div>
                            <p className="mt-2 text-xs leading-relaxed text-gray-600 md:text-sm">
                                {comment.review}
                            </p>
                        </div>
                    </article>
                ))}

                <div className="my-8 text-center">
                    <button
                        className="rounded-md border border-[#FF624C] px-6 py-2.5 text-xs font-medium text-[#FF624C] hover:bg-[#FF624C] hover:text-white md:text-sm"
                        type="button"
                    >
                        Load More Comments
                    </button>
                </div>
            </section>

            <section className="mb-14 rounded-2xl bg-[#F5F5F5] p-6 md:p-8">
                <h2 className="text-lg font-bold text-[#303030]">Leave A Comment</h2>
                <p className="mt-1 text-xs text-gray-500">
                    Your email will not be shown on the comment section. Required fields are marked{' '}
                    <span className="text-[#FF624C]">*</span>
                </p>

                <form className="mt-5 space-y-4" noValidate onSubmit={handleSubmit}>
                    <div>
                        <label className="mb-2 block text-xs font-medium text-[#303030]" htmlFor="comment-review">
                            Your Review <span className="text-[#FF624C]">*</span>
                        </label>
                        <textarea
                            aria-invalid={Boolean(errors.review)}
                            className="min-h-24 w-full rounded-lg bg-white px-4 py-3 text-sm text-[#303030] placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-[#FF624C]"
                            id="comment-review"
                            name="review"
                            onChange={handleChange}
                            placeholder="Enter your review message ..."
                            value={formData.review}
                        />
                        {errors.review && <p className="mt-1 text-xs text-red-600">{errors.review}</p>}
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                            <label className="mb-2 block text-xs font-medium text-[#303030]" htmlFor="comment-name">
                                Name <span className="text-[#FF624C]">*</span>
                            </label>
                            <input
                                aria-invalid={Boolean(errors.name)}
                                className="w-full rounded-lg bg-white px-4 py-3 text-sm text-[#303030] placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-[#FF624C]"
                                id="comment-name"
                                name="name"
                                onChange={handleChange}
                                placeholder="Amelia Robert"
                                value={formData.name}
                            />
                            {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
                        </div>

                        <div>
                            <label className="mb-2 block text-xs font-medium text-[#303030]" htmlFor="comment-email">
                                Email <span className="text-[#FF624C]">*</span>
                            </label>
                            <input
                                aria-invalid={Boolean(errors.email)}
                                className="w-full rounded-lg bg-white px-4 py-3 text-sm text-[#303030] placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-[#FF624C]"
                                id="comment-email"
                                name="email"
                                onChange={handleChange}
                                placeholder="amelia.watson@eshop.com"
                                type="email"
                                value={formData.email}
                            />
                            {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
                        </div>
                    </div>

                    <button
                        className="rounded-md bg-[#FF624C] px-6 py-2.5 text-xs font-medium text-white hover:bg-[#e5533f]"
                        type="submit"
                    >
                        Submit
                    </button>

                    {successMessage && (
                        <p className="text-sm text-green-700" role="status">
                            {successMessage}
                        </p>
                    )}
                </form>
            </section>
        </div>
    )
}

export default BlogComments
