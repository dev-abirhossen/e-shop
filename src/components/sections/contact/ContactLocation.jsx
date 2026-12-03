import { useState } from 'react'
import { FaStore } from 'react-icons/fa'
import Breadcrumb from '../../common/Breadcrumb'
import Container from '../../common/Container'

const ContactLocation = () => {
    const location = '123 Main Street, Anytown, New York, USA'
    const mapsUrl = `https://www.google.com/maps?q=${encodeURIComponent(location)}`
    const [zoom, setZoom] = useState(14)

    return (
        <>
           <section className={"mt-8 mb-[64px]"}>
                 <Container>
                <div className="relative h-[350px] overflow-hidden rounded-xl md:h-[450px]">
                    <iframe
                        allowFullScreen
                        className="absolute inset-0 h-full w-full"
                        loading="lazy"
                        src={`${mapsUrl}&z=${zoom}&output=embed`}
                        style={{ border: 0 }}
                        title="Map showing the E-Shop Headquarter location"
                    />

                    <div className="absolute left-6 top-6 z-10 flex items-center justify-between gap-4 rounded-xl bg-white p-5 shadow-lg">
                        <div>
                            <h2 className="text-base font-bold text-[#303030]">
                                E-Shop Headquarter
                            </h2>
                            <p className="mt-1 text-xs leading-relaxed text-gray-500">
                                123 Main Street, Anytown
                                <br />
                                New York, USA
                            </p>
                            <a
                                className="mt-2 inline-block text-xs font-medium text-[#FF624C] hover:underline"
                                href={mapsUrl}
                                rel="noopener noreferrer"
                                target="_blank"
                            >
                                View on Google Maps
                            </a>
                        </div>

                        <div
                            aria-label="Storefront placeholder"
                            className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-gray-200 text-gray-400"
                            role="img"
                        >
                            <FaStore aria-hidden="true" className="h-10 w-10" />
                        </div>
                    </div>

                    <div className="absolute bottom-6 right-6 z-10 overflow-hidden rounded-lg border border-gray-200 bg-white shadow-md">
                        <button
                            aria-label="Zoom in"
                            className="flex h-8 w-9 items-center justify-center border-b shadow-2xl cursor-pointer border-gray-200 text-2xl text-[#303030]"
                            onClick={() => setZoom((currentZoom) => Math.min(currentZoom + 1, 21))}
                            type="button"
                        >
                            +
                        </button>
                        <button
                            aria-label="Zoom out"
                            className="flex h-8 w-9 items-center justify-center cursor-pointer text-4xl shadow-2xl text-[#303030]"
                            onClick={() => setZoom((currentZoom) => Math.max(currentZoom - 1, 1))}
                            type="button"
                        >
                            -
                        </button>
                    </div>
                </div>
            </Container>
           </section>

            <Breadcrumb pageName="Contact" />
        </>
    )
}

export default ContactLocation
