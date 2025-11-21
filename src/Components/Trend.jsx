import { CContainer,CModal, CModalHeader, CModalBody } from '@coreui/react'
import './HomeTrend.scss';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { mockData, modalContentInfo } from './TrendComponent';
const Trend = () => {
   const [visible, setVisible] = useState(false);
   const [selectedItem, setSelectedItem] = useState(null)
   var settings = {
    dots: true,
    infinite: true,
    className: "center",
    centerMode: true,
    centerPadding: "50px",
    speed: 500,
    slidesToShow: 5,
    slidesToScroll: 1,
    initialSlide: 0,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
          infinite: true,
          dots: true
        }
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          initialSlide: 1
        }
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      }
    ]
  };
 
  const openModal = (itemId) => {
     const selecedContent = modalContentInfo.find((item)=> item.id === itemId);
     setSelectedItem(selecedContent);
     setVisible(true);
  }
  return (
     <section className='-mt-6 pb-[50px] relative z-20 trend'>
         <CContainer>
               <h2>Trending Now</h2>
        <Slider {...settings}>
          {mockData.map((item)=>(
            <div key={item.id} className='m-3 cursor-pointer' onClick={()=> openModal(item.id)}>
             <div className='trend_box mr-[35px]'>
               <img src={item.img} alt="" />
               <h3>{item.id}</h3>
          </div>
        </div> 
          ))}
      </Slider>    
         </CContainer>
         {/* modal start here */}
         <CModal
            alignment="center"
            scrollable
            visible={visible}
            onClose={() => setVisible(false)}
            aria-labelledby="VerticallyCenteredScrollableExample2"
               >
                 <CModalHeader>      
                  </CModalHeader>
                   <CModalBody>
                    {selectedItem ? (
                             <div>
                              <div className='relative body_img'>
                                   <img src={selectedItem.img1} alt="" className='w-full h-[300px] object-cover'/>
                                   <img src={selectedItem.imgtext} alt="" className='w-[75%] h-[150px] object-contain absolute top-[65%] left-[5%] z-20'/>
                               </div>
                               <div className='px-[25px] pb-[30px]'>
                                <ul className='flex pt-[60px] m-0 px-0 pb-0'>
                                   {selectedItem.links.map((link, ind)=>(
                                      <li key={ind} className='p-1' style={{background: "rgb(65, 65, 65)", color: "#fff", borderRadius: "5px",marginRight: "5px"}}>{link.text}</li>
                                   ))}
                               </ul>
                               <p className='pt-[30px] text-white'>
                                   {selectedItem.para}
                               </p>
                               {selectedItem.button.map((btn, ind)=> (
                                  <button key={ind} className='bg-red-700 text-white py-[10px] px-[28px]' style={{borderRadius: "5px", marginTop: "30px"}}><Link style={{textDecoration: "none"}} to={btn.to} class="text-white">{btn.text}</Link> </button>
                               ))}
                               </div>
                              </div>
                    ): null}
                  </CModalBody>
               </CModal>
     </section>
  )
}

export default Trend;