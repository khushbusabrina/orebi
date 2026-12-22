import React, { useState } from 'react'
import Container from '../../Components/common/Container'
import BreadCrumb from '../../Components/common/BreadCrumb'
import { MdGridView, MdViewList } from "react-icons/md";
import { IoGridSharp } from "react-icons/io5";


import {
    Accordion,
    AccordionItem,
    AccordionItemButton,
    AccordionItemHeading,
    AccordionItemPanel,
} from 'react-accessible-accordion';
import { BsPlus } from 'react-icons/bs';
import { HiMiniMinusSmall } from 'react-icons/hi2';
import { FaCaretDown } from 'react-icons/fa6';
import { productdata } from '../../dummyData/productdata';
import Productcard from '../../Components/common/Productcard';

function Shopindex() {
  const [gridview, setgridview] = useState(true)

    const[activeitem,setactiveitem]=useState()
    console.log(activeitem)
    const data=[
      {
       id:1,
       title:"Category 1",
       list:["575 Crescent Ave. Quakertown, PA 18951","+432 533 12 523","info@domain.com","Mon - Fri: 9am - 6pm"]
      },
      {
       id:2,
       title:"Category 2",
       list:["575 Crescent Ave. Quakertown, PA 18951","+432 533 12 523","info@domain.com","Mon - Fri: 9am - 6pm"]
      },
      {
       id:3,
       title:"Category 3",
       list:["575 Crescent Ave. Quakertown, PA 18951","+432 533 12 523","info@domain.com","Mon - Fri: 9am - 6pm"]
      },
      {
       id:4,
       title:"Category 4",
       list:["575 Crescent Ave. Quakertown, PA 18951","+432 533 12 523","info@domain.com","Mon - Fri: 9am - 6pm"]
      },
      {
       id:5,
       title:"Category 5",
       list:["575 Crescent Ave. Quakertown, PA 18951","+432 533 12 523","info@domain.com","Mon - Fri: 9am - 6pm"]
      }
  
  
  
    ]
     const branddata=[
      {
       id:1,
       title:"Brand 1",
       list:["575 Crescent Ave. Quakertown, PA 18951","+432 533 12 523","info@domain.com","Mon - Fri: 9am - 6pm"]
      },
      {
       id:2,
       title:"Brand 2",
       list:["575 Crescent Ave. Quakertown, PA 18951","+432 533 12 523","info@domain.com","Mon - Fri: 9am - 6pm"]
      },
      {
       id:3,
       title:"Brand 3",
       list:["575 Crescent Ave. Quakertown, PA 18951","+432 533 12 523","info@domain.com","Mon - Fri: 9am - 6pm"]
      },
      {
       id:4,
       title:"Brand 4",
       list:["575 Crescent Ave. Quakertown, PA 18951","+432 533 12 523","info@domain.com","Mon - Fri: 9am - 6pm"]
      },
      {
       id:5,
       title:"Brand 5",
       list:["575 Crescent Ave. Quakertown, PA 18951","+432 533 12 523","info@domain.com","Mon - Fri: 9am - 6pm"]
      }
  
  
  
    ]
   const colordata=[
      {
       id:1,
       title:"Color 1",
       list:["575 Crescent Ave. Quakertown, PA 18951","+432 533 12 523","info@domain.com","Mon - Fri: 9am - 6pm"]
      },
      {
       id:2,
       title:"Color 2",
       list:["575 Crescent Ave. Quakertown, PA 18951","+432 533 12 523","info@domain.com","Mon - Fri: 9am - 6pm"]
      },
      {
       id:3,
       title:"Color 3",
       list:["575 Crescent Ave. Quakertown, PA 18951","+432 533 12 523","info@domain.com","Mon - Fri: 9am - 6pm"]
      },
      {
       id:4,
       title:"Color 4",
       list:["575 Crescent Ave. Quakertown, PA 18951","+432 533 12 523","info@domain.com","Mon - Fri: 9am - 6pm"]
      },
      {
       id:5,
       title:"Color 5",
       list:["575 Crescent Ave. Quakertown, PA 18951","+432 533 12 523","info@domain.com","Mon - Fri: 9am - 6pm"]
      }
  
  
  
    ]
    const pricedata=[
      {
       id:1,
       title:"$0.00 - $9.99",
       list:["575 Crescent Ave. Quakertown, PA 18951","+432 533 12 523","info@domain.com","Mon - Fri: 9am - 6pm"]
      },
      {
       id:2,
       title:"$10.00 - $19.99",
       list:["575 Crescent Ave. Quakertown, PA 18951","+432 533 12 523","info@domain.com","Mon - Fri: 9am - 6pm"]
      },
      {
       id:3,
       title:"$20.00 - $29.99",
       list:["575 Crescent Ave. Quakertown, PA 18951","+432 533 12 523","info@domain.com","Mon - Fri: 9am - 6pm"]
      },
      {
       id:4,
       title:"$30.00 - $39.99",
       list:["575 Crescent Ave. Quakertown, PA 18951","+432 533 12 523","info@domain.com","Mon - Fri: 9am - 6pm"]
      },
      {
       id:5,
       title:"$40.00 - $69.99",
       list:["575 Crescent Ave. Quakertown, PA 18951","+432 533 12 523","info@domain.com","Mon - Fri: 9am - 6pm"]
      }
  
  
  
    ]
  
  
  return (
    <section>
       <Container>
         <BreadCrumb label="Products" rooturl="/" rootlabel="Home"/>
          <div className='mt-[130px]'>
            <div className='grid grid-cols-[372px_auto] gap-10'>
              <div className=''>
                  <div className='h-[396px] mb-[53px]'>
                    <h4 className='text-[20px] mb-[35px] font-bold text-[#262626] font-dmSans '>Shop by Category</h4>
                        <Accordion allowZeroExpanded>
                    {data.map((item) => (
                        <AccordionItem key={item.id} className='border-b  border-b-[#F0F0F0]'>
                          <AccordionItemHeading onClick={()=>setactiveitem(item.id)} >
                                                
                               <AccordionItemButton  className='text-[#767676] capitalize flex justify-between   items-center text-[16px] py-[20px]   font-normal font-dmSans '>
                                     {item.title}
                                         {activeitem == item.id?
                                            <HiMiniMinusSmall />:
                                            <BsPlus />
                                                     }
                                  </AccordionItemButton>
                            </AccordionItemHeading>
                              <AccordionItemPanel>
                              <ul className='flex flex-col gap-[11px] my-[20px] mb-[20px]'>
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


                  <div className='h-[396px] mb-[53px]'>
                    <h4 className='text-[20px] mb-[35px] font-bold text-[#262626] font-dmSans '>Shop by Color</h4>
                        <Accordion allowZeroExpanded>
                    {branddata.map((item) => (
                        <AccordionItem key={item.id} className='border-b  border-b-[#F0F0F0]'>
                          <AccordionItemHeading onClick={()=>setactiveitem(item.id)} >
                                                
                               <AccordionItemButton  className='text-[#767676] capitalize flex justify-between   items-center text-[16px] py-[20px]   font-normal font-dmSans '>
                                     {item.title}
                                         {activeitem == item.id?
                                            <HiMiniMinusSmall />:
                                            <BsPlus />
                                                     }
                                  </AccordionItemButton>
                            </AccordionItemHeading>
                              <AccordionItemPanel>
                              <ul className='flex flex-col gap-[11px] my-[20px] mb-[20px]'>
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

                  <div className='h-[396px] mb-[53px]'>
                    <h4 className='text-[20px] mb-[35px] font-bold text-[#262626] font-dmSans '>Shop by Brand</h4>
                        <Accordion allowZeroExpanded>
                    {colordata.map((item) => (
                        <AccordionItem key={item.id} className='border-b  border-b-[#F0F0F0]'>
                          <AccordionItemHeading onClick={()=>setactiveitem(item.id)} >
                                                
                               <AccordionItemButton  className='text-[#767676] capitalize flex justify-between   items-center text-[16px] py-[20px]   font-normal font-dmSans '>
                                     {item.title}
                                         {activeitem == item.id?
                                            <HiMiniMinusSmall />:
                                            <BsPlus />
                                                     }
                                  </AccordionItemButton>
                            </AccordionItemHeading>
                              <AccordionItemPanel>
                              <ul className='flex flex-col gap-[11px] my-[20px] mb-[20px]'>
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

                  <div className='h-[396px] mb-[53px]'>
                    <h4 className='text-[20px] mb-[35px] font-bold text-[#262626] font-dmSans '>Shop by Price</h4>
                        <Accordion allowZeroExpanded>
                    {pricedata.map((item) => (
                        <AccordionItem key={item.id} className='border-b  border-b-[#F0F0F0]'>
                          <AccordionItemHeading onClick={()=>setactiveitem(item.id)} >
                                                
                               <AccordionItemButton  className='text-[#767676] capitalize flex justify-between   items-center text-[16px] py-[20px]   font-normal font-dmSans '>
                                     {item.title}
                                         {activeitem == item.id?
                                            <HiMiniMinusSmall />:
                                            <BsPlus />
                                                     }
                                  </AccordionItemButton>
                            </AccordionItemHeading>
                              <AccordionItemPanel>
                              <ul className='flex flex-col gap-[11px] my-[20px] mb-[20px]'>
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
              <div>
                   <div className=' grid grid-cols-[92px_549px] gap-[549px] mb-[60px]'>
                 <div className='grid grid-cols-[36px_36px] gap-5'>
                  <button
                    onClick={() => setgridview(true)}
                    className={`${gridview ? "bg-black" : "bg-white border border-[#F0F0F0]"} h-9 w-9 flex items-center justify-center`}
                   >
                       <IoGridSharp className={`text-[20px] ${gridview ? "text-white" : "text-[#737373]"}`} />
                   </button>
                   <button
                    onClick={() => setgridview(false)}
                    className={`${!gridview ? "bg-black" : "bg-white border border-[#F0F0F0]"} h-9 w-9 flex items-center   justify-center`}
                  >
                    <MdViewList className={`text-[22px] ${!gridview ? "text-white" : "text-[#737373]"}`} />
                  </button>

                 </div>
                 <div className='grid grid-cols-[310px_199px] gap-10  '>
                    <div className='flex gap-4.5 h-9 items-center '>
                      <div className=''><span className='text-sm font-normal text-[#767676] font-dmSans '>
                        Sort by:</span></div>
                      <div className='flex border border-[#F0F0F0] items-center gap-[120px] pl-[21px] pr-[15px]  px-[21px] py-[3px]'><span className='text-base font-normal text-[#767676] font-dmSans '>Featured</span><FaCaretDown /></div>
                    </div> 
                    <div className='flex gap-4.5 h-9 items-center '>
                      <div className=''><span className='text-sm font-normal text-[#767676] font-dmSans '>Show:</span></div>
                      <div className='flex border border-[#F0F0F0] items-center gap-[98px] pl-[21px] pr-[15px]  px-[21px] py-[3px]'><span className='text-base font-normal text-[#767676] font-dmSans '>36</span><FaCaretDown /></div>
                    </div> 
                 </div>
                   </div> 
                   <div>
                    <div className={`grid gap-10 ${
                         gridview
                           ? "grid-cols-3"
                           : "grid-cols-1"
                       }`}>
                {
                     productdata.map((item,index)=>(
                         <Productcard key={index} name={item. name} price={item.price} image={item.image} catagory={item.catagory} isNew={item.isNew} discount={item.discount} />
                        
                     )

                    )

                }
            </div>
                   </div>
               
              </div>
            </div> 
          </div>

       </Container>
    </section>
   
  )
}

export default Shopindex