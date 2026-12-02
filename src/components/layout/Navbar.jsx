import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import flagIcon from '../../assets/image/flagIcon.png'
import { FaFacebookF, FaInstagram, FaTwitter } from 'react-icons/fa'

const categories = [
    { label: 'Electronics & Gadgets', to: '/category/electronics' },
    { label: 'Fashion & Apparel', to: '/category/fashion' },
    { label: 'Home & Living', to: '/category/home-living' },
    { label: 'Sports & Outdoors', to: '/category/sports' },
    { label: 'Health & Beauty', to: '/category/beauty' },
]

const products = [
    { label: 'Wireless Headphones', to: '/products/wireless-headphones' },
    { label: 'Smart Watch Pro', to: '/products/smart-watch-pro' },
    { label: 'Gaming Laptop', to: '/products/gaming-laptop' },
    { label: 'Bluetooth Speaker', to: '/products/bluetooth-speaker' },
    { label: '4K Digital Camera', to: '/products/4k-digital-camera' },
]

const currencies = ['USD', 'EUR', 'BDT']
const languages = ['English', 'বাংলা']

function Icon({ children, className = 'h-4 w-4', viewBox = '0 0 24 24' }) {
    return (
        <svg
            aria-hidden="true"
            className={className}
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.7"
            viewBox={viewBox}
        >
            {children}
        </svg>
    )
}

function ChevronDown() {
    return <Icon className="h-3.5 w-3.5"><path d="m6 9 6 6 6-6" /></Icon>
}

function MenuLinkList({ items, onSelect }) {
    return (
        <div className="absolute left-0 top-full z-50 w-60 overflow-hidden rounded-b-md bg-white py-2 text-sm font-medium text-gray-800 shadow-lg">
            {items.map((item) => (
                <Link
                    key={item.to}
                    className="block px-4 py-2.5 transition hover:bg-orange-10 hover:text-orange"
                    onClick={onSelect}
                    to={item.to}
                >
                    {item.label}
                </Link>
            ))}
        </div>
    )
}

const Navbar = () => {
    const [openMenu, setOpenMenu] = useState('')
    const [categoryOpen, setCategoryOpen] = useState(false)
    const [productOpen, setProductOpen] = useState(false)
    const [isMobileOpen, setIsMobileOpen] = useState(false)
    const [currency, setCurrency] = useState('USD')
    const [language, setLanguage] = useState('English')
    const [search, setSearch] = useState('')
    const headerRef = useRef(null)
    const navigate = useNavigate()

    useEffect(() => {
        const handlePointerDown = (event) => {
            if (headerRef.current && !headerRef.current.contains(event.target)) {
                setOpenMenu('')
                setCategoryOpen(false)
                setProductOpen(false)
                setIsMobileOpen(false)
            }
        }

        const handleKeyDown = (event) => {
            if (event.key === 'Escape') {
                setOpenMenu('')
                setCategoryOpen(false)
                setProductOpen(false)
                setIsMobileOpen(false)
            }
        }

        document.addEventListener('mousedown', handlePointerDown)
        document.addEventListener('keydown', handleKeyDown)
        return () => {
            document.removeEventListener('mousedown', handlePointerDown)
            document.removeEventListener('keydown', handleKeyDown)
        }
    }, [])

    const toggleMenu = (name) => {
        setCategoryOpen(false)
        setProductOpen(false)
        setOpenMenu((current) => current === name ? '' : name)
    }

    const submitSearch = (event) => {
        event.preventDefault()
        const query = search.trim()
        if (query) {
            setOpenMenu('')
            navigate(`/search?q=${encodeURIComponent(query)}`)
        }
    }

    const goToPromotion = (path, sectionId) => {
        closeMenu()
        const section = window.location.pathname === '/' && document.getElementById(sectionId)
        if (section) {
            section.scrollIntoView({ behavior: 'smooth', block: 'start' })
            return
        }
        navigate(path)
    }

    const closeMenu = () => {
        setOpenMenu('')
        setCategoryOpen(false)
        setProductOpen(false)
        setIsMobileOpen(false)
    }

    const navItems = (
        <>
            <div className="relative">
                <button
                    aria-expanded={categoryOpen}
                    className="flex items-center gap-2 whitespace-nowrap py-3 transition hover:text-white/80"
                    onClick={() => {
                        setCategoryOpen((current) => !current)
                        setProductOpen(false)
                        setOpenMenu('')
                    }}
                    type="button"
                >
                    <Icon><path d="M4 6h16M4 12h16M4 18h16" /></Icon>
                    All Categories
                </button>
                {categoryOpen && <MenuLinkList items={categories} onSelect={closeMenu} />}
            </div>
            <div className="relative">
                <button
                    aria-expanded={productOpen}
                    className="flex items-center gap-1.5 whitespace-nowrap py-3 transition hover:text-white/80"
                    onClick={() => {
                        setProductOpen((current) => !current)
                        setCategoryOpen(false)
                        setOpenMenu('')
                    }}
                    type="button"
                >
                    Products <ChevronDown />
                </button>
                {productOpen && <MenuLinkList items={products} onSelect={closeMenu} />}
            </div>
            <Link className="whitespace-nowrap py-3 transition hover:text-white/80" onClick={closeMenu} to="/blog">Blog</Link>
            <Link className="whitespace-nowrap py-3 transition hover:text-white/80" onClick={closeMenu} to="/contact">Contact</Link>
        </>
    )

    const promotionLinks = (
        <>
            <button
                className="flex items-center gap-1.5 whitespace-nowrap py-3 transition hover:text-white/80"
                onClick={() => goToPromotion('/limited-sale', 'limited-sale')}
                type="button"
            >
                LIMITED SALE
                <Icon className="h-4 w-4"><path d="M12 3 9.5 9h4L11 15l6-8h-4l2-4zM5 21h14" /></Icon>
            </button>
            <button
                className="whitespace-nowrap py-3 transition hover:text-white/80"
                onClick={() => goToPromotion('/best-seller', 'best-seller')}
                type="button"
            >
                Best Seller
            </button>
            <button
                className="whitespace-nowrap py-3 transition hover:text-white/80"
                onClick={() => goToPromotion('/new-arrival', 'new-arrival')}
                type="button"
            >
                New Arrival
            </button>
        </>
    )

    return (
        <header className="relative z-40 w-full bg-white text-black" ref={headerRef}>
            <div className="hidden border-b border-gray-100 text-xs text-gray-500 sm:block">
                <div className="mx-auto flex max-w-figma items-center justify-between px-4 py-2.5 sm:px-6 lg:px-10">
                    <div className="flex items-center gap-3">
                        <span className="flex items-center gap-1.5 whitespace-nowrap">
                            <Icon className="h-3.5 w-3.5"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></Icon>
                            123 Main Street, Anytown USA
                        </span>
                        <span aria-hidden="true" className="h-4 border-l border-gray-200" />
                        <a className="flex items-center gap-1.5 whitespace-nowrap transition hover:text-orange" href="tel:+15551234567">
                            <Icon className="h-3.5 w-3.5"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7l.5 3.2a2 2 0 0 1-.6 1.7L7.7 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 1.7-.6l3.2.5a2 2 0 0 1 2.1 2.4Z" /></Icon>
                            +1 (555) 123-4567
                        </a>
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="relative">
                            <button
                                aria-expanded={openMenu === 'currency'}
                                className="flex items-center gap-1 transition hover:text-orange"
                                onClick={() => toggleMenu('currency')}
                                type="button"
                            >
                                {currency}<ChevronDown />
                            </button>
                            {openMenu === 'currency' && (
                                <div className="absolute right-0 top-full z-30 mt-2 min-w-24 rounded-lg border border-gray-100 bg-white py-1 text-sm shadow-lg">
                                    {currencies.map((value) => (
                                        <button
                                            className="block w-full px-4 py-2 text-left hover:bg-orange-10 hover:text-orange"
                                            key={value}
                                            onClick={() => { setCurrency(value); closeMenu() }}
                                            type="button"
                                        >
                                            {value}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                        <span aria-hidden="true" className="h-4 border-l border-gray-200" />
                        <div className="relative">
                            <button
                                aria-expanded={openMenu === 'language'}
                                className="flex items-center gap-2 transition hover:text-orange"
                                onClick={() => toggleMenu('language')}
                                type="button"
                            >
                                <span aria-hidden="true">
                                <img className="h-3.5 w-3.5 rounded-sm" src={flagIcon} alt="" />    
                                </span>{language}<ChevronDown />
                            </button>
                            {openMenu === 'language' && (
                                <div className="absolute right-0 top-full z-30 mt-2 min-w-28 rounded-lg border border-gray-100 bg-white py-1 text-sm shadow-lg">
                                    {languages.map((value) => (
                                        <button
                                            className="block w-full px-4 py-2 text-left hover:bg-orange-10 hover:text-orange"
                                            key={value}
                                            onClick={() => { setLanguage(value); closeMenu() }}
                                            type="button"
                                        >
                                            {value}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                        <span aria-hidden="true" className="h-4 border-l border-gray-200" />
                        <div className="flex items-center gap-3 text-black">
                            <NavLink to={"/facebook"}>
                                <FaFacebookF className="h-3.5 w-3.5" />
                            </NavLink>
                            <NavLink to={"/twiter"} aria-label="X" className="transition hover:text-orange" href="https://x.com/">
                                <FaTwitter className="h-3.5 w-3.5" />
                            </NavLink>
                            <NavLink to={"/instagram"} aria-label="Instagram" className="transition hover:text-orange" href="https://www.instagram.com/">
                                <FaInstagram className="h-3.5 w-3.5" />
                            </NavLink>
                        </div>
                    </div>
                </div>
            </div>

            <div className="mx-auto flex max-w-figma flex-wrap items-center justify-between gap-x-6 gap-y-4 px-4 py-5 sm:px-6 sm:py-6 lg:flex-nowrap lg:px-10">
                <Link aria-label="e-shop home" className="shrink-0 text-2xl font-bold tracking-tight text-black" onClick={closeMenu} to="/">
                    e-shop<span className="text-orange">.</span>
                </Link>

                <div className="order-2 flex w-full items-center justify-between gap-4 sm:order-none sm:w-auto sm:justify-end sm:gap-6 lg:gap-8">
                    <form className="order-2 flex h-11 min-w-0 flex-1 items-center rounded-full border border-gray-200 sm:order-none sm:w-56 sm:flex-none lg:w-72" onSubmit={submitSearch}>
                        <input
                            aria-label="Search products"
                            className="min-w-0 flex-1 bg-transparent px-4 text-sm text-black outline-none placeholder:text-gray-400"
                            onChange={(event) => setSearch(event.target.value)}
                            placeholder="Search Products..."
                            type="search"
                            value={search}
                        />
                        <button aria-label="Submit search" className="mr-1.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-gray-600 transition hover:bg-orange-10 hover:text-orange" type="submit">
                            <Icon><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4 4" /></Icon>
                        </button>
                    </form>

                    <Link className="flex shrink-0 items-center gap-2.5 transition hover:text-orange" onClick={closeMenu} to="/cart">
                        <span className="relative">
                            <Icon className="h-6 w-6"><path d="M3 3h2l2.2 11.2a2 2 0 0 0 2 1.6h8.9a2 2 0 0 0 2-1.6L22 7H6" /><circle cx="10" cy="20" r="1" /><circle cx="18" cy="20" r="1" /></Icon>
                            <span aria-label="Items in cart" className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full border-2 border-white bg-orange" />
                        </span>
                        <span className="hidden leading-5 sm:block">
                            <span className="block text-xs text-gray-500">Cart</span>
                            <span className="block text-sm font-semibold text-black">$ 150,00</span>
                        </span>
                    </Link>

                    <span aria-hidden="true" className="hidden h-10 border-l border-gray-200 sm:block" />

                    <Link className="flex shrink-0 items-center gap-2.5 transition hover:text-orange" onClick={closeMenu} to="/account">
                        <Icon className="h-6 w-6"><path d="M20 21a8 8 0 0 0-16 0" /><circle cx="12" cy="8" r="4" /></Icon>
                        <span className="hidden leading-5 sm:block">
                            <span className="block text-xs text-gray-500">User</span>
                            <span className="block text-sm font-semibold text-black">Account</span>
                        </span>
                    </Link>
                </div>
            </div>

            <nav aria-label="Main navigation" className="bg-[#FF624C] text-sm font-semibold text-white">
                <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-6 px-4">
                    <div className="hidden items-center gap-8 md:flex lg:gap-10">{navItems}</div>
                    <button
                        aria-expanded={isMobileOpen}
                        aria-label={isMobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                        className="flex items-center gap-2 py-3 md:hidden"
                        onClick={() => setIsMobileOpen((current) => !current)}
                        type="button"
                    >
                        <Icon><path d="M4 6h16M4 12h16M4 18h16" /></Icon>
                        Menu
                    </button>
                    <div className="hidden items-center gap-7 md:flex lg:gap-9">{promotionLinks}</div>
                </div>
                {isMobileOpen && (
                    <div className="border-t border-white/20 px-4 pb-3 sm:px-6 md:hidden">
                        <div className="flex flex-col items-start gap-1">{navItems}</div>
                        <div className="mt-2 flex flex-wrap items-center gap-x-6 gap-y-1 border-t border-white/20 pt-2">{promotionLinks}</div>
                    </div>
                )}
            </nav>
        </header>
    )
}

export default Navbar
