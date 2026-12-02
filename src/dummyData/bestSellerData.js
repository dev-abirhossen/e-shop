import laptopImage from '../assets/image/featured-laptop.jpg'
import phoneImage from '../assets/image/featured-phone.jpg'
import speakerImage from '../assets/image/new-speaker.jpg'
import tabletImage from '../assets/image/new-tablet.jpg'
import watchImage from '../assets/image/new-smartwatch.jpg'
import washingMachineImage from '../assets/image/best-seller-washing-machine.jpg'

const bestSellerData = {
    title: 'Best Seller',
    viewAllText: 'View All',
    shopRoute: '/shop',
    products: [
        {
            id: 'wireless-bluetooth-speaker',
            category: 'Audio',
            title: 'Wireless Bluetooth Speaker Portable Sound System',
            price: '$1,199.00',
            image: speakerImage,
            imageAlt: 'Wireless Bluetooth speaker',
            to: '/products/wireless-bluetooth-speaker',
            rating: 5,
            reviewCount: 100,
        },
        {
            id: 'tablet-pro-128',
            category: 'Tablet',
            title: 'Tablet Pro 128 GB HD RAM 8 GB 10.80 4K',
            price: '$129.00',
            oldPrice: '$167.00',
            discountPercent: 30,
            image: tabletImage,
            imageAlt: 'Tablet computer',
            to: '/products/tablet-pro-128',
            rating: 5,
            reviewCount: 120,
        },
        {
            id: 'mobile-watch-a-series',
            category: 'Watch',
            title: 'Mobile Watch A Series GPS 7/14 45 mm Red',
            price: '$999.00',
            image: watchImage,
            imageAlt: 'Smartwatch',
            to: '/products/mobile-watch-a-series',
            rating: 5,
            reviewCount: 50,
        },
        {
            id: 'lt-phone-ram-16',
            category: 'Phone',
            title: 'LT Phone RAM 16/256 GB Rose Gold Guaranteed',
            price: '$999.00',
            image: phoneImage,
            imageAlt: 'Smartphone',
            to: '/products/lt-phone-ram-16',
            rating: 5,
            reviewCount: 50,
        },
        {
            id: 'gaming-laptop-zdy',
            category: 'Laptop',
            title: 'Gaming Laptop ZDY 15.6 Inch 512 GB VGA',
            price: '$1,659.00',
            image: laptopImage,
            imageAlt: 'Gaming laptop',
            to: '/products/gaming-laptop-zdy',
            rating: 5,
            reviewCount: 120,
        },
        {
            id: 'front-loading-washing-machine',
            category: 'Home',
            title: 'Wash Machine 1 KG Front Loading Steam',
            price: '$5,699.00',
            oldPrice: '$6,268.00',
            discountPercent: 10,
            image: washingMachineImage,
            imageAlt: 'Front-loading washing machine',
            to: '/products/front-loading-washing-machine',
            rating: 5,
            reviewCount: 120,
        },
    ],
    promo: {
        title: 'Buy One,\nGet One Free!',
        subtitle: '50% off promo for all headphones & earphones.',
        buttonText: 'Shop Now',
    },
}

export default bestSellerData
