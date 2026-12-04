import React from 'react'
import BreadCrumb from '../../Components/common/BreadCrumb'
import Container from '../../Components/common/Container'
import Paragraph from '../../Components/ui/Paragraph'
import Line from '../../Components/common/Line'
import SectionHeading from '../../Components/common/SectionHeading'
import Input from '../../Components/ui/Input'
import Secondarybtn from '../../Components/ui/Secondarybtn'
import Primarybtn from '../../Components/ui/Primarybtn'

function LoginIndex() {
  return (
    <section>
      <Container>
         <BreadCrumb label="Login" rooturl="/" rootlabel="Home"/>
         <Paragraph className="max-w-[644px] mt-[127px] mb-[62px]" text="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the."/>
         <Line className="mb-[57px]"/>
         <SectionHeading className="mb-[42px]" text="Returning Customer"/>

         <form action="post">
           <div className='flex gap-[39px] mb-[29px]'>
            <div className='w-[508px] h-16 pb-4 border-b border-b-[#D8D8D8]'>
              <label className='text-[#262626] font-bold text-base'>Email address</label>
              <Input className='flex text-[#767676] text-[14px] font-dmSans w-[70%] mt-[10px]' type="email" placeholder="company@domain.com"/>
            </div>
           <div className='w-[508px] h-16 pb-4 border-b border-b-[#D8D8D8]'>
              <label className='text-[#262626] font-bold text-base'>Password</label>
             <Input className='flex text-[#767676] text-[24px] font-dmSans w-[70%] mt-[10px]' type="password" placeholder="********"/>
            </div>
         </div>
         <Secondarybtn className="mb-[70px]" type='submit' text={"log in"} />
         </form>

         <Line className="mb-[58px]"/>
         <SectionHeading className="mb-[38px]" text="New Customer"/>
         <Paragraph className="max-w-[644px]  mb-[51px]" text="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the."/>
         <Primarybtn className="py-[16px] px-[70px] mb-[140px]" text={"Continue"}/>
        
      </Container>
    </section>
  )
}

export default LoginIndex