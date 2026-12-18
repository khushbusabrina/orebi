import React from 'react'
import Container from '../../Components/common/Container'
import SectionHeading from '../../Components/common/SectionHeading'
import { productdata } from '../../dummyData/productdata'
import Productcard from '../../Components/common/Productcard'

const Bestselllers = () => {
  return (
    <section className=' mt-[118px]'>
        <Container>
            <SectionHeading text="Our Bestsellers"/>
            <div className='mt-12 grid grid-cols-4 gap-10'>
                {
                     productdata.map((item,index)=>(
                         <Productcard key={index} name={item. name} price={item.price} image={item.image} catagory={item.catagory} isNew={item.isNew} discount={item.discount} />
                        
                     )

                    )

                }
            </div>

        </Container>
    </section>
  )
}

export default Bestselllers