import { CContainer, CModal, CModalHeader, CModalBody } from "@coreui/react";
import './homebanner.scss';
import React, { useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { mockData, modalContentInfo } from "./TrendData";
import ButtonComponents from "./ButtonComponents";
const Trend = () => {
    const [visible, setVisible] = useState(false)
    const [selectItem, setSelectItem] = useState(null);
    var settings = {
    dots: true,
    speed: 500,
    slidesToShow: 5,
    slidesToScroll: 1,
    autoplay: true,
    autoplayTimeout: 3000,
    className: "center",
    centerMode: true,
    infinite: true,
    centerPadding: "50px",
    initialSlide: 0,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: true,
          dots: true
        }
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          initialSlide: 2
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
//   modal content info
const openModal = (itemId) => {
    const selectedContent = modalContentInfo.find((item)=> item.id === itemId);
    setSelectItem(selectedContent);
    setVisible(true);   
}
    return (
        <section className="relative z-50 -mt-6 pb-[10px] trend">
            <CContainer>
                  <h2>Trending Now</h2>
                  <Slider {...settings}>
                       {mockData.map((item)=>(
                           <div key={item.id} className="m-3 cursor-pointer" onClick={()=> openModal(item.id)}>
                               <div className="trend-box mr-[35px]">
                                    <img src={item.img} alt="" />
                                    <h3>{item.id}</h3>
                               </div>
                           </div>
                       ))}
                  </Slider>
            </CContainer>
            {/* modal content */}
             <CModal
                alignment="center"
                scrollable
                visible={visible}
                onClose={() => setVisible(false)}
                aria-labelledby="VerticallyCenteredExample"
            >
               <CModalHeader>
              </CModalHeader>
              {/* body */}
                 <CModalBody>
                      {selectItem ? (
                          <div>
                             <div className="relative body-img">
                                <img src={selectItem.img1} alt="" className="w-full h-[300px] object-cover" />  
                                <img src={selectItem.imgtext} alt="" className="w-[75%] h-[150px] absolute bottom-0 left-[25px] z-50 object-contain"/>
                             </div>
                             <div className="px-[35px] mt-[20px] mb-[50px]">
                                 <ul className="flex gap-2 mt-[25px] m-0 p-0">
                                    {selectItem.links.map((link)=>(
                                        <li key={link.id} className="p-2 rounded-[10px]" style={{backgroundColor: "rgba(0,0,0,0.5)", color: "#fff"}}>
                                           <span>{link.text}</span>
                                        </li>
                                    ))}
                                 </ul>
                                 <p className="text-white pt-[25px] mb-[25px]" style={{marginBottom: "20px"}}>{selectItem.para}</p>
                                  {selectItem.buttons.map((btn)=> (
                                     <ButtonComponents key={btn} text={btn.text} className="bg-red-700 text-white"/>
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