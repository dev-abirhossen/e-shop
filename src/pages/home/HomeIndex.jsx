import Hero from '../../components/sections/home/hero'
import Featured from '../../components/sections/home/Featured'
import NewProducts from '../../components/sections/home/NewProducts'
import BestSeller from '../../components/sections/home/BestSeller'
import FaqSection from '../../components/sections/home/FaqSection'
import TechTalkSection from '../../components/sections/home/TechTalkSection'

const HomeIndex = () => {
    return (
        <>
            <Hero />
            <Featured />
            <NewProducts />
            <BestSeller />
            <FaqSection />
            <TechTalkSection />
        </>
    )
}

export default HomeIndex