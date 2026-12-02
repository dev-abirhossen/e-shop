import { FaArrowRight } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import Container from '../../common/Container'
import ProductCard from '../../common/ProductCard'
import bestSellerData from '../../../dummyData/bestSellerData'

const BestSeller = () => {
    return (
        <section className="py-10 font-[var(--font-Montserrat)]">
            <Container className="grid grid-cols-1 gap-8 px-4 lg:grid-cols-[minmax(0,3fr)_minmax(250px,1.1fr)]">
                <div>
                    <div className="flex items-center justify-between">
                        <h2 className="text-lg font-bold text-[#303030]">{bestSellerData.title}</h2>
                        <Link
                            className="flex items-center gap-2 text-xs font-medium text-[#FF624C] transition-colors hover:text-[#e8533f]"
                            to={bestSellerData.shopRoute}
                        >
                            {bestSellerData.viewAllText}
                            <FaArrowRight aria-hidden="true" className="h-3 w-3" />
                        </Link>
                    </div>

                    <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {bestSellerData.products.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </div>

                <aside className="flex min-h-130 flex-col items-center justify-center rounded-2xl bg-[#F2F2F2] p-8 text-center md:min-h-full">
                    <h2 className="whitespace-pre-line text-xl font-bold leading-6 text-[#303030]">
                        {bestSellerData.promo.title}
                    </h2>
                    <p className="mt-3 text-sm text-gray-500">{bestSellerData.promo.subtitle}</p>
                    <Link
                        className="mt-6 rounded-md bg-[#FF624C] px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#e8533f]"
                        to={bestSellerData.shopRoute}
                    >
                        {bestSellerData.promo.buttonText}
                    </Link>
                </aside>
            </Container>
        </section>
    )
}

export default BestSeller
