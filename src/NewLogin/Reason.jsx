import { CContainer } from "@coreui/react";
import { FaqData } from "./FaqData";
import Slider from "react-slick";

const Reason = () => {
     var settings = {
    dots: true,
    infinite: false,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 4,
    initialSlide: 0,
     autoplay: true,
    autoplaySpeed: 2000,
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
          slidesToScroll: 1,
          initialSlide: 2,
          autoplay: true,
    speed: 2000,
    autoplaySpeed: 2000,
        }
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
         autoplay: true,
        speed: 2000,
        autoplaySpeed: 2000,
        }
      }
    ]
  };
    return (
        <section id="reason" style={{marginTop: "-15px"}} className="relative z-20">
            <CContainer>
                 <h2 className="font-bold capitalize mt-[-15px] text-white" style={{fontSize: "28px"}}>More reasons to join</h2>
                 <div className="lg:grid lg:grid-cols-4 lg:gap-6 grid grid-cols-2 gap-4 text-white" id="desktop">
                     {FaqData.map((item, index)=>{
                        const {title, dec, svg} = item;
                        return (
                            <div key={index} className="ReasonBox flex flex-col mt-4" >
                                <div>
                                   <h5>{title}</h5>
                                  <p>{dec}</p>
                                </div>
                                  <div  className="flex justify-end items-end" style={{alignItems: "center"}}>
                                      <span>{svg}</span>
                                  </div>
                            </div>
                        )
                     })}
                   </div>
                   {/* mobile view */}
                   <div id="mobileView">
                         <Slider {...settings}>
                           {FaqData.map((item, index)=>{
                            const {title, dec, svg} = item;
                            return (
                                <div key={index} className="ReasonBox grid gap-4 text-white mt-4">
                                    <div>
                                      <h5>{title}</h5>
                                    <p>{dec}</p>
                                    </div>
                                    <div>
                                      <span>{svg}</span>
                                    </div>
                                </div>
                            )
                         })}
                     </Slider>
                   </div>
            </CContainer>
        </section>
    )
}
export default Reason;