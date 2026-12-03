import { useState } from 'react'
import { FaEnvelope, FaMapMarkerAlt, FaPhoneAlt } from 'react-icons/fa'
import Container from '../../common/Container'

const ContactForm = () => {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        email: '',
        message: '',
    })
    const [errors, setErrors] = useState({})
    const [successMessage, setSuccessMessage] = useState('')

    const handleChange = (event) => {
        const { name, value } = event.target

        setFormData({ ...formData, [name]: value })
        setErrors({ ...errors, [name]: '' })
        setSuccessMessage('')
    }

    const handleSubmit = (event) => {
        event.preventDefault()

        const nextErrors = {}

        if (!formData.name.trim()) {
            nextErrors.name = 'Please enter your name.'
        }
        if (!formData.phone.trim()) {
            nextErrors.phone = 'Please enter your phone number.'
        }

        if (!formData.email.trim()) {
            nextErrors.email = 'Please enter your email address.'
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            nextErrors.email = 'Please enter a valid email address.'
        }

        if (!formData.message.trim()) {
            nextErrors.message = 'Please enter a message.'
        }

        setErrors(nextErrors)

        if (Object.keys(nextErrors).length > 0) {
            setSuccessMessage('')
            return
        }

        setSuccessMessage('Your message has been sent successfully!')
        setFormData({ name: '', phone: '', email: '', message: '' })
    }

    return (
     <section className={"mt-12"}> 
           <Container>
            <section className="grid grid-cols-1 items-start gap-8 pb-16 lg:grid-cols-12">
                <div className="lg:col-span-7">
                    <h1 className="text-2xl font-bold text-[#303030]">Contact Us</h1>
                    <p className="mt-2 text-sm text-gray-500">
                        Have any questions for us? Don&apos;t hesitate to contact us.
                    </p>

                    <form className="mt-6 space-y-4" noValidate onSubmit={handleSubmit}>
                        <div>
                            <label className="mb-2 block text-sm font-medium text-[#303030]" htmlFor="contact-name">
                                Name <span className="text-[#FF624C]">*</span>
                            </label>
                            <input
                                aria-invalid={Boolean(errors.name)}
                                className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm text-[#303030] placeholder:text-gray-400 focus:border-[#FF624C] focus:outline-none"
                                id="contact-name"
                                name="name"
                                onChange={handleChange}
                                placeholder="Amelia Robert Watson"
                                value={formData.name}
                            />
                            {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
                        </div>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div>
                                <label className="mb-2 block text-sm font-medium text-[#303030]" htmlFor="contact-phone">
                                    Phone Number
                                </label>
                                <input
                                    className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm text-[#303030] placeholder:text-gray-400 focus:border-[#FF624C] focus:outline-none"
                                    id="contact-phone"
                                    name="phone"
                                    onChange={handleChange}
                                    placeholder="+123 456 7890"
                                    value={formData.phone}
                                />
                                {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-medium text-[#303030]" htmlFor="contact-email">
                                    Email Address <span className="text-[#FF624C]">*</span>
                                </label>
                                <input
                                    aria-invalid={Boolean(errors.email)}
                                    className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm text-[#303030] placeholder:text-gray-400 focus:border-[#FF624C] focus:outline-none"
                                    id="contact-email"
                                    name="email"
                                    onChange={handleChange}
                                    placeholder="amelia.watson@eshop.com"
                                    type="email"
                                    value={formData.email}
                                />
                                {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
                            </div>
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-[#303030]" htmlFor="contact-message">
                                Message <span className="text-[#FF624C]">*</span>
                            </label>
                            <textarea
                                aria-invalid={Boolean(errors.message)}
                                className="min-h-32 w-full resize-y rounded-lg border border-gray-200 px-3 py-2.5 text-sm text-[#303030] placeholder:text-gray-400 focus:border-[#FF624C] focus:outline-none"
                                id="contact-message"
                                name="message"
                                onChange={handleChange}
                                placeholder="Enter your message .."
                                value={formData.message}
                            />
                            {errors.message && <p className="mt-1 text-xs text-red-600">{errors.message}</p>}
                        </div>

                        <button
                            className="rounded-md bg-[#FF624C] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#e5533f]"
                            type="submit"
                        >
                            Submit
                        </button>

                        {successMessage && (
                            <p className="text-sm text-green-700" role="status">
                                {successMessage}
                            </p>
                        )}
                    </form>
                </div>

                <aside className="rounded-2xl bg-[#F5F5F5] p-6 md:p-8 lg:col-span-5">
                    <h2 className="text-lg font-bold text-[#303030]">Let&apos;s Keep in Touch!</h2>
                    <p className="mt-2 text-sm leading-relaxed text-gray-500">
                        We would love to hear from you. Contact us for any inquiries you might have for us.
                    </p>

                    <div className="mt-6 space-y-4 text-sm text-[#303030]">
                        <p className="flex items-center gap-3">
                            <FaPhoneAlt aria-hidden="true" className="text-[#FF624C]" />
                            +1 (555) 123-4567
                        </p>
                        <p className="flex items-center gap-3">
                            <FaEnvelope aria-hidden="true" className="text-[#FF624C]" />
                            information@eshop.com
                        </p>
                        <p className="flex items-start gap-3">
                            <FaMapMarkerAlt aria-hidden="true" className="mt-0.5 shrink-0 text-[#FF624C]" />
                            123 Main Street, Suite 105, Anytown USA
                        </p>
                    </div>

                    <div className="mt-6">
                        <h3 className="text-base font-semibold text-[#303030]">Opening Hours</h3>
                        <div className="mt-2 h-0.5 w-10 bg-[#FF624C]" />
                        <div className="mt-3 space-y-2 text-sm text-gray-600">
                            <p>MON to FRI: 08:00 AM - 04:00 PM</p>
                            <p>SAT to SUN: 09:00 AM - 03:00 PM</p>
                        </div>
                    </div>
                </aside>
            </section>
        </Container>
     </section>
    )
}

export default ContactForm
