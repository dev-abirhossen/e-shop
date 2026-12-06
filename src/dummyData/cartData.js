import laptopImage from '../assets/image/featured-laptop.jpg'
import watchImage from '../assets/image/new-smartwatch.jpg'
import televisionImage from '../assets/image/featured-tv.jpg'
import gameStickImage from '../assets/image/tech-talk-gadgets.jpg'
import tabletImage from '../assets/image/new-tablet.jpg'

const cartData = [
    {
        id: 'smart-laptop-2019',
        category: 'LAPTOP',
        title: '2019 Smart Laptop 256 GB 13 inch Pro Chip',
        variant: 'Color: Space Gray',
        price: 209999,
        quantity: 1,
        image: laptopImage,
        imageAlt: 'Silver laptop computer',
        to: '/products/smart-laptop-2019',
    },
    {
        id: 'hero-watch-su-series-8',
        category: 'WATCH',
        title: 'Hero Watch SU Series 8 Lilac Rubber Band',
        variant: 'Color: Lilac',
        price: 89900,
        quantity: 1,
        image: watchImage,
        imageAlt: 'Smart watch',
        to: '/products/hero-watch-su-series-8',
    },
    {
        id: 'ag-oled65cxpua',
        category: 'TELEVISION',
        title: 'AG OLED65CXPUA 4K Smart TV 43 inch',
        variant: 'Color: Black',
        price: 279900,
        quantity: 2,
        image: televisionImage,
        imageAlt: '4K television',
        to: '/products/ag-oled65cxpua',
    },
    {
        id: 'console-game-stick',
        category: 'GAMING',
        title: 'Console Game Stick HD Wireless Bluetooth',
        variant: 'Color: Black',
        price: 10900,
        quantity: 2,
        image: gameStickImage,
        imageAlt: 'Game console and accessories',
        to: '/products/console-game-stick',
    },
    {
        id: 'tablet-pro-128gb',
        category: 'TABLET',
        title: 'Tablet Pro 128 GB HD RAM 8 GB 10 inch',
        variant: 'Color: Silver',
        price: 12900,
        quantity: 1,
        image: tabletImage,
        imageAlt: 'Tablet computer',
        to: '/products/tablet-pro-128gb',
    },
]

export default cartData
