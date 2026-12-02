import { useState } from 'react'
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import Container from '../../common/Container'
import ProductCard from '../../common/ProductCard'
import featuredData from '../../../dummyData/featuredData'

const Featured = () => {
    const [activeIndex, setActiveIndex] = useState(0)
    const { products } = featuredData

    const getOrderedProducts = () => {
        const ordered = []

        for (let index = 0; index < products.length; index += 1) {
            const productIndex = (index + activeIndex) % products.length
            ordered.push(products[productIndex])
        }

        return ordered
    }

    const showPrevious = () => {
        if (products.length === 0) return
        setActiveIndex((current) => (current - 1 + products.length) % products.length)
    }

    const showNext = () => {
        if (products.length === 0) return
        setActiveIndex((current) => (current + 1) % products.length)
    }

    return (
        <section className="bg-white py-8">
            <Container className="px-4">
                <div className="flex items-center justify-between">
                    <h2 className="text-lg font-bold text-[#303030]">{featuredData.title}</h2>
                    <Link
                        className="flex items-center gap-2 text-xs font-medium text-[#FF624C] transition-colors hover:text-[#e8533f]"
                        to={featuredData.shopRoute}
                    >
                        {featuredData.viewAllText}
                        <FaArrowRight aria-hidden="true" className="h-3 w-3" />
                    </Link>
                </div>

                <div className="relative mt-5">
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:gap-2">
                        {getOrderedProducts().map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                    {products.length > 1 && (
                        <>
                            <button
                                aria-label="Show previous featured products"
                                className="absolute -left-2 top-[92px] z-20 flex h-8 w-8 items-center justify-center rounded-full border border-gray-300 bg-white text-gray-500 transition-colors hover:border-[#FF624C] hover:text-[#FF624C] sm:-left-3"
                                onClick={showPrevious}
                                type="button"
                            >
                                <FaArrowLeft aria-hidden="true" className="h-3 w-3" />
                            </button>
                            <button
                                aria-label="Show next featured products"
                                className="absolute -right-2 top-[92px] z-20 flex h-8 w-8 items-center justify-center rounded-full border border-gray-300 bg-white text-gray-500 transition-colors hover:border-[#FF624C] hover:text-[#FF624C] sm:-right-3"
                                onClick={showNext}
                                type="button"
                            >
                                <FaArrowRight aria-hidden="true" className="h-3 w-3" />
                            </button>
                        </>
                    )}
                </div>

                <div className="mt-10 grid grid-cols-1 gap-3 lg:grid-cols-5">
                    {featuredData.banners.map((banner) => (
                        <article
                            className={`${banner.className} py-25  flex min-h-[238px] flex-col items-start justify-center rounded-lg bg-[#F4F4F4] px-7`}
                            key={banner.id}
                        >
                            <h3 className="max-w-[260px] text-4xl font-bold font-Poppins text-[#303030]">
                                {banner.title}
                            </h3>
                            <p className="mt-3 text-black1 max-w-sm text-lg font-normal leading-7.5 font-Montserrat">
                                {banner.description}
                            </p>
                            <Link
                                className="mt-7 inline-flex rounded-md bg-[#FF624C] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#e8533f]"
                                to={featuredData.shopRoute}
                            >
                                {banner.buttonText}
                            </Link>
                        </article>
                    ))}
                </div>
            </Container>
        </section>
    )
}

export default Featured
