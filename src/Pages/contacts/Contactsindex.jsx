import React, { useState } from 'react'
import Container from '../../Components/common/Container'
import BreadCrumb from '../../Components/common/BreadCrumb'
import SectionHeading from '../../Components/common/SectionHeading'
import Input from '../../Components/ui/Input'
import Primarybtn from '../../Components/ui/Primarybtn'
import Img from '../../Components/ui/Img'
import map from "../../assets/map.png"
import { BsPlus } from "react-icons/bs";
import { HiMiniMinusSmall } from "react-icons/hi2";


import {
    Accordion,
    AccordionItem,
    AccordionItemButton,
    AccordionItemHeading,
    AccordionItemPanel,
} from 'react-accessible-accordion';

function Contactsindex() {
  const[activeitem,setactiveitem]=useState()
  console.log(activeitem)
  const data=[
    {
     id:1,
     title:"Germany Office",
     list:["575 Crescent Ave. Quakertown, PA 18951","+432 533 12 523","info@domain.com","Mon - Fri: 9am - 6pm"]
    },
    {
     id:2,
     title:"Slovakia Office",
     list:["575 Crescent Ave. Quakertown, PA 18951","+432 533 12 523","info@domain.com","Mon - Fri: 9am - 6pm"]
    },
    {
     id:3,
     title:"Lithuania Office",
     list:["575 Crescent Ave. Quakertown, PA 18951","+432 533 12 523","info@domain.com","Mon - Fri: 9am - 6pm"]
    }



  ]

  return (
     <section>
       <Container>
           <BreadCrumb label="Contacts" rooturl="/" rootlabel="Home"/>
            <SectionHeading className="mt-[125px] mb-[42px]" text="Fill up a Form"/>
            <form action="">
             <div className='mb-[30px] flex flex-col gap-[16px]'>
                    <div className='w-[780px] h-[68px] pb-4 border-b border-b-[#D8D8D8]'>
                      <label className='text-[#262626] font-bold  mb-[10px] text-base'>Name</label>
                      <Input className='flex text-[#767676] outline-0 text-[14px] font-dmSans w-[90%] mt-[10px]' type="text" placeholder="Your name here"/>
                    </div>
                    <div className='w-[780px] h-[68px] pb-4 border-b border-b-[#D8D8D8]'>
                      <label className='text-[#262626] mb-[10px] font-bold text-base'>Your email here</label>
                      <Input className='flex outline-0 text-[#767676] text-[14px] font-dmSans w-[90%] mt-[10px]' type="email" placeholder="Email"/>
                    </div>
                    <div className='w-[780px] h-[138px] pb-4 border-b border-b-[#D8D8D8]'>
                      <label className='text-[#262626] mb-[10px] font-bold text-base'>Message here</label>
                       <textarea className="flex outline-0 text-[#767676] w-[9n0%] h-full text-[14px] font-dmSans w-[90%] mt-[10px]" placeholder='Your message here'/>
                    </div>
             </div>
            <Primarybtn text="Post" className='py-4 pl-[83px] pr-[77px] mb-[140px]'/>
          </form>
        <div className='relative'>
          <Img src={map} alt="img" className="bg-cover bg-no-repeat bg-center mb-[140px]" />
           <div className='w-[451px]  bg-white absolute left-10 top-1/2 -translate-y-1/2'>
              
                   <Accordion>
                      {data.map((item) => (
                      <AccordionItem key={item.id}>
                        <AccordionItemHeading onClick={()=>setactiveitem(item.id)} className=' border-b  border-b-[#F0F0F0] '>
                       
                         <AccordionItemButton  className='text-[#262626] capitalize flex justify-between pr-[31px] pl-[20px] items-center text-[16px] py-[30px]   font-bold font-dmSans '>
                            {item.title}
                            {activeitem == item.id?
                            <HiMiniMinusSmall />:
                             <BsPlus />
                            }
                          </AccordionItemButton>
                           </AccordionItemHeading>
                        <AccordionItemPanel>
                        <ul className='flex flex-col gap-[11px] mt-[20px] mb-[20px]'>
                              {item?.list.map((listitem,listindex)=>(
                                <li className='text-[#767676] text-[16px] capitalize   text-[16px]  pl-[20px] font-normal font-dmSans  ' key ={listindex}>{listitem}</li>
                              ))
                            }
                        </ul>
                        </AccordionItemPanel>
                     </AccordionItem>
                    ))}
                 </Accordion>
           </div>
        </div>
       </Container>
     </section>
  )
}

export default Contactsindex
                          
                      



                       
