import {
    FaCalendarAlt,
    FaFacebookF,
    FaInstagram,
    FaRegCommentDots,
    FaTwitter,
    FaUser,
} from 'react-icons/fa'
import techTalkImage from '../../../assets/image/tech-talk-gadgets.jpg'

const trendPoints = [
    {
        number: '01',
        title: '5G Connectivity',
        description:
            '5G networks bring faster speeds and lower latency, helping people connect devices and access information with less delay.',
    },
    {
        number: '02',
        title: 'Artificial Intelligence (AI)',
        description:
            'AI is making everyday tools more helpful, from smarter recommendations to assistants that can understand and respond to people.',
    },
    {
        number: '03',
        title: 'Virtual Reality (VR) and Augmented Reality (AR)',
        description:
            'VR and AR create new ways to experience games, learning, shopping, and work by blending digital content with our surroundings.',
    },
    {
        number: '04',
        title: 'Internet of Things (IoT)',
        description:
            'Connected devices can share information and work together, making homes and workplaces more convenient and efficient.',
    },
    {
        number: '05',
        title: 'Edge Computing',
        description:
            'Processing data closer to where it is created can help connected services respond faster and reduce unnecessary data transfers.',
    },
    {
        number: '06',
        title: 'Blockchain',
        description:
            'Blockchain provides a shared way to record information, with potential uses in digital ownership, payments, and supply chains.',
    },
    {
        number: '07',
        title: 'Quantum Computing',
        description:
            'Quantum computing is an emerging field that may help solve certain complex problems beyond the reach of traditional computers.',
    },
]

const tags = [
    'Technology',
    'Trends',
    'Innovation',
    'Tech',
    'Artificial Intelligence',
    'Virtual Reality',
    'Augmented Reality',
    'Internet of Things',
    '5G Connectivity',
    'Blockchain',
    'Quantum Computing',
    'Emerging Technologies',
]

const BlogContent = () => {
    return (
        <article className="min-w-0 font-Montserrat">
            <h1 className="text-2xl font-bold leading-snug text-[#303030] md:text-3xl">
                The Latest Tech Trends You Need to Know About
            </h1>

            <div className="mb-6 mt-3 flex flex-wrap items-center gap-5 text-xs text-gray-500">
                <span className="flex items-center gap-2">
                    <FaUser aria-hidden="true" />
                    Admin User
                </span>
                <span className="flex items-center gap-2">
                    <FaCalendarAlt aria-hidden="true" />
                    12 April 2025
                </span>
                <span className="flex items-center gap-2">
                    <FaRegCommentDots aria-hidden="true" />
                    03 Comments
                </span>
            </div>

            <div className="mb-7 h-[260px] overflow-hidden rounded-xl bg-gray-200 sm:h-[340px] md:h-[400px]">
                <img
                    alt="Modern technology gadgets"
                    className="h-full w-full object-cover"
                    src={techTalkImage}
                />
            </div>

            <p className="mb-7 text-sm leading-relaxed text-gray-600">
                Technology continues to change the way we live, work, and connect. From faster networks to
                intelligent devices, these developments are opening up new possibilities in everyday life.
                Here are seven trends worth knowing about.
            </p>

            <div>
                {trendPoints.map((point) => (
                    <div className="mb-6 flex items-start gap-4" key={point.number}>
                        <span className="mt-0.5 flex h-8 min-w-[32px] items-center justify-center rounded-full bg-[#FF624C] text-xs font-semibold text-white">
                            {point.number}
                        </span>
                        <div>
                            <h2 className="mb-1.5 text-sm font-semibold text-[#303030] md:text-base">
                                {point.title}
                            </h2>
                            <p className="text-sm leading-relaxed text-gray-600">{point.description}</p>
                        </div>
                    </div>
                ))}
            </div>

            <p className="mb-7 mt-4 text-sm leading-relaxed text-gray-600">
                These trends are shaping the next generation of products and services. As they continue to
                develop, thoughtful and responsible use will help make the most of what technology can offer.
            </p>

            <div className="mb-6 flex flex-wrap items-center justify-center gap-2.5 rounded-xl bg-[#F5F5F5] p-4">
                {tags.map((tag) => (
                    <span
                        className="rounded-md border border-gray-200 bg-white px-3 py-1.5 text-xs text-gray-600"
                        key={tag}
                    >
                        {tag}
                    </span>
                ))}
            </div>

            <nav
                aria-label="Post navigation and sharing"
                className="flex items-center justify-between border-b border-t border-gray-200 py-4 text-xs font-medium text-[#303030] md:text-sm"
            >
                <button className="whitespace-nowrap" type="button">
                    ← Prev Post
                </button>
                <div className="flex items-center gap-3">
                    <button aria-label="Share on Facebook" type="button">
                        <FaFacebookF aria-hidden="true" />
                    </button>
                    <button aria-label="Share on Twitter" type="button">
                        <FaTwitter aria-hidden="true" />
                    </button>
                    <button aria-label="Share on Instagram" type="button">
                        <FaInstagram aria-hidden="true" />
                    </button>
                </div>
                <button className="whitespace-nowrap" type="button">
                    Next Post →
                </button>
            </nav>
        </article>
    )
}

export default BlogContent
