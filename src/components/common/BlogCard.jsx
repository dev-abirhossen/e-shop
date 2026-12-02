import { FaRegClock } from 'react-icons/fa'
import { Link } from 'react-router-dom'

const BlogCard = ({ article }) => {
    return (
        <article className="group -m-3 rounded-2xl border border-transparent p-3 transition-all duration-200 hover:border-gray-200">
            <Link
                aria-label={`Read ${article.title}`}
                className="block aspect-[4/3] overflow-hidden rounded-xl bg-[#D9D9D9]"
                to={article.url}
            >
                <img
                    alt={article.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    src={article.image}
                />
            </Link>
            <Link
                className="mt-4 block text-base font-bold leading-snug text-[#2B2B2B] sm:text-[17px]"
                to={article.url}
            >
                {article.title}
            </Link>
            <div className="mt-4 flex items-center justify-between gap-3">
                <Link
                    className="rounded-sm bg-[#FF624C] px-3 py-1 text-xs font-medium text-white transition-colors hover:bg-[#e8533f]"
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
