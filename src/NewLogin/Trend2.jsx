import {CContainer, CModal, CModalHeader, CModalTitle, CModalBody } from "@coreui/react";
import { useContext, useState } from "react";
import { LogInContext } from "./LogInProvider";
import Slider from "react-slick";
import { mockData, TrendImg } from "./TrendInfo";
import { Link } from "react-router-dom";
import ButtonComponents from "./ButtonComponents";

const Trend2 = () => {
    const {visible, setVisible} = useContext(LogInContext);
    const [selectItem, setSelectItem] = useState(null);
    var settings = {
    dots: true,
    slidesToShow: 5,
    margin: "10px",
    className: "center",
    autoplay: true,
    speed: 500,
    centerMode: true,
    infinite: true,
    centerPadding: "60px",
    slidesToScroll: 1,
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
  const openModal = (itemIndex) => {
      const selectModal = mockData.find((item)=> item.id  === itemIndex);
       setSelectItem(selectModal);
       setVisible(true);
  }
    return (
        <section id="trend">
            <CContainer>
                 <h4 className="text-white font-bold capitalize" style={{fontSize: "26px"}}>Treding Now</h4>
                    <Slider {...settings}>
                         {TrendImg.map((img, index)=>(
                            <div key={index} onClick={()=> openModal(img.id)} className="tranImgBox cursor-pointer">
                                <div style={{marginRight: "30px"}}>
                                       <img src={img.img} alt=""/>
                                <span>{img.id}</span>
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
            aria-labelledby="VerticallyCenteredScrollableExample2"
        >
         <CModalHeader>
        </CModalHeader>
        <CModalBody>
             {selectItem ? (
                  <div className="pb-[30px]">
                     <div className="mainBox">
                         <img src={selectItem.img} alt="" className="imgOne"/>
                         <img src={selectItem.logo} alt="" className="imgTwo"/>
                     </div>
                     <ul className="flex gap-2 mx-0 px-0">
                         {selectItem.links.map((li, index)=> (
                            <li key={index} className=" inline-block">
                                 <Link to={li.to} className="text-white p-[5px] bg-gray-600" style={{borderRadius: "5px", textDecoration: "none"}}><span>{li.text}</span></Link>
                            </li>
                         )
                        )}
                     </ul>
                     <p>{selectItem.para}</p>
                     {selectItem.btnLink.map((btn, i)=> (
                        <ButtonComponents key={i} text={btn.text} to={btn.to} className="px-[35px] outline-0 mb-[30px]"/>
                     ))}
                  </div>
             ): null}
        </CModalBody>
      </CModal>
        </section>
    )
}
export default Trend2;