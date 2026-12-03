import { Link } from 'react-router-dom'
import Container from '../../common/Container'

const ContactPromo = () => {
    return (
        <Container>
            <section className="my-12 rounded-2xl bg-[#F5F5F5] px-8 py-14 md:px-16 md:py-20">
                <div className="max-w-[514px]">
                    <h2 className="text-2xl font-bold leading-snug text-[#303030] md:text-3xl">
                        Get Up-to-Date
                        <br />
                        Gadget Technology
                    </h2>
                    <p className="mb-12 mt-6 text-xl text-black1 font-normal font-Montserrat leading-7.5 ">
                        Browse our wide selection of electronics and find the perfect promo for you from newsletter.
                    </p>
                    <Link
                        className="inline-block rounded-md bg-[#FF624C] px-6 py-2.5 text-sm font-medium text-white transition hover:bg-[#e5533f]"
                        to="/shop"
                    >
                        Shop Now
                    </Link>
                </div>
            </section>
        </Container>
    )
}

export default ContactPromo
