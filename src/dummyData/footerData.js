import {
    FaCcApplePay,
    FaCcMastercard,
    FaCcPaypal,
    FaCcVisa,
    FaEnvelope,
    FaMapMarkerAlt,
    FaPhone,
} from 'react-icons/fa'

const footerData = {
    brand: {
        name: 'e-shop',
        route: '/',
    },
    contact: [
        {
            id: 'phone',
            label: '+1 (555) 123-4567',
            href: 'tel:+15551234567',
            Icon: FaPhone,
        },
        {
            id: 'email',
            label: 'information@eshop.com',
            href: 'mailto:information@eshop.com',
            Icon: FaEnvelope,
        },
        {
            id: 'address',
            label: '123 Main Street, Suite 105, Anytown USA',
            Icon: FaMapMarkerAlt,
        },
    ],
    columns: [
        {
            id: 'links',
            title: 'Links',
            links: [
                { label: 'Products List', to: '/shop' },
                { label: 'Order Tracking', to: '/order-tracking' },
                { label: 'Products Guide', to: '/products-guide' },
                { label: 'Shopping Cart', to: '/cart' },
                { label: 'Tech Blog', to: '/blog' },
            ],
        },
        {
            id: 'supports',
            title: 'Supports',
            links: [
                { label: 'About Us', to: '/about' },
                { label: 'Privacy Policy', to: '/privacy-policy' },
                { label: 'Return Policy', to: '/return-policy' },
                { label: 'Help Centre', to: '/help' },
                { label: 'Store Locations', to: '/stores' },
                { label: 'Careers', to: '/careers' },
            ],
        },
        {
            id: 'categories',
            title: 'Categories',
            links: [
                { label: 'Computers & Tablets', to: '/category/computers-tablets' },
                { label: 'Mobile Phones & Accessories', to: '/category/mobile' },
                { label: 'TV & Home Theater', to: '/category/tv-home-theater' },
                { label: 'Audio & Headphones', to: '/category/audio' },
                { label: 'Cameras & Camcorders', to: '/category/cameras' },
                { label: 'Gaming Equipment', to: '/category/gaming' },
                { label: 'Home Appliances', to: '/category/home-appliances' },
            ],
        },
    ],
    payments: {
        title: 'Payments',
        methods: [
            { id: 'visa', label: 'Visa', Icon: FaCcVisa, className: 'text-blue-700' },
            { id: 'mastercard', label: 'Mastercard', Icon: FaCcMastercard, className: 'text-red-600' },
            { id: 'apple-pay', label: 'Apple Pay', Icon: FaCcApplePay, className: 'text-black' },
            { id: 'paypal', label: 'PayPal', Icon: FaCcPaypal, className: 'text-blue-700' },
        ],
    },
    social: {
        title: 'Follow Us',
        links: [
            { label: 'Twitter', href: 'https://x.com/' },
            { label: 'Instagram', href: 'https://www.instagram.com/' },
            { label: 'Facebook', href: 'https://www.facebook.com/' },
        ],
    },
    bottom: {
        copyright: 'Copyright © 2023 E-Shop. All Rights Reserved.',
        legalLinks: [
            { label: 'Privacy Policy', to: '/privacy-policy' },
            { label: 'Terms & Condition', to: '/terms' },
            { label: 'Sitemap', to: '/sitemap' },
        ],
    },
}

export default footerData
