import { FiHeadphones, FiRefreshCw, FiShield, FiTruck } from 'react-icons/fi'
import heroImage from '../assets/image/hero-electronics.jpg'

const heroData = {
    title: 'Your One-Stop\nElectronic Market',
    subtitle: 'Welcome to e-shop, a place where you can buy everything about electronics. Sale every day!',
    buttonText: 'Shop Now',
    buttonRoute: '/products',
    image: heroImage,
    imageAlt: 'Wireless headphones',
    features: [
        {
            title: 'Responsive',
            description: 'Customer service available 24/7',
            Icon: FiHeadphones,
        },
        {
            title: 'Secure',
            description: 'Certified marketplace since 2017',
            Icon: FiShield,
        },
        {
            title: 'Shipping',
            description: 'Free, fast, and reliable worldwide',
            Icon: FiTruck,
        },
        {
            title: 'Transparent',
            description: 'Hassle-free return policy',
            Icon: FiRefreshCw,
        },
    ],
}

export default heroData
