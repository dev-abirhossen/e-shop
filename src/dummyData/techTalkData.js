import gadgetsImage from '../assets/image/tech-talk-gadgets.jpg'
import laptopImage from '../assets/image/tech-talk-laptop.jpg'
import smartTvImage from '../assets/image/tech-talk-smart-tv.jpg'

const techTalkData = {
    title: 'Tech Talk',
    subtitle: 'Stay up to date with the latest trends, reviews, and insights from our experts.',
    viewAllText: 'View All',
    viewAllRoute: '/blog',
    articles: [
        {
            id: 'top-tech-gadgets',
            title: 'Our Category Choices for Top 10 Tech Gadgets in 2023',
            category: 'Gadgets',
            categoryRoute: '/blog?category=gadgets',
            date: '10 April 2023',
            image: gadgetsImage,
            imageAlt: 'A modern technology workspace',
            url: '/blog/top-tech-gadgets',
        },
        {
            id: 'choose-right-laptop',
            title: 'How to Choose the Right Laptop for Your Needs: Our Expert Says',
            category: 'Tips',
            categoryRoute: '/blog?category=tips',
            date: '12 April 2023',
            image: laptopImage,
            imageAlt: 'Laptop setup on a desk',
            url: '/blog/choose-right-laptop',
        },
        {
            id: 'smart-tv-upgrade',
            title: 'High Quality vs Price: Why You Should Upgrade to A Smart TV?',
            category: 'Review',
            categoryRoute: '/blog?category=review',
            date: '16 April 2023',
            image: smartTvImage,
            imageAlt: 'Smart television',
            url: '/blog/smart-tv-upgrade',
        },
    ],
    brands: [
        { id: 'samsung', name: 'SAMSUNG', route: '/brand/samsung' },
        { id: 'openai', name: 'OpenAI', route: '/brand/openai' },
        { id: 'amazon', name: 'amazon', route: '/brand/amazon' },
        { id: 'tencent', name: 'Tencent', route: '/brand/tencent' },
        { id: 'spotify', name: 'Spotify', route: '/brand/spotify' },
    ],
    newsletter: {
        title: 'Get Our Updates',
        subtitle: 'Browse our wide selection of electronics and find the perfect promo for you from newsletter.',
        emailPlaceholder: 'Enter your email address ..',
        buttonText: 'Subscribe',
        validation: {
            empty: 'Please enter your email address.',
            invalid: 'Please enter a valid email address.',
            success: 'Thanks for subscribing! You are on the list.',
        },
    },
}

export default techTalkData
