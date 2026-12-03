import { useState } from 'react'
import { FaSearch } from 'react-icons/fa'
import newSpeakerImage from '../../../assets/image/new-speaker.jpg'
import featuredTvImage from '../../../assets/image/featured-tv.jpg'
import Container from '../../common/Container'

const categories = [
    'Tech News',
    'Product Reviews',
    'How-to Guides',
    'Lifestyle',
    'Emerging Tech Insights',
]

const tags = ['Tech', 'Trends', 'Innovation', 'Tips', 'Gadgets', 'Future', 'Smart Devices']

const recentPosts = [
    {
        id: 'wireless-earbuds',
        title: 'The Benefits of Using Wireless Earbuds',
        date: 'April 10, 2025',
        image: newSpeakerImage,
    },
    {
        id: 'smart-tv',
        title: 'Why You Should Upgrade to a Smart TV',
        date: 'April 05, 2025',
        image: featuredTvImage,
    },
]

const BlogSidebar = ({ onSelectPost }) => {
    const [search, setSearch] = useState('')

    return (
        <section >
            <Container>
                <div className="max-w-[440px] min-w-0 space-y-5">
                    <div className="p-10 rounded-xl bg-[#FF624C] p-5">
                        <h2 className="text-sm mb-6 font-bold text-white">Blog Search</h2>
                        <form
                            className="mt-3 flex h-10 items-center rounded-md bg-white"
                            onSubmit={(event) => event.preventDefault()}
                        >
                            <input
                                className="flex-1 rounded-[10px] bg-transparent px-3 text-sm text-[#303030] placeholder:text-gray-400 outline-none"
                                onChange={(event) => setSearch(event.target.value)}
                                placeholder="Search here..."
                                value={search}
                            />
                            <button
                                aria-label="Search"
                                className="flex h-full w-10 items-center justify-center text-gray-500"
                                type="submit"
                            >
                                <FaSearch aria-hidden="true" className="h-3 w-3" />
                            </button>
                        </form>
                    </div>

                    <div className="p-10 rounded-xl bg-[#303030] p-5">
                        <h2 className="text-sm font-bold text-white">Categories</h2>
                        <div className="mt-3 border-t border-white/20">
                            {categories.map((category) => (
                                <button
                                    className="w-full border-b border-white/10 py-3 text-left text-xs text-gray-200 transition-colors last:border-b-0 hover:text-white"
                                    key={category}
                                    type="button"
                                >
                                    {category}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="p-10 rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
                        <h2 className="text-sm font-bold text-[#303030]">Tags</h2>
                        <div className="mt-3 flex flex-wrap gap-2">
                            {tags.map((tag) => (
                                <button
                                    className="rounded-full border border-gray-200 px-3 py-1 text-xs text-gray-600 hover:border-[#FF624C] hover:text-[#FF624C]"
                                    key={tag}
                                    type="button"
                                >
                                    {tag}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h2 className="text-sm font-bold text-[#303030]">Recent Posts</h2>
                        <div className="mb-4 mt-2 h-0.5 w-10 bg-[#FF624C]" />
                        <div className="grid grid-cols-1 gap-4">
                            {recentPosts.map((post) => (
                                <button
                                    aria-label={`Open ${post.title}`}
                                    className="block w-full text-left"
                                    key={post.id}
                                    onClick={() => onSelectPost?.(post.title)}
                                    type="button"
                                >
                                    <img
                                        alt={post.title}
                                        className="aspect-[16/9] w-full rounded-lg bg-[#D9D9D9] object-cover"
                                        src={post.image}
                                    />
                                    <span className="mt-2 block text-xs font-bold leading-snug text-[#303030]">
                                        {post.title}
                                    </span>
                                    <span className="mt-1 block text-[10px] text-gray-500">{post.date}</span>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    )
}

export default BlogSidebar
