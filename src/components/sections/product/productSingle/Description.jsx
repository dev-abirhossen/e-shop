import { useState } from 'react'
import Container from '../../../common/Container'
import { leftSpecifications, rightSpecifications } from '../../../../dummyData/productSpecificationData'

const Description = () => {
  const [activeTab, setActiveTab] = useState('Specification')
  const tabs = ['Description', 'Specification', 'Return', 'Reviews']

  return (
    <section className="bg-white pb-8">
      <Container maxWidth="max-w-figma" className="px-4 sm:px-6 lg:px-10">
        <div className="flex border-b border-gray-200">
          {tabs.map((tab) => (
            <button
              aria-current={activeTab === tab ? 'page' : undefined}
              className={`border-b-2 px-5 py-4 text-sm transition-colors first:pl-0 ${
                activeTab === tab
                  ? 'text-2xl text-black1 font-Poppins font-semibold '
                  : 'text-2xl text-gray-500 font-Poppins font-semibold '
              }`}
              key={tab}
              onClick={() => setActiveTab(tab)}
              type="button"
            >
              {tab}
            </button>
          ))}
        </div>

        {activeTab === 'Specification' && (
          <div className="grid gap-x-13 gap-y-5 py-7 text-xl md:grid-cols-2">
            <dl className="space-y-5">
              {leftSpecifications.map((item, index) => (
                <div className="grid grid-cols-[188px_auto] gap-3" key={index}>
                  <dt className="font-semibold text-[#303030]">{item.label}</dt>
                  <dd className="leading-5 text-gray-500">{item.value}</dd>
                </div>
              ))}
            </dl>

            <dl className="space-y-5">
              {rightSpecifications.map((item, index) => (
                <div className="grid grid-cols-[188px_auto] gap-3" key={index}>
                  <dt className="font-semibold text-[#303030]">{item.label}</dt>
                  <dd className="leading-5 text-gray-500">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}

        {activeTab === 'Description' && (
          <div className="border-b border-gray-200 py-7 text-xl leading-6 text-gray-500">
            NexSUS ROCK Strix Scar 17 Gaming Laptop is built for fast performance, immersive graphics, and everyday productivity.
          </div>
        )}

        {activeTab === 'Return' && (
            <div className="border-b border-gray-200 py-7 text-xl leading-6 text-gray-500">
            This product is return available. Please check the seller return policy before returning an item.
          </div>
        )}

        {activeTab === 'Reviews' && (
          <div className="border-b border-gray-200 py-7 text-xl leading-6 text-gray-500">
            This product has 142 reviews.
          </div>
        )}

        {activeTab === 'Specification' && (
          <div className="border-b border-gray-200" />
        )}
      </Container>
    </section>
  )
}

export default Description