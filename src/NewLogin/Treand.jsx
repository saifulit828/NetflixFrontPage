import { CContainer, CModalHeader,CModal,CModalBody } from "@coreui/react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import { TreandData, TreandInfo } from "./TreandInfo";
import { useContext, useState } from "react";
import { LogInContext } from "./LogInProvider";
import { Link } from "react-router-dom";
import ButtonComponents from "./ButtonComponents";
const Treand = () => {
    const {visible, setVisible} = useContext(LogInContext);
    const [selectItem, setSelectItem] = useState(null);
     var settings = {
    dots: false,
    speed: 500,
    slidesToShow: 5,
    margin: "10px",
    slidesToScroll: 1,
    autoplay:true,
    autoplayTimeout: 3000,
    className: "center",
    centerMode: true,
    infinite: true,
    centerPadding: "60px",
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
  const openModal = (itemId) => {
      const selectedContent = TreandData.find((item)=> item.id === itemId);
      setSelectItem(selectedContent);
      setVisible(true);
  }
    return (
        <section id="trend" className="mt-[-25px]">
             <CContainer>
                   <h3 className="text-white">Trending Now</h3>
                   <Slider {...settings}>
                       {TreandInfo.map((item, index)=>(
                         <div key={index} className="cursor-pointer main-box" onClick={()=> openModal(item.id)}>
                             <div className="treand-box">
                                 <img src={item.img} alt="" />
                                 <span>{item.id}</span>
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
                <div>
                    <div className="treandBox">
                        <img src={selectItem.img} alt=""  className="img_one"/>
                        <img src={selectItem.imgtext} alt="" className="img_Two w-[390px] object-contain"/>    
                    </div> 
                    <ul className="p-0 flex gap-2 pt-[50px] pb-[20px]" style={{margin: "35px 25px 15px 25px"}}>
                        {selectItem.list.map((li)=>(
                            <li key={li} className="py-[4px] px-[5px] bg-gray-600 text-white rounded-[5px]">
                               <span>{li.text}</span>
                            </li>
                        ))}
                    </ul>
                    <p className="pl-[25px]">{selectItem.para}</p>
                    <div className="pl-[25px] pb-6 pt-3">
                        {selectItem.btnLink.map((btn)=>(
                            <ButtonComponents to={btn.to} text={btn.text} className="px-[35px]" style={{borderRadius:"5px"}}/>
                        ))}
                    </div>
                </div>
             ): null}
        </CModalBody>
      </CModal>
        </section>
    )
}
export default Treand;