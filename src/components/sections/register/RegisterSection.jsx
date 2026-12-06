import { useState } from 'react'
import {
    FaCheck,
    FaFacebookF,
    FaGoogle,
    FaEye,
    FaEyeSlash,
    FaSyncAlt,
    FaTwitter,
} from 'react-icons/fa'
import Container from '../../common/Container'

const RegisterSection = () => {
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        username: '',
    })
    const [errors, setErrors] = useState({})
    const [passwordVisible, setPasswordVisible] = useState(false)
    const [robotVerified, setRobotVerified] = useState(false)
    const [newsletter, setNewsletter] = useState(true)
    const [notifications, setNotifications] = useState(false)
    const [successMessage, setSuccessMessage] = useState('')

    let passwordStrength = '—'
    if (formData.password.length > 0) {
        passwordStrength = 'Weak'
        if (formData.password.length >= 8) {
            passwordStrength = 'Good'
        }
        if (
            formData.password.length >= 8 &&
            /[A-Z]/.test(formData.password) &&
            /[a-z]/.test(formData.password) &&
            /[0-9]/.test(formData.password) &&
            /[^A-Za-z0-9]/.test(formData.password)
        ) {
            passwordStrength = 'Perfect!'
        }
    }

    const handleChange = (event) => {
        const { name, value } = event.target

        setFormData({ ...formData, [name]: value })
        setErrors({ ...errors, [name]: '' })
        setSuccessMessage('')
    }

    const handleSubmit = (event) => {
        event.preventDefault()

        const nextErrors = {}
        const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        const validUsername = /^[a-zA-Z0-9_]{3,20}$/

        if (!formData.email.trim()) {
            nextErrors.email = 'Please enter your email address.'
        } else if (!validEmail.test(formData.email)) {
            nextErrors.email = 'Please enter a valid email address.'
        }

        if (!formData.password) {
            nextErrors.password = 'Please enter a password.'
        } else if (formData.password.length < 8) {
            nextErrors.password = 'Your password must be at least 8 characters.'
        } else if (passwordStrength !== 'Perfect!') {
            nextErrors.password = 'Use uppercase, lowercase, a number, and a symbol.'
        }

        if (!formData.username.trim()) {
            nextErrors.username = 'Please enter a username.'
        } else if (!validUsername.test(formData.username)) {
            nextErrors.username = 'Use 3–20 letters, numbers, or underscores.'
        }

        if (!robotVerified) {
            nextErrors.robot = 'Please confirm that you are not a robot.'
        }

        setErrors(nextErrors)

        if (Object.keys(nextErrors).length > 0) {
            setSuccessMessage('')
            return
        }

        setSuccessMessage('Your account details are ready!')
    }

    const usernameIsValid = /^[a-zA-Z0-9_]{3,20}$/.test(formData.username)

    return (
        <section className="py-12 md:py-16">
            <Container className="px-4">
                <h1 className="mb-8 text-center text-3xl font-bold text-[#303030] md:text-4xl">
                    Register
                </h1>

                <div className="mx-auto max-w-md rounded-2xl bg-[#F4F4F4] p-6 sm:p-8">
                    <form className="space-y-4" noValidate onSubmit={handleSubmit}>
                        <div>
                            <label className="mb-2 block text-sm font-semibold text-[#303030]" htmlFor="register-email">
                                Email Address
                            </label>
                            <input
                                aria-invalid={Boolean(errors.email)}
                                autoComplete="email"
                                className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-[#303030] placeholder:text-gray-400 focus:border-[#FF624C] focus:outline-none"
                                id="register-email"
                                name="email"
                                onChange={handleChange}
                                placeholder="amelia.watson@eshop.com"
                                type="email"
                                value={formData.email}
                            />
                            {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-[#303030]" htmlFor="register-password">
                                Password
                            </label>
                            <div className="relative">
                                <input
                                    aria-invalid={Boolean(errors.password)}
                                    autoComplete="new-password"
                                    className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 pr-12 text-sm text-[#303030] placeholder:text-gray-400 focus:border-[#FF624C] focus:outline-none"
                                    id="register-password"
                                    name="password"
                                    onChange={handleChange}
                                    placeholder="Enter your password"
                                    type={passwordVisible ? 'text' : 'password'}
                                    value={formData.password}
                                />
                                <button
                                    aria-label={passwordVisible ? 'Hide password' : 'Show password'}
                                    className="absolute inset-y-0 right-0 flex items-center px-4 text-gray-500 hover:text-[#303030]"
                                    onClick={() => setPasswordVisible(!passwordVisible)}
                                    type="button"
                                >
                                    {passwordVisible ? <FaEye aria-hidden="true" /> : <FaEyeSlash aria-hidden="true" />}
                                </button>
                            </div>
                            {errors.password && <p className="mt-1 text-xs text-red-600">{errors.password}</p>}
                            <p className="mt-2 text-xs text-[#666666]">
                                Password Strength: <span className="font-semibold">{passwordStrength}</span>
                            </p>
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-[#303030]" htmlFor="register-username">
                                Username
                            </label>
                            <div className="relative">
                                <input
                                    aria-invalid={Boolean(errors.username)}
                                    autoComplete="username"
                                    className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 pr-10 text-sm text-[#303030] placeholder:text-gray-400 focus:border-[#FF624C] focus:outline-none"
                                    id="register-username"
                                    name="username"
                                    onChange={handleChange}
                                    placeholder="ameliawatson"
                                    value={formData.username}
                                />
                                {usernameIsValid && (
                                    <FaCheck
                                        aria-label="Valid username"
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-[#FF624C]"
                                    />
                                )}
                            </div>
                            {errors.username && <p className="mt-1 text-xs text-red-600">{errors.username}</p>}
                        </div>

                        <div>
                            <label className="flex min-h-14 cursor-pointer items-center justify-between rounded-lg border border-gray-200 bg-white px-4 py-3">
                                <span className="flex items-center gap-3 text-sm text-[#303030]">
                                    <input
                                        checked={robotVerified}
                                        className="h-5 w-5 accent-[#FF624C]"
                                        onChange={(event) => {
                                            setRobotVerified(event.target.checked)
                                            setErrors({ ...errors, robot: '' })
                                        }}
                                        type="checkbox"
                                    />
                                    I&apos;m not a robot
                                </span>
                                <span className="flex flex-col items-center text-[10px] text-gray-500">
                                    <FaSyncAlt aria-hidden="true" className="text-lg text-[#4285F4]" />
                                    reCAPTCHA
                                </span>
                            </label>
                            {errors.robot && <p className="mt-1 text-xs text-red-600">{errors.robot}</p>}
                        </div>

                        <div className="space-y-4">
                            <div className="flex items-center justify-between gap-4">
                                <div>
                                    <p className="text-sm font-semibold text-[#303030]">Subscribe to Newsletter</p>
                                    <p className="mt-1 text-xs text-[#777777]">Get monthly new updates via email.</p>
                                </div>
                                <button
                                    aria-label="Subscribe to Newsletter"
                                    aria-pressed={newsletter}
                                    className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${newsletter ? 'bg-[#FF624C]' : 'bg-gray-300'}`}
                                    onClick={() => setNewsletter(!newsletter)}
                                    type="button"
                                >
                                    <span className={`absolute top-1 h-4 w-4 rounded-full bg-white transition-transform ${newsletter ? 'translate-x-6' : 'translate-x-1'}`} />
                                </button>
                            </div>

                            <div className="flex items-center justify-between gap-4">
                                <div>
                                    <p className="text-sm font-semibold text-[#303030]">Receive Notification</p>
                                    <p className="mt-1 text-xs text-[#777777]">Get daily notification for promo &amp; new products.</p>
                                </div>
                                <button
                                    aria-label="Receive Notification"
                                    aria-pressed={notifications}
                                    className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${notifications ? 'bg-[#FF624C]' : 'bg-gray-300'}`}
                                    onClick={() => setNotifications(!notifications)}
                                    type="button"
                                >
                                    <span className={`absolute top-1 h-4 w-4 rounded-full bg-white transition-transform ${notifications ? 'translate-x-6' : 'translate-x-1'}`} />
                                </button>
                            </div>
                        </div>

                        <button
                            className="w-full rounded-lg bg-[#FF624C] py-3.5 font-semibold text-white transition hover:bg-[#e8533e]"
                            type="submit"
                        >
                            Create Account
                        </button>

                        {successMessage && (
                            <p className="text-center text-sm text-green-700" role="status">
                                {successMessage}
                            </p>
                        )}
                    </form>

                    <p className="mt-5 text-center text-sm text-[#666666]">
                        Already have an account?{' '}
                        <a className="font-bold text-[#303030] hover:text-[#FF624C]" href="/login">
                            Sign In
                        </a>
                    </p>

                    <div className="my-5 flex items-center gap-3 text-xs text-[#777777]">
                        <span className="h-px flex-1 bg-gray-300" />
                        <span>or</span>
                        <span className="h-px flex-1 bg-gray-300" />
                    </div>

                    <div className="grid grid-cols-3 gap-3">
                        <button aria-label="Continue with Google" className="flex h-11 items-center justify-center rounded-lg bg-white text-[#303030] transition hover:bg-gray-50" type="button">
                            <FaGoogle aria-hidden="true" />
                        </button>
                        <button aria-label="Continue with Twitter" className="flex h-11 items-center justify-center rounded-lg bg-white text-[#303030] transition hover:bg-gray-50" type="button">
                            <FaTwitter aria-hidden="true" />
                        </button>
                        <button aria-label="Continue with Facebook" className="flex h-11 items-center justify-center rounded-lg bg-white text-[#303030] transition hover:bg-gray-50" type="button">
                            <FaFacebookF aria-hidden="true" />
                        </button>
                    </div>
                </div>
            </Container>
        </section>
    )
}

export default RegisterSection
