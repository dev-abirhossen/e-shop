import { useState } from 'react'
import {
    FaBoxOpen,
    FaEye,
    FaEyeSlash,
    FaMapMarkerAlt,
    FaShoppingCart,
    FaSignOutAlt,
    FaUser,
    FaWallet,
} from 'react-icons/fa'
import Container from '../../common/Container'

const AccountSection = () => {
    const [activeTab, setActiveTab] = useState('Account Details')
    const [passwordVisible, setPasswordVisible] = useState(false)
    const [isEditing, setIsEditing] = useState(false)
    const [successMessage, setSuccessMessage] = useState('')
    const [profile, setProfile] = useState({
        firstName: 'Amelia Robert',
        lastName: 'Watson',
        email: 'amelia.watson@eshop.com',
        password: 'AmeliaRobert123!',
    })

    const menuItems = [
        { label: 'Orders', Icon: FaBoxOpen },
        { label: 'Wallet', Icon: FaWallet },
        { label: 'Cart', Icon: FaShoppingCart },
        { label: 'Address', Icon: FaMapMarkerAlt },
        { label: 'Account Details', Icon: FaUser },
        { label: 'Log Out', Icon: FaSignOutAlt },
    ]

    const handleProfileChange = (event) => {
        const { name, value } = event.target
        setProfile({ ...profile, [name]: value })
        setSuccessMessage('')
    }

    const handleEditProfile = () => {
        if (isEditing) {
            setIsEditing(false)
            setSuccessMessage('Your profile has been updated.')
        } else {
            setIsEditing(true)
            setSuccessMessage('')
        }
    }

    return (
        <section className="py-10 md:py-14">
            <Container className="px-4">
                <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
                    <aside className="rounded-xl border border-[#E6E6E6] bg-white p-6 lg:col-span-3">
                        <div className="mx-auto h-32 w-32 rounded-full bg-[#D9D9D9]" />
                        <h1 className="mt-5 text-center text-lg font-bold text-[#303030]">
                            Amelia Robert
                        </h1>
                        <p className="mt-1 text-center text-sm text-[#999999]">
                            amelia.watson@eshop.com
                        </p>

                        <div className="my-6 border-t border-[#E6E6E6]" />

                        <nav aria-label="Account menu" className="space-y-1">
                            {menuItems.map((item) => {
                                const MenuIcon = item.Icon
                                const isActive = activeTab === item.label

                                return (
                                    <button
                                        aria-current={isActive ? 'page' : undefined}
                                        className={`flex w-full items-center gap-3 rounded-md px-2 py-2 text-left text-sm transition-colors ${
                                            isActive
                                                ? 'font-semibold text-[#FF624C]'
                                                : 'text-[#555555] hover:text-[#FF624C]'
                                        }`}
                                        key={item.label}
                                        onClick={() => setActiveTab(item.label)}
                                        type="button"
                                    >
                                        <MenuIcon aria-hidden="true" className="h-4 w-4" />
                                        {item.label}
                                    </button>
                                )
                            })}
                        </nav>
                    </aside>

                    <div className="lg:col-span-9">
                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                            <button
                                className="rounded-xl bg-[#F4F4F4] p-6 text-left transition hover:bg-[#eeeeee] md:p-8"
                                onClick={() => setActiveTab('Orders')}
                                type="button"
                            >
                                <h2 className="text-xl font-bold leading-tight text-[#303030]">
                                    Order Tracking
                                </h2>
                                <p className="mt-3 text-sm text-[#888888]">See your order history.</p>
                            </button>

                            <button
                                className="rounded-xl bg-[#F4F4F4] p-6 text-left transition hover:bg-[#eeeeee] md:p-8"
                                onClick={() => setActiveTab('Address')}
                                type="button"
                            >
                                <h2 className="text-xl font-bold leading-tight text-[#303030]">
                                    Billing Address
                                </h2>
                                <p className="mt-3 text-sm text-[#888888]">Set your billing address.</p>
                            </button>
                        </div>

                        <section className="mt-7">
                            <h2 className="text-2xl font-bold text-[#303030]">Account Details</h2>
                            <div className="mt-2 h-0.5 w-28 bg-[#FF624C]" />

                            <form
                                className="mt-6 grid grid-cols-1 gap-x-5 gap-y-4 sm:grid-cols-2"
                                onSubmit={(event) => event.preventDefault()}
                            >
                                <div>
                                    <label
                                        className="mb-2 block text-sm font-semibold text-[#303030]"
                                        htmlFor="account-first-name"
                                    >
                                        First Name
                                    </label>
                                    <input
                                        className="w-full rounded-md border border-[#E0E0E0] bg-white px-4 py-3 text-sm text-[#303030] focus:border-[#FF624C] focus:outline-none"
                                        id="account-first-name"
                                        name="firstName"
                                        onChange={handleProfileChange}
                                        readOnly={!isEditing}
                                        value={profile.firstName}
                                    />
                                </div>

                                <div>
                                    <label
                                        className="mb-2 block text-sm font-semibold text-[#303030]"
                                        htmlFor="account-last-name"
                                    >
                                        Last Name
                                    </label>
                                    <input
                                        className="w-full rounded-md border border-[#E0E0E0] bg-white px-4 py-3 text-sm text-[#303030] focus:border-[#FF624C] focus:outline-none"
                                        id="account-last-name"
                                        name="lastName"
                                        onChange={handleProfileChange}
                                        readOnly={!isEditing}
                                        value={profile.lastName}
                                    />
                                </div>

                                <div>
                                    <label
                                        className="mb-2 block text-sm font-semibold text-[#303030]"
                                        htmlFor="account-email"
                                    >
                                        Email Address
                                    </label>
                                    <input
                                        className="w-full rounded-md border border-[#E0E0E0] bg-white px-4 py-3 text-sm text-[#303030] focus:border-[#FF624C] focus:outline-none"
                                        id="account-email"
                                        name="email"
                                        onChange={handleProfileChange}
                                        readOnly={!isEditing}
                                        type="email"
                                        value={profile.email}
                                    />
                                </div>

                                <div>
                                    <label
                                        className="mb-2 block text-sm font-semibold text-[#303030]"
                                        htmlFor="account-password"
                                    >
                                        Password
                                    </label>
                                    <div className="relative">
                                        <input
                                            className="w-full rounded-md border border-[#E0E0E0] bg-white px-4 py-3 pr-12 text-sm text-[#303030] focus:border-[#FF624C] focus:outline-none"
                                            id="account-password"
                                            name="password"
                                            onChange={handleProfileChange}
                                            readOnly={!isEditing}
                                            type={passwordVisible ? 'text' : 'password'}
                                            value={profile.password}
                                        />
                                        <button
                                            aria-label={passwordVisible ? 'Hide password' : 'Show password'}
                                            className="absolute inset-y-0 right-0 flex items-center px-4 text-[#666666] hover:text-[#303030]"
                                            onClick={() => setPasswordVisible(!passwordVisible)}
                                            type="button"
                                        >
                                            {passwordVisible ? (
                                                <FaEye aria-hidden="true" />
                                            ) : (
                                                <FaEyeSlash aria-hidden="true" />
                                            )}
                                        </button>
                                    </div>
                                </div>
                            </form>

                            <div className="mt-5 flex flex-wrap items-center gap-4">
                                <button
                                    className="rounded-lg bg-[#FF624C] px-6 py-3 font-semibold text-white transition hover:bg-[#e8533e]"
                                    onClick={handleEditProfile}
                                    type="button"
                                >
                                    {isEditing ? 'Save Profile' : 'Edit Profile'}
                                </button>
                                {successMessage && (
                                    <p className="text-sm text-green-700" role="status">
                                        {successMessage}
                                    </p>
                                )}
                            </div>
                        </section>
                    </div>
                </div>
            </Container>
        </section>
    )
}

export default AccountSection
