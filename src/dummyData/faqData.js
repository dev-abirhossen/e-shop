const faqData = {
    defaultOpenId: 'track-order',
    items: [
        {
            id: 'payment-methods',
            question: 'What payment methods do you accept?',
            answer: 'We accept major credit and debit cards, digital wallets, and other secure payment methods available at checkout.',
        },
        {
            id: 'shipping-time',
            question: 'How long does the product shipping take?',
            answer: 'Most orders are processed within one business day. Delivery time depends on your location and the shipping option selected at checkout.',
        },
        {
            id: 'international-shipping',
            question: 'Do you offer international shipping?',
            answer: 'Yes, we ship to many destinations worldwide. Available shipping options and delivery estimates are shown at checkout.',
        },
        {
            id: 'track-order',
            question: 'Can I track my order?',
            answer: "Absolutely! Once your order has been shipped, we'll send you a tracking number and a link to our carrier's website where you can track your package in real-time. You can also check the status of your order by logging into your account and viewing your order history.",
        },
    ],
    content: {
        heading: 'Frequently\nAsked Questions',
        subtitle: 'Questions that get asked the most by our clients. Any burning questions?',
        askButtonText: 'Ask A Question',
        askFormTitle: 'Ask A Question',
        nameLabel: 'Name',
        emailLabel: 'Email',
        questionLabel: 'Your question',
        submitButtonText: 'Submit Question',
        successMessage: 'Thanks for your question! We’ll be in touch soon.',
    },
    dotPattern: [
        'light', 'light', 'light', 'light', 'light',
        'light', 'dark', 'dark', 'light', 'light',
        'light', 'light', 'coral', 'light', 'light',
        'light', 'light', 'light', 'light', 'light',
    ],
}

export default faqData
