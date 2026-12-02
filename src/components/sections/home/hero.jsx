import { Link } from 'react-router-dom'
import Container from '../../common/Container'
import heroData from '../../../dummyData/heroData'

const Hero = () => {
    return (
        <section className="bg-white py-8">
            <Container className="px-4">
                <div className="relative flex min-h-[440px] items-center overflow-hidden rounded-2xl bg-[#D9D9D9] md:min-h-[480px]">
                    <img
                        alt={heroData.imageAlt}
                        className="absolute right-0 top-0 hidden h-full w-[48%] object-cover object-center md:block"
                        src={heroData.image}
                    />
                    <div className="relative z-10 max-w-lg py-12 pl-8 sm:pl-14 md:pl-16">
                        <h1 className="whitespace-pre-line text-3xl font-bold leading-[1.15] tracking-tight text-[#2B2B2B] sm:text-4xl md:text-[44px]">
                            {heroData.title}
                        </h1>
                        <p className="mb-7 mt-4 text-sm leading-relaxed text-[#666666] sm:text-[15px]">
                            {heroData.subtitle}
                        </p>
                        <Link
                            className="inline-block rounded-md bg-[#FF624C] px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#e8533f]"
                            to={heroData.buttonRoute}
                        >
                            {heroData.buttonText}
                        </Link>
                    </div>
                </div>

                <div className="mt-10 grid grid-cols-1 items-start gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {heroData.features.map((feature) => {
                        const Icon = feature.Icon

                        return (
                            <div className="flex items-start gap-3" key={feature.title}>
                                <Icon
                                    aria-hidden="true"
                                    className="mt-0.5 h-5 w-5 shrink-0 text-[#2B2B2B]"
                                    strokeWidth={1.5}
                                />
                                <div>
                                    <h2 className="text-sm font-bold text-[#2B2B2B]">{feature.title}</h2>
                                    <p className="mt-0.5 text-xs text-[#666666]">{feature.description}</p>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </Container>
        </section>
    )
}

export default Hero
