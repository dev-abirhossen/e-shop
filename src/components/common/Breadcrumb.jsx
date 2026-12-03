import { Link } from 'react-router-dom'
import Container from './Container'

const Breadcrumb = ({ pageName }) => {
    return (
        <Container>
            <div className="py-6 text-sm">
                <Link className="text-gray-500 hover:text-[#303030]" to="/">
                    Home
                </Link>
                <span aria-hidden="true" className="mx-3 text-gray-300">
                    |
                </span>
                <span className="font-normal font-Montserrat text-base text-black1 text-[#303030]">{pageName}</span>
            </div>
        </Container>
    )
}

export default Breadcrumb
