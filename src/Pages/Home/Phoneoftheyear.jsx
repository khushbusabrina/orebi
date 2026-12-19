import React from 'react'
import Container from '../../Components/common/Container'
import phoneoftheyearBg from "../../assets/phoneoftheyearBg.png"
import SectionHeading from '../../Components/common/SectionHeading'
import Paragraph from '../../Components/ui/Paragraph'
import Primarybtn from '../../Components/ui/Primarybtn'
import {Link} from 'react-router'


const Phoneoftheyear = () => {
  return (
    <section className='mt-[130px]'>
        <Container>
           <div
             style={{
              backgroundImage:`url(${phoneoftheyearBg})`,
              backgroundSize:"cover",
              backgroundPosition:"center",
              backgroundRepeat:"no-repeat",
           }} className='py-[61px] grid grid-cols-2'>
             <div></div>
             <div>
               <SectionHeading text="Phone of the year"/>
               <Paragraph text="Lorem Ipsum is simply dummy text of the printing and typesetting industry orem Ipsum.. " className="text-[#262626] max-w-[511px] mt-[38px] mb-[50px]"/>
              <Link to ="/shop"><Primarybtn text="Shop Now" className="py-4 px-[60px]" /></Link>
             </div>
             
           </div>
        </Container>
    </section>
  )
}

export default Phoneoftheyear