import React from 'react'
import Container from '../../Components/common/Container'
import BreadCrumb from '../../Components/common/BreadCrumb' 
import { aboutpagedata } from '../../dummyData/aboutpagedata'
import SectionHeading from '../../Components/common/SectionHeading'
import Paragraph from '../../Components/ui/Paragraph'
import { Link } from 'react-router'

function Aboutindex() {
  return (
    <section>
       <Container>
        <BreadCrumb label="About" rooturl="/" rootlabel="Home"/>
          <div className='mt-[136px]'>
            <div className='grid grid-cols-2 gap-10 mb-[128px]'>
             {
              aboutpagedata.map((item,index)=>(
                <div key={item.id} className='h-[776px] w-[780px]'>
                  <Link to={item.url}>
                     <img src={item.img} alt="img" />
                  </Link>
                </div>
              ))
             }
          
            </div>
           <SectionHeading text="Orebi is one of the world’s leading ecommerce brands and is internationally recognized for celebrating the essence of classic Worldwide cool z style." className='font-normal leading-[52px] mb-[118px]'/> 
          </div>
          <div className='grid grid-cols-3 gap-10 mb-[131px]'>
             <div className='w-[507px]'>
               <h3 className='text-[25px] font-bold font-dmSans text-[#262626] mb-[11px]'>Our Vision</h3>
               <Paragraph text="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an   printer took a galley of type and scrambled it to make a type specimen book." className="max-w-[506px]"/>
             </div>
            <div className='w-[507px]'>
               <h3 className='text-[25px] font-bold font-dmSans text-[#262626] mb-[11px]'>Our Story</h3>
               <Paragraph text="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic." className="max-w-[506px]"/>
             </div>
            <div className='w-[507px]'>
               <h3 className='text-[25px] font-bold font-dmSans text-[#262626] mb-[11px]'>Our Brands</h3>
               <Paragraph text="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley." className="max-w-[506px]"/>
             </div>
          </div>

       </Container>
    </section>
  )
}

export default Aboutindex