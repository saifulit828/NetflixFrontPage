import { CContainer } from "@coreui/react";
import './netflix.scss';
import { ModalInfo, NetFlixMainImg, TreandHead } from "./NetFlixTrendData";
import { useContext } from "react";
import { ContextNetlix } from "./NetflixContext";
import './nettrend.scss';
import { CModal, CModalBody, CModalHeader } from '@coreui/react'
import ButtonComponents from "./ButtonComponents";
import CustomSlider from "./CustomSlider";
const NetFlixTrend = () => {
  const { language, visible, setVisible, selectedItem, setSelectedItem } = useContext(ContextNetlix);
  //   modal content info
  const ModalContent = (itemId) => {
    const selectedContent = ModalInfo.find((item) => item.id === itemId);
    setSelectedItem(selectedContent);
    setVisible(true)
  }
  return (
    <section id="trend" className="relative z-50 ">
      <CContainer>
        <h2>{TreandHead[language].title}</h2>
        {/* slick slider */}
        <CustomSlider
          settings={{
            centerMode: true,
            centerPadding: "50px",
            slidesToShow: 5,
            dots: false
          }}
        >
          {NetFlixMainImg.map((item, index) => (
            <div
              key={index}
              className="main_box mr-[50px] cursor-pointer"
              onClick={() => ModalContent(item.id)}
            >
              <img src={item.img} alt="" />
              <span>{item.id}</span>
            </div>
          ))}
        </CustomSlider>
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
          {selectedItem ? (
            <div>
              <div className="Modal_img relative">
                <img src={selectedItem[language].img} alt="" className="w-full h-[300px] object-cover" />
                <img src={selectedItem[language].imgText} alt="" className="absolute bottom-[-25px] left-[25px] z-50 w-[57%] h-[120px] object-contain" />
              </div>
              <div className="px-[25px] mt-[30px] mb-[30px]">
                <ul>
                  {selectedItem[language].lists.map((item, index) => (
                    <li key={index}>
                      <span>{item.text}</span>
                    </li>
                  ))}
                </ul>
                <p>{selectedItem[language].para}</p>
                {selectedItem[language].btns.map((btn, index) => (
                  <ButtonComponents key={index} text={btn.text} className="py-[9px] px-[25px] mt-[20px] cursor-pointer" style={{ borderRadius: "5px" }} />
                ))}
              </div>
            </div>
          ) : null}
        </CModalBody>
      </CModal>
    </section>
  )
}
export default NetFlixTrend;