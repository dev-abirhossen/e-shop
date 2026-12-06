import { useState } from 'react'
import { Link } from 'react-router-dom'
import Container from '../../common/Container'
import CartItems from './CartItems'
import CartSummary from './CartSummary'
import cartData from '../../../dummyData/cartData'

const CartContent = () => {
    const [items, setItems] = useState(cartData)
    const [couponCode, setCouponCode] = useState('')
    const [couponMessage, setCouponMessage] = useState('')
    const [couponApplied, setCouponApplied] = useState(false)
    const [updateMessage, setUpdateMessage] = useState('')

    let subtotal = 0
    let itemCount = 0

    items.forEach((item) => {
        subtotal += item.price * item.quantity
        itemCount += item.quantity
    })

    const discount = couponApplied ? Math.round(subtotal * 0.1) : 0

    const handleIncrement = (itemId) => {
        const updatedItems = items.map((item) => {
            if (item.id === itemId) {
                return { ...item, quantity: item.quantity + 1 }
            }

            return item
        })

        setItems(updatedItems)
        setUpdateMessage('')
    }

    const handleDecrement = (itemId) => {
        const updatedItems = items.map((item) => {
            if (item.id === itemId && item.quantity > 1) {
                return { ...item, quantity: item.quantity - 1 }
            }

            return item
        })

        setItems(updatedItems)
        setUpdateMessage('')
    }

    const handleRemove = (itemId) => {
        const updatedItems = items.filter((item) => item.id !== itemId)

        setItems(updatedItems)
        setUpdateMessage('')
    }

    const handleApplyCoupon = (event) => {
        event.preventDefault()

        if (couponCode.trim().toUpperCase() === 'SAVE10') {
            setCouponApplied(true)
            setCouponMessage('Coupon applied — 10% off your order.')
        } else {
            setCouponApplied(false)
            setCouponMessage('That coupon code is not valid. Try SAVE10.')
        }
    }

    const handleCouponChange = (event) => {
        setCouponCode(event.target.value)
        setCouponMessage('')
        setCouponApplied(false)
    }

    const handleShare = async (item) => {
        const productUrl = `${window.location.origin}${item.to}`

        if (navigator.share) {
            try {
                await navigator.share({ title: item.title, url: productUrl })
            } catch (error) {
                if (error.name !== 'AbortError') {
                    setUpdateMessage('Unable to share this product right now.')
                }
            }

            return
        }

        if (!navigator.clipboard) {
            setUpdateMessage('Sharing is not available in this browser.')
            return
        }

        try {
            await navigator.clipboard.writeText(productUrl)
            setUpdateMessage('Product link copied to clipboard.')
        } catch {
            setUpdateMessage('Unable to copy the product link in this browser.')
        }
    }

    const handleUpdateCart = () => {
        setUpdateMessage('Your cart has been updated.')
    }

    return (
        <main className="bg-white">
            <Container className="px-4 pb-12 sm:px-6 lg:px-8">
                <nav aria-label="Breadcrumb" className="py-5 text-sm">
                    <Link className="text-gray-500 transition hover:text-[#303030]" to="/">
                        Home
                    </Link>
                    <span aria-hidden="true" className="mx-3 text-gray-300">
                        /
                    </span>
                    <span aria-current="page" className="text-[#303030]">
                        Cart
                    </span>
                </nav>

                <h1 className="mb-6 text-2xl font-semibold tracking-tight text-[#303030] sm:text-3xl">
                    Your Cart
                </h1>

                <CartItems
                    items={items}
                    onDecrement={handleDecrement}
                    onIncrement={handleIncrement}
                    onRemove={handleRemove}
                    onShare={handleShare}
                />

                <CartSummary
                    couponCode={couponCode}
                    couponMessage={couponMessage}
                    discount={discount}
                    itemCount={itemCount}
                    onApplyCoupon={handleApplyCoupon}
                    onCouponChange={handleCouponChange}
                    onUpdateCart={handleUpdateCart}
                    subtotal={subtotal}
                    updateMessage={updateMessage}
                />
            </Container>
        </main>
    )
}

export default CartContent
