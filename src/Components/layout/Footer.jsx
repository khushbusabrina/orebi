import React from 'react'
import Container from '../common/Container'
import footerlogo from '../../assets/footerlogo.png'
import Img from '../ui/Img'
import { menuData } from '../../dummyData/menuData'
import { Link } from 'react-router'
import { catagoryData } from '../../dummyData/catagoryData'
import { footerData } from '../../dummyData/footerData'
import { FaFacebookF } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import  Paragraph from "../ui/Paragraph"



function Footer() {
return (
   <footer className='bg-[#F5F5F3] pt-[55px] pb-[59px] '>
     <Container>
      <div>
       <div className='flex gap-[256px]'>
          <div className='flex gap-[145px]'>
            <div className='flex gap-[143px]'>
              <div>
                <h3 className='text-[#262626] uppercase font-dmSans font-bold text-base'>menu</h3>
                 <ul className='text-[#6D6D6D] font-normal text-sm font-dmSans capitalize flex flex-col gap-[6px] mt-[17px]'>
                    {
                      menuData.map((item,index)=>(
                              <li key={index}>
                               <Link  to={item.url}>
                                   {item.label}
                               </Link>
                              </li>
                            ))
                      }
                 </ul>
              </div>
              <div>
                <h3 className='text-[#262626] uppercase font-dmSans font-bold text-base'>shop</h3>
                 <ul className='text-[#6D6D6D] font-normal text-sm font-dmSans capitalize flex flex-col gap-[6px] mt-[17px]'>
                    {
                      catagoryData.map((item,index)=>(
                              <li key={index}>
                               <Link  to={item.url}>
                                   {item.label}
                               </Link>
                              </li>
                            ))
                      }
                 </ul>
              </div>
              <div>
                <h3 className='text-[#262626] uppercase font-dmSans font-bold text-base'>help</h3>
                <ul className='text-[#6D6D6D] font-normal text-sm font-dmSans capitalize flex flex-col gap-[6px] mt-[17px]'>
                  {
                    footerData.map((item,index)=>(
                      <li key={index}>
                        <Link to ={item.url}>
                           {item.label}
                        </Link>
                      </li>

                    ))
                  }
                </ul>
              </div>
            </div>
            <div>
              <h3 className='text-[#262626] uppercase font-dmSans font-bold text-base max-w-[264px]'>(052) 611-5711  company@domain.com
              </h3>
            <address className='text-[#6D6D6D] font-normal text-sm font-dmSans capitalize flex flex-col gap-[6px] mt-[15px] not-italic'>575 Crescent Ave. Quakertown, PA 18951</address>
            </div>
          </div>
          <div><Img src={footerlogo} alt="notfound"/></div>
       </div>

       <div className='mt-[65px] flex justify-between'> 
        <div>
          <ul className='flex gap-[25.75px]'>
            <li><Link to="/"><FaFacebookF /></Link></li>
             <li><Link to="/"><FaLinkedinIn /></Link></li>
              <li><Link to="/"><FaInstagram/></Link></li>
          </ul>
        </div>
        <div>
          <p className='text-[#6D6D6D] font-normal text-sm font-dmSans'>
            2020 Orebi Minimal eCommerce Figma Template by Adveits
          </p>
        </div>
       </div>
      </div> 
     </Container>
   </footer>
  )
}

export default Footer