import { CContainer } from "@coreui/react";
import './homebanner.scss';
import { ReasonData } from "./ReasonData";
// slick slider
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
const HomeReason = () => {
  var settings = {
    dots: true,
    infinite: true,
    autoplay:true,
    margin: "10",
    autoplayTimeout: 3000,
    speed: 500,
    slidesToShow: 2,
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
          dots: true,
          speed: 500,
          slidesToShow: 1,
          slidesToScroll: 1,
          autoplay: true,
          autoplayTimeout: 3000,
          infinite: true,
          initialSlide: 0,
        }
      }
    ]
  };
  return (
    <section id="homeReason">
      <CContainer>
        <h2 className="md:mb-0 mb-5" style={{ fontSize: "28px", fontWeight: "500", color: "#fff" }}>More reasons to join</h2>
        <ul id="ReasonDesktop" className="lg:grid lg:grid-cols-4 md:grid md:grid-cols-3 sm:grid sm:grid-cols-2 grid grid-cols-2 m- p-0 w-fit h-hit gap-4 mt-[30px]" style={{ marginTop: "30px" }}>
          {ReasonData.map((item) => {
            const { title, para, svg } = item;
            return (
              <li key={item.id} className="flex text-white p-4 flex-col justify-start items-start" style={{ background: "linear-gradient(149deg, rgb(25, 34, 71) 0%, rgb(33, 14, 23) 96.86%)", borderRadius: "15px", alignItems: "start" }}>
                <h4>{title}</h4>
                <p>{para}</p>
                <div className="flex mt-auto justify-end my-auto">
                  <span className="flex justify-end pt-6 mt-auto my-auto mb-auto"> {svg}</span>
                </div>
              </li>
            )
          })}
        </ul>
        {/* ReasonMobile */}
        <div id="ReasonMobile">
          <Slider {...settings}>
            {ReasonData.map((item, index) => {
              const { title, para, svg } = item;
              return (
                <div key={index} style={{margin: "0 25px"}}>
                  <div
                    className="flex flex-col gap-3 p-4 text-white rounded-[15px]"
                    style={{
                      background:
                        "linear-gradient(149deg, rgb(25, 34, 71) 0%, rgb(33, 14, 23) 96.86%)",
                    }}
                  >
                    <h4 className="text-lg font-semibold">{title}</h4>
                    <p className="text-sm mt-2">{para}</p>

                     <div className="flex justify-end items-end h-16 mt-4">
                  <span className="block"> {svg}</span>
                </div>
                  </div>
                </div>
              );
            })}
          </Slider>

        </div>
      </CContainer>
    </section>
  )
}
export default HomeReason;