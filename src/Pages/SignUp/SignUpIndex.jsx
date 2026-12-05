import React from 'react'
import Container from '../../Components/common/Container'
import Breadcrumb from '../../Components/common/BreadCrumb'
import Paragraph from '../../Components/ui/Paragraph'
import Line from '../../Components/common/Line'
import SectionHeading from '../../Components/common/SectionHeading'
import Input from '../../Components/ui/Input'
import Primarybtn from '../../Components/ui/Primarybtn'

function SignUpIndex() {
  return (
    <section>
        <Container>
           <Breadcrumb  label="Sign up" rooturl="/" rootlabel="Home"/>
           <Paragraph className="max-w-[644px] mt-[127px] mb-[62px]" text="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the."/>
           <Line className="mb-[57.5px]"/>

           <form action="post">
              <SectionHeading className="mb-[42px]" text="Your Personal Details"/>
                <div className='flex gap-[39px] mb-[24px]'>
                    <div className='w-[508px] h-16 pb-4 border-b border-b-[#D8D8D8]'>
                      <label className='text-[#262626] font-bold text-base'>First Name</label>
                      <Input className='flex text-[#767676] outline-0 text-[14px] font-dmSans w-[70%] mt-[10px]' type="text" placeholder="First Name"/>
                    </div>
                    <div className='w-[508px] h-16 pb-4 border-b border-b-[#D8D8D8]'>
                      <label className='text-[#262626] font-bold text-base'>Last Name</label>
                      <Input className='flex outline-0 text-[#767676] text-[14px] font-dmSans w-[70%] mt-[10px]' type="text" placeholder="Last Name"/>
                    </div>
                </div>
                <div className='flex gap-[39px] mb-[69px]'>
                    <div className='w-[508px] h-16 pb-4 border-b border-b-[#D8D8D8]'>
                      <label className='text-[#262626] font-bold text-base'>Email address</label>
                      <Input className='flex outline-0 text-[#767676] text-[14px] font-dmSans w-[70%] mt-[10px]' type="email" placeholder="company@domain.com"/>
                    </div>
                    <div className='w-[508px] h-16 pb-4 border-b border-b-[#D8D8D8]'>
                      <label className='text-[#262626] font-bold text-base'>Telephone</label>
                      <Input className='flex outline-0 text-[#767676] text-[14px] font-dmSans w-[70%] mt-[10px]' type="number" placeholder="Your phone number"/>
                    </div>
                </div>
                <Line className="mb-[59px]"/>

                <SectionHeading className="mb-[42px]" text="New Customer"/>
                <div className='flex gap-[39px] mb-[24px]'>
                    <div className='w-[508px] h-16 pb-4 border-b border-b-[#D8D8D8]'>
                      <label className='text-[#262626] font-bold text-base'>Address 1</label>
                      <Input className='flex text-[#767676] outline-0 text-[14px] font-dmSans w-[70%] mt-[10px]' type="text" placeholder="4279 Zboncak Port Suite 6212"/>
                    </div>
                    <div className='w-[508px] h-16 pb-4 border-b border-b-[#D8D8D8]'>
                      <label className='text-[#262626] font-bold text-base'>Address 2</label>
                      <Input className='flex outline-0 text-[#767676] text-[14px] font-dmSans w-[70%] mt-[10px]' type="text" placeholder="—"/>
                    </div>
                </div>
                <div className='flex gap-[39px] mb-[24px]'>
                    <div className='w-[508px] h-16 pb-4 border-b border-b-[#D8D8D8]'>
                      <label className='text-[#262626] font-bold text-base'>City</label>
                      <Input className='flex outline-0 text-[#767676] text-[14px] font-dmSans w-[70%] mt-[10px]' type="text" placeholder="Your city"/>
                    </div>
                    <div className='w-[508px] h-16 pb-4 border-b border-b-[#D8D8D8]'>
                      <label className='text-[#262626] font-bold text-base'>Post Code</label>
                      <Input className='flex outline-0 text-[#767676] text-[14px] font-dmSans w-[70%] mt-[10px]' type="number" placeholder="05228"/>
                    </div>
                </div>
                <div className='flex gap-[39px] mb-[69px]'>
                    <div className='w-[508px] h-16 pb-4 border-b flex flex-col border-b-[#D8D8D8]'>
                      <label className='text-[#262626] font-bold text-base'>Division</label>
                       <select className="outline-0 text-[#767676] text-[14px] font-dmSans mt-2">
                         <option value="">Please select</option>
                         <option value="dhaka">Dhaka</option>
                         <option value="mymensingh">Mymensingh</option>
                         <option value="chattogram">Chattogram</option>
                         <option value="khulna">Khulna</option>
                         <option value="sylhet">Sylhet</option>
                         <option value="barishal">Barishal</option>
                         <option value="rangpur">Rangpur</option>
                         <option value="rajshahi">Rajshahi</option>
                       </select>


                    </div>
                    <div className='w-[508px] flex flex-col h-16 pb-4 border-b border-b-[#D8D8D8]'>
                      <label className='text-[#262626] font-bold text-base'>District</label>
                      <select className="outline-0 text-[#767676] text-[14px] font-dmSans mt-2">
                          <option value=""> Please Select </option>
               
                          {/* Dhaka Division */}
                          <option value="dhaka">Dhaka</option>
                          <option value="faridpur">Faridpur</option>
                          <option value="gazipur">Gazipur</option>
                          <option value="gopalganj">Gopalganj</option>
                          <option value="kishoreganj">Kishoreganj</option>
                          <option value="madaripur">Madaripur</option>
                          <option value="manikganj">Manikganj</option>
                          <option value="munshiganj">Munshiganj</option>
                          <option value="narayanganj">Narayanganj</option>
                          <option value="narsingdi">Narsingdi</option>
                          <option value="rajbari">Rajbari</option>
                          <option value="shariatpur">Shariatpur</option>
                          <option value="tangail">Tangail</option>
                          
                          {/* Mymensingh Division */}
                          <option value="mymensingh">Mymensingh</option>
                          <option value="jamalpur">Jamalpur</option>
                          <option value="netrokona">Netrokona</option>
                          <option value="sherpur">Sherpur</option>
                          
                          {/* Chattogram Division */}
                          <option value="bandarban">Bandarban</option>
                          <option value="brahmanbaria">Brahmanbaria</option>
                          <option value="chandpur">Chandpur</option>
                          <option value="chattogram">Chattogram</option>
                          <option value="cumilla">Cumilla</option>
                          <option value="coxsbazar">Cox's Bazar</option>
                          <option value="feni">Feni</option>
                          <option value="khagrachhari">Khagrachhari</option>
                          <option value="lakshmipur">Lakshmipur</option>
                          <option value="noakhali">Noakhali</option>
                          <option value="rangamati">Rangamati</option>
                          
                          {/* Khulna Division */}
                          <option value="bagerhat">Bagerhat</option>
                          <option value="chuadanga">Chuadanga</option>
                          <option value="jashore">Jashore</option>
                          <option value="jhenaidah">Jhenaidah</option>
                          <option value="khulna">Khulna</option>
                          <option value="kushtia">Kushtia</option>
                          <option value="magura">Magura</option>
                          <option value="meherpur">Meherpur</option>
                          <option value="narail">Narail</option>
                          <option value="satkhira">Satkhira</option>
                          
                          {/* Sylhet Division */}
                          <option value="habiganj">Habiganj</option>
                          <option value="moulvibazar">Moulvibazar</option>
                          <option value="sunamganj">Sunamganj</option>
                          <option value="sylhet">Sylhet</option>
                          
                          {/* Barishal Division */}
                          <option value="barguna">Barguna</option>
                          <option value="barishal">Barishal</option>
                          <option value="bhola">Bhola</option>
                          <option value="jhalokati">Jhalokati</option>
                          <option value="patuakhali">Patuakhali</option>
                          <option value="pirojpur">Pirojpur</option>
                          
                          {/* Rangpur Division */}
                          <option value="dinajpur">Dinajpur</option>
                          <option value="gaibandha">Gaibandha</option>
                          <option value="kurigram">Kurigram</option>
                          <option value="lalmonirhat">Lalmonirhat</option>
                          <option value="nilphamari">Nilphamari</option>
                          <option value="panchagarh">Panchagarh</option>
                          <option value="rangpur">Rangpur</option>
                          <option value="thakurgaon">Thakurgaon</option>
                          
                          {/* Rajshahi Division */}
                          <option value="bogura">Bogura</option>
                          <option value="joypurhat">Joypurhat</option>
                          <option value="naogaon">Naogaon</option>
                          <option value="natore">Natore</option>
                          <option value="chapainawabganj">Chapainawabganj</option>
                          <option value="pabna">Pabna</option>
                          <option value="rajshahi">Rajshahi</option>
                          <option value="sirajganj">Sirajganj</option>
                </select>
                </div>
                </div>
                <Line className="mb-[58px]"/>
                <SectionHeading className="mb-[42px]" text="Your Password"/>
                <div className='flex gap-[39px] mb-[70px]'>
                    <div className='w-[508px] h-16 pb-4 border-b border-b-[#D8D8D8]'>
                      <label className='text-[#262626] font-bold text-base'>Password</label>
                      <Input className='flex text-[#767676] outline-0 text-[14px] font-dmSans w-[70%] mt-[10px]' type="password" placeholder="Password"/>
                    </div>
                    <div className='w-[508px] h-16 pb-4 border-b border-b-[#D8D8D8]'>
                      <label className='text-[#262626] font-bold text-base'>Repeat Password</label>
                      <Input className='flex outline-0 text-[#767676] text-[14px] font-dmSans w-[70%] mt-[10px]' type="password" placeholder="Repeat Password"/>
                    </div>
                </div>
                <Line className="mb-[66px]"/>
                <div>
                  <label className="flex items-center text-[#767676] text-[14px] font-dmSans mb-[23px] gap-2">
                  <Input type="checkbox" className="accent-blue-500" />
                    I have read and agree to the Privacy Policy
                </label>
                </div>
                <div className="flex items-center gap-5 mb-[27px]">
                   <label className='text-[#767676] text-[14px] font-dmSans '>Subscribe Newsletter</label>
                   
                   <label className="flex items-center gap-2 text-[#767676] text-[14px] font-dmSans ">
                     <Input type="radio" name="newsletter" value="yes" />
                     Yes
                   </label>
                   
                   <label className="flex items-center gap-2 text-[#767676] text-[14px] font-dmSans ">
                     <Input type="radio" name="newsletter" value="no" />
                     No
                   </label>
                </div>
                <Primarybtn text="Sign up" className='py-4 pl-[83px] pr-[77px] mb-[140px]'/>

            </form>
        </Container>
    </section>
  )
}

export default SignUpIndex