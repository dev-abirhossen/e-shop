import cameraImage from '../assets/image/featured-camera.jpg'
import laptopImage from '../assets/image/featured-laptop.jpg'
import phoneImage from '../assets/image/featured-phone.jpg'
import audioImage from '../assets/image/hero-electronics.jpg'
import televisionImage from '../assets/image/featured-tv.jpg'

const featuredData = {
    title: 'Featured Products',
    viewAllText: 'View All',
    shopRoute: '/shop',
    products: [
        {
            id: 'jphone-13',
            category: 'Phone',
            title: 'JPhone 13 High Quality Value Buy Best Camera',
            price: '$999.00',
            image: phoneImage,
            imageAlt: 'Smartphone',
            to: '/products/jphone-13',
            rating: 5,
            reviewCount: 50,
        },
        {
            id: 'wh-1000xm4',
            category: 'Audio',
            title: 'WH-1000XM4 Wireless Headphones High Quality',
            price: '$59.00',
            oldPrice: '$120.00',
            discount: 50,
            image: audioImage,
            imageAlt: 'Wireless headphones',
            to: '/products/wireless-headphones',
            rating: 5,
            reviewCount: 120,
        },
        {
            id: 's21-laptop',
            category: 'Laptop',
            title: 'S21 Laptop Ultra HD LED Screen Feature 2023',
            price: '$1,199.00',
            image: laptopImage,
            imageAlt: 'Laptop computer',
            to: '/products/s21-laptop',
            rating: 5,
            reviewCount: 100,
        },
        {
            id: 'mini-polaroid-camera',
            category: 'Camera',
            title: 'Mini Polaroid Camera for Girls with Flash Light',
            price: '$79.00',
            image: cameraImage,
            imageAlt: 'Digital camera',
            to: '/products/mini-polaroid-camera',
            rating: 5,
            reviewCount: 70,
        },
        {
            id: 'ag-oled65',
            category: 'Television',
            title: 'AG OLED65CXPUA 4K Smart OLED TV New',
            price: '$2,799.00',
            image: televisionImage,
            imageAlt: 'OLED television',
            to: '/products/ag-oled65',
            rating: 5,
            reviewCount: 20,
        },
    ],
    banners: [
        {
            id: 'free-shipping',
            title: 'Free Shipping Everywhere!',
            description: 'Special for orders over $500.00 worldwide. Available throughout May & June 2023.',
            buttonText: 'Shop Now',
            className: 'lg:col-span-3',
        },
        {
            id: 'black-friday',
            title: 'Black Friday Clearance',
            description: 'Up to 80% promo for all products!',
            buttonText: 'Shop Now',
            className: 'lg:col-span-2',
        },
    ],
}

export default featuredData
