import React, { useState } from 'react'
import Container from '../../Components/common/Container'
import BreadCrumb from '../../Components/common/BreadCrumb'
import Paragraph from '../../Components/ui/Paragraph'
import { Link } from 'react-router'
import SectionHeading from '../../Components/common/SectionHeading'
import Input from '../../Components/ui/Input'
import { countrydata } from '../../dummyData/countrydata'
import Primarybtn from '../../Components/ui/Primarybtn'
function Checkoutindex() {

  return (
    <section>
      <Container>
        <BreadCrumb label="Checkout" rooturl="/" rootlabel="Home"/>
         <div className='flex items-center gap-1 mt-[147px] mb-[119px]'>
            <Paragraph text="Have a coupon?" />
          <Link to="/" className='font-dmSans text-[000000]'>Click here to enter your code</Link>
         </div>
         <SectionHeading text="Billing Details" className="mb-[42px]"/>
         <form >
             <div className='flex flex-col gap-6 mb-[129px]'>
               <div className='flex gap-[39px] '>
                    <div className='w-[508px] h-16 pb-4 border-b border-b-[#D8D8D8]'>
                      <label className='text-[#262626] font-bold text-base'>First Name *</label>
                      <Input className='flex text-[#767676] outline-0 text-[14px] font-dmSans w-[70%] mt-[10px]' type="text" placeholder="First Name"/>
                    </div>
                    <div className='w-[508px] h-16 pb-4 border-b border-b-[#D8D8D8]'>
                      <label className='text-[#262626] font-bold text-base'>Last Name *</label>
                      <Input className='flex outline-0 text-[#767676] text-[14px] font-dmSans w-[70%] mt-[10px]' type="text" placeholder="Last Name"/>
                    </div>
                </div>
                <div>
                    <div className='w-[1055px] h-16 pb-4 border-b border-b-[#D8D8D8]'>
                      <label className='text-[#262626] font-bold text-base'>Companye Name (optional)</label>
                      <Input className='flex text-[#767676] outline-0 text-[14px] font-dmSans w-[70%] mt-[10px]' type="text" placeholder="Company Name"/>
                    </div>
                </div>
                  <div>
                    <div className='w-[1055px] h-16 pb-4 border-b flex flex-col border-b-[#D8D8D8]'>
                      <label className='text-[#262626] font-bold text-base'>County (optional)</label>
                        <select className="outline-0 text-[#767676] text-[14px] font-dmSans mt-2">
                          {
                            countrydata.map((item,index)=>(
                           <option key='index' value="">{item.name}</option>

                            ))
                          }
                        </select>
                    </div>
                </div>
                  <div>
                    <div className='w-[1055px] h-16 pb-4 border-b border-b-[#D8D8D8]'>
                      <label className='text-[#262626] font-bold text-base'>Street Address *</label>
                      <Input className='flex text-[#767676] outline-0 text-[14px] font-dmSans w-[70%] mt-[10px]' type="text" placeholder="House number and street name"/>
                    </div>
                </div>
                <div>
                    <div className='w-[1055px] h-8 pb-4 border-b border-b-[#D8D8D8]'>
                      <Input className='flex text-[#767676] outline-0 text-[14px] font-dmSans w-[70%] ' type="text" placeholder="Apartment, suite, unit etc. (optional)"/>
                    </div>
                </div>
                  <div>
                    <div className='w-[1055px] h-16 pb-4 border-b border-b-[#D8D8D8]'>
                      <label className='text-[#262626] font-bold text-base'>Town/City *</label>
                      <Input className='flex text-[#767676] outline-0 text-[14px] font-dmSans w-[70%] mt-[10px]' type="text" placeholder="Town/City"/>
                    </div>
                </div>
                  <div>
                    <div className='w-[1055px] h-16 pb-4 border-b border-b-[#D8D8D8]'>
                      <label className='text-[#262626] font-bold text-base'>County (optional)</label>
                      <Input className='flex text-[#767676] outline-0 text-[14px] font-dmSans w-[70%] mt-[10px]' type="text" placeholder="County"/>
                    </div>
                </div>
                  <div>
                    <div className='w-[1055px] h-16 pb-4 border-b border-b-[#D8D8D8]'>
                      <label className='text-[#262626] font-bold text-base'>Post Code *</label>
                      <Input className='flex text-[#767676] outline-0 text-[14px] font-dmSans w-[70%] mt-[10px]' type="number" placeholder="Post Code"/>
                    </div>
                </div>
                  <div>
                    <div className='w-[1055px] h-16 pb-4 border-b border-b-[#D8D8D8]'>
                      <label className='text-[#262626] font-bold text-base'>Phone *</label>
                      <Input className='flex text-[#767676] outline-0 text-[14px] font-dmSans w-[70%] mt-[10px]' type="number" placeholder="Phone"/>
                    </div>
                </div>
                  <div>
                    <div className='w-[1055px] h-16 pb-4 border-b border-b-[#D8D8D8]'>
                      <label className='text-[#262626] font-bold text-base'>Email Address *</label>
                      <Input className='flex text-[#767676] outline-0 text-[14px] font-dmSans w-[70%] mt-[10px]' type="email" placeholder="Email"/>
                    </div>
                </div>

             </div>
             <SectionHeading text="Additional Information" className="mb-[42px]"/>
                  <div className='mb-[129px]'>
                    <div className='w-[1055px] h-[138px] pb-4 border-b border-b-[#D8D8D8]'>
                      <label className='text-[#262626] font-bold text-base'>Other Notes (optional)</label>
                       <textarea placeholder='Notes about your order, e.g. special notes for delivery.' className='flex text-[#767676] outline-0 text-[14px] font-dmSans w-[99%] mt-[10px]'></textarea>
                    </div>
                </div>
               <SectionHeading text="Your Order" className="mb-[48px]"/>
               <div className='mb-[60px]'>
                 <div className='flex'>
                   <div className=' border border-[#F0F0F0] w-[320px] h-[54px] relative'>
                    <span className='font-bold text-base font-dmSans text-[#262626] absolute top-1/2 left-5 -translate-y-1/2'>Product</span>
                   </div>
                   <div className=' border border-[#F0F0F0] w-[320px] h-[54px] relative'>
                    <span className='font-normal text-base font-dmSans text-[#767676] absolute top-1/2 left-5 -translate-y-1/2'>Total</span>
                   </div>
                 </div>
                  <div className='flex'>
                   <div className=' border border-[#F0F0F0] w-[320px] h-[54px] relative'>
                    <span className='font-bold text-base font-dmSans text-[#262626] absolute top-1/2 left-5 -translate-y-1/2'>Product name x 1</span>
                   </div>
                   <div className=' border border-[#F0F0F0] w-[320px] h-[54px] relative'>
                    <span className='font-normal text-base font-dmSans text-[#767676] absolute top-1/2 left-5 -translate-y-1/2'>389.99 $</span>
                   </div>
                 </div>
                  <div className='flex'>
                   <div className=' border border-[#F0F0F0] w-[320px] h-[54px] relative'>
                    <span className='font-bold text-base font-dmSans text-[#262626] absolute top-1/2 left-5 -translate-y-1/2'>Subtotal</span>
                   </div>
                   <div className=' border border-[#F0F0F0] w-[320px] h-[54px] relative'>
                    <span className='font-normal text-base font-dmSans text-[#767676] absolute top-1/2 left-5 -translate-y-1/2'>389.99 $</span>
                   </div>
                 </div>
                  <div className='flex'>
                   <div className=' border border-[#F0F0F0] w-[320px] h-[54px] relative'>
                    <span className='font-bold text-base font-dmSans text-[#262626] absolute top-1/2 left-5 -translate-y-1/2'>Total</span>
                   </div>
                   <div className=' border border-[#F0F0F0] w-[320px] h-[54px] relative'>
                    <span className='font-normal text-base font-dmSans text-[#767676] absolute top-1/2 left-5 -translate-y-1/2'>389.99 $</span>
                   </div>
                 </div>
               </div>
               
               <div className='border border-[#F0F0F0] pt-6 pl-[54px] pb-[30px] pr-[34px] mb-[140px]'>
                 <div className="space-y-4">
                  <label className="flex items-center gap-3 font-bold text-base text-[#262626] font-dmSans">
                    <Input
                      type="radio"
                      name="payment"
                      value="bank"
                      onChange={(e) => setPayment(e.target.value)}
                      
                    />
                        Bank
                   </label>
                 <div className="bg-gray-100 p-6 mb-[26px]">
                   <span className='font-normal text-base text-[#767676] font-dmSans'>  Pay via Bank; you can pay with your credit card if you don’t have a Bank account.</span>
                 </div>

                 <label className="flex items-center gap-3 font-bold text-base text-[#262626] font-dmSans">
                  <Input
                    type="radio"
                    name="payment"
                    value="bank2"
                    onChange={(e) => setPayment(e.target.value)}
                   />
                     Bank 2
                 </label>
                 <div className=" p-6 max-w-[985px]">
                   <span className='font-normal text-base text-[#767676] font-dmSans '> Your personal data will be used to process your order, support your experience throughout this website, and for other purposes described in our <span className='text-[#262626]'>privacy policy.</span> </span>
                 </div>
                 <Primarybtn text="Proceed to Bank" className="py-4 pl-[41px] pr-[46px]"/>
              </div>
            </div>
  
  
         </form>
      </Container>
    </section>
  )
}

export default Checkoutindex
                    
    

     
        
    

      




                

    
      
        

      
  

