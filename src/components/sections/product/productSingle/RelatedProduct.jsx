import { Link } from 'react-router-dom'
import Container from '../../../common/Container'
import ProductCard from '../../../common/ProductCard'
import { relatedProductsData } from '../../../../dummyData/relatedProductsData'

const RelatedProduct = () => {
  return (
    <section className="bg-white py-10">
      <Container maxWidth="max-w-figma" className="px-4 sm:px-6 lg:px-10">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-xl font-bold text-[#303030] sm:text-2xl">Related Products</h2>
          <Link className="text-xs font-semibold text-[#FF624C] transition-colors hover:text-[#e8533f]" to="/products">
            View All →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {relatedProductsData.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-8 rounded-xl bg-gradient-to-r from-[#f1f4ff] via-[#f4f4f7] to-[#e1e4ea] px-8 py-10 sm:px-14 sm:py-12">
          <h3 className="max-w-md text-xl font-bold leading-7 text-[#303030] sm:text-2xl">
            Get Up-to-Date Gadget Technology
          </h3>
          <p className="mt-4 max-w-md text-sm leading-6 text-gray-500">
            Browse our wide selection of electronics and find the perfect promo for you from newsletter.
          </p>
          <Link
            className="mt-6 inline-flex h-10 items-center justify-center rounded-md bg-[#FF624C] px-5 text-xs font-semibold text-white transition-colors hover:bg-[#e8533f]"
            to="/products"
          >
            Shop Now
          </Link>
        </div>
      </Container>
    </section>
  )
}

export default RelatedProduct