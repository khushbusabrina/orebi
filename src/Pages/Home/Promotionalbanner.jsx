
import React from 'react'
import Container from '../../Components/common/Container'
import { promoData } from '../../dummyData/promoData'
import { Link } from 'react-router'

const Promotionalbanner = () => {
  return (
    <section className='mt-[140px]'>
      <Container>
        <div className="grid grid-cols-2 grid-rows-2 gap-4">

          {promoData.map((item, index) => (
            <div
              key={item.id}
              className={`${index === 0 ? "row-span-2" : ""}`}
            >
             <Link to='/shop'>
                <img
                src={item.img}
                alt="Promotional Banner"
                className="w-full h-full object-cover rounded-lg"
              />
             </Link>
            </div>
          ))}

        </div>
      </Container>
    </section>
  )
}

export default Promotionalbanner
