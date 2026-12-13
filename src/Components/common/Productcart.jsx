import React from 'react'
import Img from '../../Components/ui/Img'
import product1 from '../../assets/product1.jpg'
import { FaHeart, FaShoppingCart } from 'react-icons/fa'
import { FaCodeCompare } from 'react-icons/fa6'


function Productcart({ image, isNew, discount, name, catagory, price }) {
  return (
    <section>
       
        <div>
         <div className='w-full aspect-[16/16] bg-red-700 relative shadow overflow-hidden group'>
           <Img src={image}  alt="img" className=" h-full w-full object-cover"/>
            {
              isNew &&
               <span className='pt-[9px] pr-[30px] pb-[8px] pl-[32px] bg-[#262626] capitalize text-[#ffffff] text-sm font-normal font-dmSans inline-block absolute top-[20px] left-[20px]'>New</span>
            }
            {
              discount &&
               <span className='pt-[9px] pr-[30px] pb-[8px] pl-[32px] bg-[#262626] capitalize text-[#ffffff] text-sm font-normal font-dmSans inline-block absolute top-[20px] left-[20px]'>{discount}%</span>
            }
           <div className='bg-white absolute bottom-0 left-0 w-full px-[25px] py-[26px] translate-y-full group-hover:translate-y-0 transition-all duration-300'>
             <div className='flex flex-col gap-[21px]'>
              <div className='flex justify-end items-center gap-4'>
                 <span className='text-base font-medium text-[#767676] transition-all duration-300
                 hover:text-[#262626] hover:font-bold  font-dmSans cursor-pointer capitalize'>Add to Wish List </span>
                <FaHeart/>
              </div>
                  <div className='flex justify-end items-center gap-4'>
                 <span className='text-base font-medium text-[#767676] transition-all duration-300
                 hover:text-[#262626] hover:font-bold  font-dmSans cursor-pointer capitalize'>Compare </span>
                <FaCodeCompare />
              </div>
                  <div className='flex justify-end items-center gap-4'>
                 <span className='text-base font-medium text-[#767676]transition-all duration-300
                 hover:text-[#262626] hover:font-bold  font-dmSans cursor-pointer capitalize'>Add to Cart </span>
               <FaShoppingCart />
              </div>
             </div>
           </div>
         </div>
         <div className='flex justify-between items-center mt-[24px]'>
           <h4 className='text-[20px] font-bold font-dmSans capitalize text-[#262626]'>{name}</h4>
           <span className='text-base font-normal text-[#767676] font-dmSans '>${price}</span>
         </div>
          <div className='mt-[15px]'>
            <span className='text-base font-normal text-[#767676] font-dmSans  capitalize'>{catagory}</span>
          </div>
         </div>
         
       
    </section>
  )
}

export default Productcart