import React from 'react'
import Container from '../../Components/common/Container'
import SectionHeading from '../../Components/common/SectionHeading'
import { productdata } from '../../dummyData/productdata'
import Productcard from '../../Components/common/Productcard'
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';


import { Navigation } from 'swiper/modules';
import { FaArrowLeftLong, FaArrowRightLong } from 'react-icons/fa6'


const Newarrival = () => {
  return (
     <section className=' mt-[128px]'>
        <Container>
            <SectionHeading text="New Arrivals"/>
            <div className='mt-12 relative '>
                <button className='prev absolute size-16 rounded-full bg-[#979797] top-[153px] left-0 z-20 cursor-pointer flex justify-center items-center'><FaArrowLeftLong className='text-[#ffffff] text-2xl' /></button>
                <button className='next absolute size-16 rounded-full bg-[#979797] top-[153px] right-0 z-20 cursor-pointer flex justify-center items-center '><FaArrowRightLong className='text-[#ffffff] text-2xl'/></button>
                 <Swiper
                  slidesPerView={4}
                  spaceBetween={40}
                   pagination={false}
                  loop={true}
                  navigation={{
                    prevEl:'.prev',
                    nextEl:'.next'
                  }}
                   modules={[Navigation]}
                  className="mySwiper"
                  >
                    {
                     productdata.map((item,index)=>(
                         <SwiperSlide>
                            <Productcard key={index} name={item. name} price={item.price} image={item.image} catagory={item.catagory} isNew={item.isNew} discount={item.discount} />
                         </SwiperSlide>
                         
                        
                     )

                    )

                }
                 {
                     productdata.map((item,index)=>(
                         <SwiperSlide>
                            <Productcard key={index} name={item. name} price={item.price} image={item.image} catagory={item.catagory} isNew={item.isNew} discount={item.discount} />
                         </SwiperSlide>
                         
                        
                     )

                    )

                }

                  </Swiper>
                
            </div>

        </Container>
    </section>
  )
}

export default Newarrival