import React, { useState } from 'react'
import Container from '../../Components/common/Container'
import BreadCrumb from '../../Components/common/BreadCrumb'
import { IoCloseSharp } from "react-icons/io5";
import { cartdata } from '../../dummyData/cartdata'
import Img from '../../Components/ui/Img'
import Primarybtn from '../../Components/ui/Primarybtn';


const CartIndex = () => {
const deletitem = (id) => {
  const updatedCart = [...cart];

  const index = updatedCart.findIndex((item) => item.id === id);

  if (index !== -1) {
    updatedCart.splice(index, 1);
  }

  setCart(updatedCart);
};

const [cart, setCart] = useState(cartdata);


const increment = (id) => {
  setCart(
    cart.map((item) => {
      if (item.id === id) {
        return {
          ...item,
          quantity: item.quantity + 1
        };
      }
      return item;
    })
  );
};
 const decrement = (id) => {
  setCart(
    cart.map((item) => {
      if (item.id === id) {
        return {
          ...item,
          quantity: Math.max(1, item.quantity - 1)
        };
      }
      return item;
    })
  );
};

  return (
    <section>
        <Container>
            <BreadCrumb label="Cart" rooturl="/" rootlabel="Home"/>
             <div className='mt-[136px] border border-[#F5F7F7] mb-[54px]'>
               <div className='bg-[#F5F5F3] w-full h-[89px] grid grid-cols-4 pl-[20px] items-center text-base font-bold text-[#262626] font-dmSans'>
                 <span>Product</span>
                 <span>Price</span>
                 <span>Quantity</span>
                 <span>Total</span>
               </div>
              {
                cart.map((item,index)=>(
                   <div className='grid grid-cols-4 pl-[20px] items-center w-full h-[160px] border-b border-b-[#F5F7F7] ' key={index}>
                  <div className='flex items-center gap-[40px]'>
                    <IoCloseSharp onClick={() => deletitem(item.id)} />
                    <div className='w-25 aspect-16/16 bg-red-800'><Img src={item.image} alt="img"/></div>
                    <div><h5 className='text-base font-bold text-[#262626] font-dmSans capitalize'>{item.name}</h5></div>
                  </div>
                  <div><span className='text-[20px] font-bold text-[#262626] font-dmSans'>${item.price}</span></div>
                  <div>
                    <div className='h-[36px] w-[139px] border border-[#F0F0F0] px-[21px] inline-flex justify-between items-center text-base font-bold font-dmSans text-[#767676]'>
                    <button onClick={() => decrement(item.id)}>
                      -
                    </button>

                    <span>{item.quantity}</span>

                    <button onClick={() => increment(item.id)}>
                      +
                    </button>

                    </div>
                  </div>
                 <div><span className='text-[20px] font-bold text-[#262626] font-dmSans'>${item.quantity * item.price}</span></div>
               </div>
                ))
              }
              <div className='flex justify-between items-center px-5 py-5'>
                <div className='flex gap-[23px] items-center'>
                  <div className='w-[255px] h-[50px] border border-[#EAEAEA] py-2.5  px-5'>
                    <select className=" font-dmSans  text-base font-normal text-[#767676] outline-0 border-transparent uppercase w-[210px] h-full">
                         <option value="">size</option>
                    </select>     
                  </div>
                  <div className='font-bold text-[#262626] text-[14px] font-dnSans capitalize'><h5>Apply coupon</h5></div>
                </div>
                <div>
                 <button className='font-bold text-[#262626] text-[14px] font-dnSans capitalize' 
                  onClick={() => setCart([])}>
                   Update cart
                 </button>
                </div>
              </div>
              

                
             </div>
             <div >
                <div className='mb-[24px] text-end'> <h4 className='font-bold font-dmSans text-[20px] text-[#262626]'>Cart totals</h4></div>
               <div className=' flex flex-col items-end'>
                 <div className='grid grid-cols-2 h-[54px] w-[644px] '>
                   <div className='border border border-[#F0F0F0] py-[15px] px-[20px] '><h5 className='font-bold text-base text-[#262626] font-dmSans capitalize'>Subtotal</h5></div>
                   <div className='border border border-l-0 border-[#F0F0F0] py-[15px] px-[20px]'><span className='text-[#767676] font-normal font-dmSans text-base'>389.99 $</span></div>
                 </div>
                 <div className='grid grid-cols-2 h-[54px] w-[644px] '>
                   <div className='border border border-[#F0F0F0] py-[15px] px-[20px]'><h5 className='font-bold text-base text-[#262626] font-dmSans capitalize'>Total</h5></div>
                  <div className='border border border-l-0 border-[#F0F0F0] py-[15px] px-[20px]'><span className='text-[#262626] font-normal font-dmSans text-base'>389.99 $</span></div>
                 </div>
               </div>
               <div className='text-end'><Primarybtn text="Proceed to Checkout" className="py-[18px] px-[27px] mt-[30px] mb-[140px]"/></div>
             </div>
        </Container>
    </section>
  )
}

export default CartIndex