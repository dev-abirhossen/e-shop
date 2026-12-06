import { useState } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import { FaChevronRight, FaExpand, FaShoppingCart, FaStar, FaTruck } from 'react-icons/fa'
import { MdOutlineKeyboardReturn, MdShield } from 'react-icons/md'
import Container from '../../../common/Container'
import Button from '../../../utils/Button'
import productsData from '../../../../dummyData/productsData'
import laptopImage from '../../../../assets/image/featured-laptop.jpg'

const Details = () => {
  const [activeImage, setActiveImage] = useState(0)
  const [activeVariant, setActiveVariant] = useState('Space Gray')
  const [quantity, setQuantity] = useState(1)
  const [isExpanded, setIsExpanded] = useState(false)
  const location = useLocation()
  const params = useParams()

  const selectedProduct = location.state?.product ||
    productsData.products.find((item) => item.id === params.id)

  const product = selectedProduct || {
    category: 'LAPTOP',
    title: 'NexSUS ROCK Strix Scar 17 Gaming Laptop 15.7” 1TB SSD 16GB RAM Pro',
    price: '$2,999.99',
    oldPrice: '$5,499.99',
    image: laptopImage,
    imageAlt: 'NexSUS ROCK Strix Scar 17 Gaming Laptop',
    rating: 5,
    reviewCount: 142,
  }

  const variants = ['Off White', 'Space Gray', 'Jet Black', 'Cinnamon Red']
  const specs = [
    ['Brand', product.category === 'LAPTOP' ? 'NexSUS Tech Company' : `${product.category} Brand`],
    ['Size', product.category === 'LAPTOP' ? '15.7 x 11.1 x 1.0 inches (W x D x H)' : 'Standard size'],
    ['Weight', product.category === 'LAPTOP' ? '6.28 pounds' : 'Standard weight'],
    ['Delivery', 'Worldwide'],
  ]
  const thumbnailNames = ['Front view', 'Side view', 'Detail view']

  return (
    <section className="bg-white pb-8">
      <Container maxWidth="max-w-figma" className="px-4 sm:px-6 lg:px-10">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 py-5 text-xs text-gray-500">
          <Link className="transition-colors hover:text-[#303030]" to="/">
            Home
          </Link>
          <span aria-hidden="true" className="flex items-center text-gray-400">
            |
          </span>
          <span>{product.category === 'LAPTOP' ? 'Computers & Tablets' : product.category}</span>
          <FaChevronRight aria-hidden="true" className="h-2.5 w-2.5 text-gray-400" />
          <span>{product.category === 'LAPTOP' ? 'Laptop' : 'Product'}</span>
          <FaChevronRight aria-hidden="true" className="h-2.5 w-2.5 text-gray-400" />
          <span className="text-[#303030]">{product.title}</span>
        </nav>

        <div className="flex gap-14 lg:gap-8 mt-12">
          <div>
            <div className="relative aspect-square max-w-[833px] h-[541px]  overflow-hidden rounded-xl bg-[#cfd1d1]">
              <img
                alt={product.imageAlt || product.title}
                className="block h-full w-full object-cover"
                src={product.image}
              />
              <button
                aria-label="Expand product image"
                className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-md bg-white/70 text-[#303030] transition-colors hover:bg-white"
                onClick={() => setIsExpanded(true)}
                type="button"
              >
                <FaExpand aria-hidden="true" className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="mt-4 flex gap-3">
              {thumbnailNames.map((name, index) => (
                <button
                  aria-label={`View ${name}`}
                  aria-current={activeImage === index ? 'true' : undefined}
                  className={`h-16 w-16 overflow-hidden rounded-md border bg-[#f3f3f3] transition-colors sm:h-20 sm:w-20 ${
                    activeImage === index ? 'border-[#303030]' : 'border-gray-200 hover:border-gray-400'
                  }`}
                  key={index}
                  onClick={() => setActiveImage(index)}
                  type="button"
                >
                  <img
                    alt=""
                    className="block h-full w-full object-cover"
                    src={product.image}
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="pt-1">
            <div className="flex items-center gap-2">
              <div aria-label={`${product.rating || 5} out of 5 stars`} className="flex items-center gap-0.5 text-[#ffd057]">
                {[1, 2, 3, 4, 5].map((star) => (
                  <FaStar aria-hidden="true" className="h-3.5 w-3.5" key={star} />
                ))}
              </div>
              <span className="text-sm text-[#303030]">( {product.reviewCount || 142} )</span>
            </div>

            <h1 className="mt-4 max-w-xl text-4xl font-semibold font-Poppins leading-11.5 text-[#303030] sm:text-[26px]">
              {product.title}
            </h1>

            <div className="mt-12.25 flex items-center gap-4.25">
              <span className="text-[56px] leading-17 font-bold font-Poppins  text-orange1">{product.price}</span>
              {product.oldPrice && (
                <span className="text-xs text-gray-400 line-through">{product.oldPrice}</span>
              )}
            </div>

            <dl className=" mt-12 space-y-2 text-xl">
              {specs.map(([item, index]) => (
                <div className="grid grid-cols-[170px_auto] gap-4" key={index}>
                  <dt className="font-semibold font-Poppins text-black1 leading-7.5">{item}</dt>
                  <dd className="text-gray-500">{item}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-3 flex gap-[108px] ">
              <p className="text-xl font-semibold font-Poppins pt-2 text-black1">Variant</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {variants.map((variant) => (
                  <button
                    aria-pressed={activeVariant === variant}
                    className={`rounded-sm border px-8 py-4 text-base transition-colors ${
                      activeVariant === variant
                        ? 'border-[#FF624C] bg-white text-[#303030]'
                        : 'border-gray-200 bg-white text-gray-500 hover:border-gray-400'
                    }`}
                    key={variant}
                    onClick={() => setActiveVariant(variant)}
                    type="button"
                  >
                    {variant}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-5 border-t border-gray-200 pt-5 lg:grid-cols-[1fr_auto] lg:items-center">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="flex items-center gap-3">
              <FaTruck aria-hidden="true" className="h-5 w-5 shrink-0 text-[#303030]" />
              <div>
                <p className="text-xs font-semibold text-[#303030]">Free Shipping</p>
                <p className="text-[10px] text-gray-500">Worldwide available</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <MdShield aria-hidden="true" className="h-5 w-5 shrink-0 text-[#303030]" />
              <div>
                <p className="text-xs font-semibold text-[#303030]">100% Guaranteed</p>
                <p className="text-[10px] text-gray-500">Receive product first</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <MdOutlineKeyboardReturn aria-hidden="true" className="h-5 w-5 shrink-0 text-[#303030]" />
              <div>
                <p className="text-xs font-semibold text-[#303030]">Return Available</p>
                <p className="text-[10px] text-gray-500">See return policy</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex h-11 items-center rounded-md border border-gray-200">
              <button
                aria-label="Decrease quantity"
                className="flex h-full w-9 items-center justify-center text-sm text-[#303030] transition-colors hover:text-[#FF624C]"
                onClick={() => setQuantity((current) => Math.max(1, current - 1))}
                type="button"
              >
                -
              </button>
              <span aria-live="polite" className="flex h-11 w-10 items-center justify-center text-sm font-semibold text-[#303030]">
                {quantity}
              </span>
              <button
                aria-label="Increase quantity"
                className="flex h-full w-9 items-center justify-center text-sm text-[#303030] transition-colors hover:text-[#FF624C]"
                onClick={() => setQuantity((current) => current + 1)}
                type="button"
              >
                +
              </button>
            </div>

            <Button
              className="h-11 rounded-md bg-[#FF624C] px-8 text-xs font-semibold text-white transition-colors hover:bg-[#e8533f]"
              text="Buy Now"
            />
            <button
              aria-label="Add product to cart"
              className="flex h-11 w-11 items-center justify-center rounded-md border border-gray-200 text-[#FF624C] transition-colors hover:border-[#FF624C]"
              type="button"
            >
              <FaShoppingCart aria-hidden="true" className="h-4 w-4" />
            </button>
          </div>
        </div>
      </Container>

      {isExpanded && (
        <div
          aria-label="Expanded product image"
          aria-modal="true"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-6"
          role="dialog"
          onClick={() => setIsExpanded(false)}
        >
          <div className="relative aspect-square w-full max-w-xl overflow-hidden rounded-xl bg-[#cfd1d1] shadow-2xl" onClick={(event) => event.stopPropagation()}>
            <img
              alt={product.imageAlt || product.title}
              className="block h-full w-full object-cover"
              src={product.image}
            />
            <button
              aria-label="Close expanded product image"
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-md bg-white text-lg text-[#303030]"
              onClick={() => setIsExpanded(false)}
              type="button"
            >
              ×
            </button>
          </div>
        </div>
      )}
    </section>
  )
}

export default Details