import { Link } from 'react-router-dom'
import Container from '../common/Container'
import footerData from '../../dummyData/footerData'

const getColumnClassName = (columnId) => {
    if (columnId === 'links' || columnId === 'supports') return 'lg:col-span-2'
    if (columnId === 'categories') return 'lg:col-span-3'
    return ''
}

const Footer = () => {
    return (
        <footer className="bg-white pt-14 pb-8 font-Montserrat">
            <Container className="px-4">
                <div className="grid grid-cols-1 gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-12">
                    <div className="flex flex-col justify-between lg:col-span-3">
                        <div>
                            <Link
                                aria-label="e-shop home"
                                className="text-2xl font-extrabold tracking-tight text-[#2B2B2B]"
                                to="/"
                            >
                                e-shop<span className="text-[#FF624C]">.</span>
                            </Link>

                            <div className="mt-10 space-y-3 text-xs text-[#666666]">
                                {footerData.contact.map((item) => {
                                    const ContactIcon = item.Icon

                                    return (
                                        <div className="flex items-center gap-2" key={item.id}>
                                            <ContactIcon aria-hidden="true" className="h-3 w-3 shrink-0" />
                                            {item.href ? (
                                                <a className="transition-colors hover:text-[#FF624C]" href={item.href}>
                                                    {item.label}
                                                </a>
                                            ) : (
                                                <span>{item.label}</span>
                                            )}
                                        </div>
                                    )
                                })}
                            </div>
                        </div>
                    </div>

                    {footerData.columns.map((column) => (
                        <div className={getColumnClassName(column.id)} key={column.id}>
                            <h2 className="mb-4 text-sm font-bold text-[#2B2B2B]">{column.title}</h2>
                            <ul className="space-y-2.5 text-xs text-[#666666] sm:text-sm">
                                {column.links.map((item) => (
                                    <li key={item.to}>
                                        <Link className="transition-colors hover:text-[#FF624C]" to={item.to}>
                                            {item.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}

                    <div className="lg:col-span-2">
                        <h2 className="mb-3 text-sm font-bold text-[#2B2B2B]">Payments</h2>
                        <div aria-label="Accepted payment methods" className="flex flex-wrap gap-2">
                            {footerData.payments.methods.map((payment) => {
                                const PaymentIcon = payment.Icon

                                return (
                                    <span
                                        className={`rounded border border-gray-200 px-2 py-1 text-[10px] font-bold text-[#2B2B2B] ${payment.className}`}
                                        key={payment.id}
                                    >
                                        <PaymentIcon aria-label={payment.label} className="h-5 w-8" />
                                    </span>
                                )
                            })}
                        </div>

                        <h2 className="mb-3 mt-8 text-sm font-bold text-[#2B2B2B]">Follow Us</h2>
                        <ul className="space-y-2.5 text-xs text-[#666666] sm:text-sm">
                            {footerData.social.links.map((item) => (
                                <li key={item.label}>
                                    <a
                                        className="transition-colors hover:text-[#FF624C]"
                                        href={item.href}
                                        rel="noreferrer"
                                        target="_blank"
                                    >
                                        {item.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="flex flex-col items-center justify-between gap-4 border-t border-gray-200 pt-6 text-xs text-gray-400 sm:flex-row">
                    <p>Copyright © 2023 E-Shop. All Rights Reserved.</p>
                    <div className="flex flex-wrap items-center justify-center gap-2">
                        {footerData.bottom.legalLinks.map((item, index) => (
                            <span className="flex items-center gap-2" key={item.to}>
                                {index > 0 && <span aria-hidden="true">|</span>}
                                <Link className="transition-colors hover:text-[#2B2B2B]" to={item.to}>
                                    {item.label}
                                </Link>
                            </span>
                        ))}
                    </div>
                </div>
            </Container>
        </footer>
    )
}

export default Footer
