const productsFilterData = {
    categories: [
        { label: 'All Categories', value: 'all' },
        { label: 'Audio', value: 'audio' },
        { label: 'Phones', value: 'phones' },
        { label: 'Computers', value: 'computers' },
    ],
    popularity: [
        { label: 'Popularity', value: 'popularity' },
        { label: 'Newest', value: 'newest' },
        { label: 'Price: Low to High', value: 'price-low' },
        { label: 'Price: High to Low', value: 'price-high' },
    ],
    priceRanges: [
        { label: '$1,000 - $2,500', value: '1000-2500' },
        { label: 'Under $1,000', value: 'under-1000' },
        { label: '$2,500 - $5,000', value: '2500-5000' },
        { label: 'Over $5,000', value: 'over-5000' },
    ],
    brands: [
        { label: 'All Brands', value: 'all' },
        { label: 'Samsung', value: 'samsung' },
        { label: 'Apple', value: 'apple' },
        { label: 'Sony', value: 'sony' },
    ],
}

export default productsFilterData
