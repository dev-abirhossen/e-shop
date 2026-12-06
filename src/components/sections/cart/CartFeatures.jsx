import heroData from '../../../dummyData/heroData'
import Container from '../../common/Container'

const CartFeatures = () => (
    <section aria-label="Shopping benefits" className="border-y border-gray-100 bg-gray-50 py-7">
        <Container className="grid grid-cols-1 gap-5 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
            {heroData.features.map((feature) => {
                const FeatureIcon = feature.Icon

                return (
                    <div className="flex items-start gap-3" key={feature.title}>
                        <FeatureIcon
                            aria-hidden="true"
                            className="mt-0.5 h-5 w-5 shrink-0 text-[#303030]"
                            strokeWidth={1.5}
                        />
                        <div>
                            <h2 className="text-sm font-semibold text-[#303030]">{feature.title}</h2>
                            <p className="mt-1 text-xs leading-5 text-gray-500">{feature.description}</p>
                        </div>
                    </div>
                )
            })}
        </Container>
    </section>
)

export default CartFeatures
