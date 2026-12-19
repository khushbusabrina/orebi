import React from 'react'
import Container from '../../Components/common/Container'
import promotionalbanner1 from '../../assets/promotionalbanner1.jpg'
import promotionalbanner2 from '../../assets/promotionalbanner2.jpg'
import promotionalbanner3 from '../../assets/promotionalbanner3.jpg'
import {Link} from 'react-router'

const Promotionalbanner = () => {
  return (
  <section className='mt-[140px]'>
     <Container>
      <div className='flex gap-10'>
         <div className='w-[780px] h-[780px]'>
            <Link to="/shop">
            <img src={promotionalbanner1} alt="img" />
            </Link>
         </div>
         <div className='flex flex-col gap-10'>
            <div className='w-[784px] h-[370px]'>
               <Link to="/shop">
                 <img src={promotionalbanner2} alt="img" />
               </Link>
            </div>
            <div  className='w-[780px] h-[370px]'>
               <Link to="/shop">
                 <img src={promotionalbanner3} alt="img" />
               </Link>
            </div>
         </div>
      </div>
     </Container>
  </section>
)
}

export default Promotionalbanner