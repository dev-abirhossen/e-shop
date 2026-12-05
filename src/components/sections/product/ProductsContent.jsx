import { useState } from 'react'
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import Container from '../../common/Container'
import ProductCard from '../../common/ProductCard'
import productsData from '../../../dummyData/productsData'

const ProductsContent = ({ viewMode }) => {
    const [currentPage, setCurrentPage] = useState(3)

    return (
        <section className="bg-white pb-8">
            <Container className="px-4">
                <div
                    className={viewMode === 'list'
                        ? 'flex flex-col gap-3'
                        : 'grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 lg:gap-2'}
                >
                    {productsData.products.map((product) => (
                        <ProductCard key={product.id} product={product} viewMode={viewMode} />
                    ))}
                </div>

                <div className="mt-8 flex items-center justify-center gap-2">
                    <button
                        aria-label="Previous page"
                        className="flex h-7 w-7 items-center justify-center text-gray-500 transition-colors hover:text-[#FF624C]"
                        onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
                        type="button"
                    >
                        <FaChevronLeft aria-hidden="true" className="h-3 w-3" />
                    </button>

                    <Swiper
                        className="!mx-0 w-[148px]"
                        slidesPerView="auto"
                        spaceBetween={2}
                    >
                        <SwiperSlide className="!flex !h-7 !w-7 items-center justify-center">
                            <button
                                aria-current={currentPage === 1 ? 'page' : undefined}
                                aria-label="Page 1"
                                className={`flex h-7 w-7 items-center justify-center rounded-sm text-xs transition-colors ${
                                    currentPage === 1 ? 'bg-[#FF624C] text-white' : 'text-[#303030] hover:text-[#FF624C]'
                                }`}
                                onClick={() => setCurrentPage(1)}
                                type="button"
                            >
                                1
                            </button>
                        </SwiperSlide>
                        <SwiperSlide className="!flex !h-7 !w-7 items-center justify-center">
                            <button
                                aria-current={currentPage === 2 ? 'page' : undefined}
                                aria-label="Page 2"
                                className={`flex h-7 w-7 items-center justify-center rounded-sm text-xs transition-colors ${
                                    currentPage === 2 ? 'bg-[#FF624C] text-white' : 'text-[#303030] hover:text-[#FF624C]'
                                }`}
                                onClick={() => setCurrentPage(2)}
                                type="button"
                            >
                                2
                            </button>
                        </SwiperSlide>
                        <SwiperSlide className="!flex !h-7 !w-7 items-center justify-center">
                            <button
                                aria-current={currentPage === 3 ? 'page' : undefined}
                                aria-label="Page 3"
                                className={`flex h-7 w-7 items-center justify-center rounded-sm text-xs transition-colors ${
                                    currentPage === 3 ? 'bg-[#FF624C] text-white' : 'text-[#303030] hover:text-[#FF624C]'
                                }`}
                                onClick={() => setCurrentPage(3)}
                                type="button"
                            >
                                3
                            </button>
                        </SwiperSlide>
                        <SwiperSlide className="!flex !h-7 !w-7 items-center justify-center">
                            <span className="text-xs text-[#303030]">...</span>
                        </SwiperSlide>
                        <SwiperSlide className="!flex !h-7 !w-7 items-center justify-center">
                            <button
                                aria-current={currentPage === 10 ? 'page' : undefined}
                                aria-label="Page 10"
                                className={`flex h-7 w-7 items-center justify-center rounded-sm text-xs transition-colors ${
                                    currentPage === 10 ? 'bg-[#FF624C] text-white' : 'text-[#303030] hover:text-[#FF624C]'
                                }`}
                                onClick={() => setCurrentPage(10)}
                                type="button"
                            >
                                10
                            </button>
                        </SwiperSlide>
                    </Swiper>

                    <button
                        aria-label="Next page"
                        className="flex h-7 w-7 items-center justify-center text-gray-500 transition-colors hover:text-[#FF624C]"
                        onClick={() => setCurrentPage((page) => Math.min(10, page + 1))}
                        type="button"
                    >
                        <FaChevronRight aria-hidden="true" className="h-3 w-3" />
                    </button>
                </div>
            </Container>
        </section>
    )
}

export default ProductsContent
