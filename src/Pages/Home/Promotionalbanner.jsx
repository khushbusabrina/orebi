import React from 'react'
import Container from '../../Components/common/Container'
import promotionalbanner1 from '../../assets/promotionalbanner1.jpg'
import promotionalbanner2 from '../../assets/promotionalbanner2.jpg'
import promotionalbanner3 from '../../assets/promotionalbanner3.jpg'

const Promotionalbanner = () => {
  return (
  <section className='mt-[140px]'>
     <Container>
      <div className='flex gap-10'>
         <div className='w-[780px] h-[780px]'>
            <img src={promotionalbanner1} alt="img" />
         </div>
         <div className='flex flex-col gap-10'>
            <div className='w-[784px] h-[370px]'>
                 <img src={promotionalbanner2} alt="img" />
            </div>
            <div  className='w-[780px] h-[370px]'>
                 <img src={promotionalbanner3} alt="img" />
            </div>
         </div>
      </div>
     </Container>
  </section>
)
}

export default Promotionalbanner