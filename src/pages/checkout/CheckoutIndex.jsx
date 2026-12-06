import Container from '../../components/common/Container'
import CheckoutHeader from '../../components/sections/checkout/CheckoutHeader'
import CheckoutMain from '../../components/sections/checkout/CheckoutMain'
import CheckoutBanner from '../../components/sections/checkout/CheckoutBanner'

const CheckoutIndex = () => {
    return (
        <Container className="px-4">
            <CheckoutHeader />
            <CheckoutMain />
            <CheckoutBanner />
        </Container>
    )
}

export default CheckoutIndex
