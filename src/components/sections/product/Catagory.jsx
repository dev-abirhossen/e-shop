import { useState } from 'react'
import { FaChevronDown, FaList, FaThLarge } from 'react-icons/fa'
import Container from '../../common/Container'
import productsFilterData from '../../../dummyData/productsFilterData'

const Catagory = ({ viewMode, onViewModeChange }) => {
    const [openDropdown, setOpenDropdown] = useState(null)
    const [selectedFilters, setSelectedFilters] = useState({
        categories: 'All Categories',
        popularity: 'Popularity',
        priceRanges: 'Price Range',
        brands: 'All Brands',
    })

    const dropdowns = [
        { key: 'categories', label: 'All Categories', options: productsFilterData.categories, width: 'w-[148px]' },
        { key: 'popularity', label: 'Popularity', options: productsFilterData.popularity, width: 'w-[160px]' },
        { key: 'priceRanges', label: 'Price Range', options: productsFilterData.priceRanges, width: 'w-[152px]' },
        { key: 'brands', label: 'All Brands', options: productsFilterData.brands, width: 'w-[132px]' },
    ]

    return (
        <section className="bg-white py-8">
            <Container className="px-4">
                <h1 className="mb-4 text-2xl font-bold text-[#303030]">Products</h1>

                <div className="flex flex-wrap justify-between items-center gap-2">
                   <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
                     <div className="flex flex-wrap items-center gap-3">
                        {dropdowns.map((dropdown) => (
                            <div className={`relative ${dropdown.width}`} key={dropdown.key}>
                                <button
                                    aria-expanded={openDropdown === dropdown.key}
                                    aria-haspopup="listbox"
                                    aria-label={selectedFilters[dropdown.key]}
                                    className={`flex w-full items-center justify-between gap-2 whitespace-nowrap rounded-md border bg-white px-4 py-4 text-base font-normal text-black1 outline-none ${
                                        dropdown.key === 'priceRanges' ? 'border-[#FF624C]' : 'border-gray-200'
                                    }`}
                                    onClick={() => setOpenDropdown(openDropdown === dropdown.key ? null : dropdown.key)}
                                    type="button"
                                >
                                    <span>{selectedFilters[dropdown.key]}</span>
                                    <FaChevronDown aria-hidden="true" className="h-3 w-3 shrink-0" />
                                </button>
                                {openDropdown === dropdown.key && (
                                    <div
                                        aria-label={dropdown.label}
                                        className="absolute left-0 top-full z-20 mt-1 min-w-full rounded-md border border-gray-200 bg-white py-1 shadow-lg"
                                        role="listbox"
                                    >
                                        {dropdown.options.map((option) => (
                                            <button
                                                aria-selected={selectedFilters[dropdown.key] === option.label}
                                                className="block w-full whitespace-nowrap px-4 py-2 text-left text-sm text-black1 hover:bg-gray-100"
                                                key={option.value}
                                                onClick={() => {
                                                    setSelectedFilters((filters) => ({
                                                        ...filters,
                                                        [dropdown.key]: option.label,
                                                    }))
                                                    setOpenDropdown(null)
                                                }}
                                                role="option"
                                                type="button"
                                            >
                                                {option.label}
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                        <p className="text-base text-black1 font-normal font-Montserrat">Showing 1 - 20 of 200 results.</p>
                   </div>


                    <div className="ml-auto flex gap-1.5">
                        <button
                            aria-label="Grid view"
                            aria-pressed={viewMode === 'grid'}
                            className={`flex h-8 w-8 items-center justify-center rounded-md border transition-colors ${viewMode === 'grid'
                                    ? 'border-[#FF624C] bg-[#FF624C] text-white'
                                    : 'border-gray-200 bg-white text-gray-400 hover:border-[#FF624C] hover:text-[#FF624C]'
                                }`}
                            onClick={() => onViewModeChange('grid')}
                            type="button"
                        >
                            <FaThLarge aria-hidden="true" className="h-3.5 w-3.5" />
                        </button>
                        <button
                            aria-label="List view"
                            aria-pressed={viewMode === 'list'}
                            className={`flex h-8 w-8 items-center justify-center rounded-md border transition-colors ${viewMode === 'list'
                                    ? 'border-[#FF624C] bg-[#FF624C] text-white'
                                    : 'border-gray-200 bg-white text-gray-400 hover:border-[#FF624C] hover:text-[#FF624C]'
                                }`}
                            onClick={() => onViewModeChange('list')}
                            type="button"
                        >
                            <FaList aria-hidden="true" className="h-3.5 w-3.5" />
                        </button>
                    </div>
                </div>
            </Container>
        </section>
    )
}

export default Catagory
