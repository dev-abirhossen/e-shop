import { FaRegClock } from 'react-icons/fa'
import { Link } from 'react-router-dom'

const BlogCard = ({ article }) => {
    return (
        <article className="group rounded-2xl border border-transparent p-4 transition-all duration-300 hover:border-gray-200 hover:shadow-sm">
            <Link
                aria-label={`Read ${article.title}`}
                className="block aspect-[4/3] overflow-hidden rounded-xl bg-gray-200"
                to={article.url}
            >
                <img
                    alt={article.imageAlt}
                    className="h-full w-full object-cover"
                    src={article.image}
                />
            </Link>
            <Link
                className="mb-5 mt-4 line-clamp-2 block text-sm font-semibold leading-snug text-[#303030] md:text-base"
                to={article.url}
            >
                {article.title}
            </Link>
            <div className="flex items-center justify-between gap-3">
                <Link
                    className="rounded-md bg-[#FF624C] px-3 py-1 text-xs font-medium text-white"
                    to={article.categoryRoute}
                >
                    {article.category}
                </Link>
                <span className="flex items-center gap-1.5 whitespace-nowrap text-xs text-gray-500">
                    <FaRegClock aria-hidden="true" className="h-3 w-3" />
                    {article.date}
                </span>
            </div>
        </article>
    )
}

export default BlogCard
