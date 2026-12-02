import { useEffect, useState } from 'react'
import { FaArrowRight } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import { Navigation } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/navigation'
import Container from '../../common/Container'
import ProductCard from '../../common/ProductCard'
import newProductsData from '../../../dummyData/newProductsData'

const formatTime = (value) => String(value).padStart(2, '0')

const NewProducts = () => {
    const [activeBatch, setActiveBatch] = useState(0)
    const [selectedCategory, setSelectedCategory] = useState('all')
    const [remainingSeconds, setRemainingSeconds] = useState(newProductsData.sale.timerDurationSeconds)

    useEffect(() => {
        const timerId = setInterval(() => {
            setRemainingSeconds((remaining) => Math.max(remaining - 1, 0))
        }, 1000)

        return () => clearInterval(timerId)
    }, [])

    const allProducts = newProductsData.batches.flat()
    const currentBatchProducts = newProductsData.batches[activeBatch]
    const matchingBatchProducts = []

    currentBatchProducts.forEach((product) => {
        if (selectedCategory === 'all' || product.category === selectedCategory) {
            matchingBatchProducts.push(product)
        }
    })

    let displayedProducts = matchingBatchProducts

    if (matchingBatchProducts.length === 0) {
        displayedProducts = allProducts.filter((product) => product.category === selectedCategory)
    }

    const days = Math.floor(remainingSeconds / 86400)
    const hours = Math.floor((remainingSeconds % 86400) / 3600)
    const minutes = Math.floor((remainingSeconds % 3600) / 60)
    const seconds = remainingSeconds % 60
    const timerValues = [days, hours, minutes, seconds]
    const timerLabels = ['Days', 'Hours', 'Minutes', 'Seconds']

    const handleCategoryChange = (event) => {
        setSelectedCategory(event.target.value)
        setActiveBatch(0)
    }

    const loadNextBatch = () => {
        setActiveBatch((currentBatch) => {
            if (currentBatch === newProductsData.batches.length - 1) {
                return 0
            }

            return currentBatch + 1
        })
    }

    return (
        <>
            <section className="bg-white py-8">
                <Container className="px-4">
                    <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
                        <h2 className="text-lg font-bold text-[#303030]">{newProductsData.title}</h2>
                        <label className="flex items-center gap-2 text-xs text-gray-500">
                            {newProductsData.sortLabel}
                            <select
                                aria-label={newProductsData.sortLabel}
                                className="cursor-pointer border-0 bg-transparent pr-5 text-xs font-medium text-[#FF624C] outline-none"
                                onChange={handleCategoryChange}
                                value={selectedCategory}
                            >
                                {newProductsData.categories.map((category) => (
                                    <option key={category.value} value={category.value}>
                                        {category.label}
                                    </option>
                                ))}
                            </select>
                        </label>
                    </div>

                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:gap-2">
                        {displayedProducts.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>

                    <div className="mt-6 flex justify-center">
                        <button
                            className="rounded border border-[#FF624C] px-4 py-2 text-xs font-medium text-[#FF624C] transition-colors hover:bg-[#FF624C] hover:text-white"
                            onClick={loadNextBatch}
                            type="button"
                        >
                            {newProductsData.loadMoreText}
                        </button>
                    </div>
                </Container>
            </section>

            <section className="bg-[#F5F5F5] py-10">
                <Container className="grid grid-cols-1 items-center gap-8 px-4 md:grid-cols-[0.85fr_1.7fr]">
                    <div className="flex flex-col items-start">
                        <h2 className="text-2xl font-bold text-[#303030]">{newProductsData.sale.title}</h2>
                        <div aria-label="Spring sale countdown" className="mt-5 flex items-start gap-2 sm:gap-3">
                            {timerValues.map((value, index) => (
                                <div className="flex items-start gap-2 sm:gap-3" key={timerLabels[index]}>
                                    <div className="flex min-w-8 flex-col items-center">
                                        <span className="text-sm font-bold tracking-wider text-[#FF624C]">
                                            {formatTime(value)}
                                        </span>
                                        <span className="mt-1 text-[9px] text-gray-500">{timerLabels[index]}</span>
                                    </div>
                                    {index < timerValues.length - 1 && (
                                        <span aria-hidden="true" className="pt-0.5 text-sm font-bold text-[#FF624C]">:</span>
                                    )}
                                </div>
                            ))}
                        </div>
                        <Link
                            className="mt-6 rounded-md bg-[#FF624C] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#e8533f]"
                            to={newProductsData.shopRoute}
                        >
                            {newProductsData.sale.shopText}
                        </Link>
                        <div aria-hidden="true" className="mt-7 grid grid-cols-4 gap-2">
                            {Array.from({ length: 16 }, (_, index) => (
                                <span className="h-1 w-1 rounded-full bg-gray-300" key={index} />
                            ))}
                        </div>
                    </div>

                    <div className="relative min-w-0">
                        <Swiper
                            breakpoints={{ 640: { slidesPerView: 2, spaceBetween: 12 } }}
                            className="new-products-sale-swiper"
                            loop={newProductsData.sale.products.length > 1}
                            modules={[Navigation]}
                            navigation={{ nextEl: '.new-products-sale-next' }}
                            slidesPerView={1.25}
                            spaceBetween={12}
                            watchOverflow={false}
                        >
                            {newProductsData.sale.products.map((product) => (
                                <SwiperSlide className="!h-auto" key={product.id}>
                                    <ProductCard product={product} stockBar={product.stock} />
                                </SwiperSlide>
                            ))}
                        </Swiper>
                        <button
                            aria-label="Next spring sale products"
                            className="new-products-sale-next absolute -right-3 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-gray-300 bg-white text-gray-500 transition-colors hover:border-[#FF624C] hover:text-[#FF624C]"
                            type="button"
                        >
                            <FaArrowRight aria-hidden="true" className="h-3 w-3" />
                        </button>
                    </div>
                </Container>
            </section>
        </>
    )
}

export default NewProducts
