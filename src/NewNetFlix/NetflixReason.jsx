import { CCol, CContainer, CRow } from "@coreui/react";
import './netflixreason.scss';
import { useContext } from "react";
import { ContextNetlix } from "./NetflixContext";
import { NetflixDataInfo, NetflixHead } from "./NetflixReasonInfo";
import CustomSlider from "./CustomSlider";
const NetflixReason = () => {
    const { language } = useContext(ContextNetlix);
    return (
        <section id="reason">
            <CContainer>
                <h2>{NetflixHead[language].title}</h2>
                <CRow className="desktop_view">
                    {NetflixDataInfo.map((item, index) => {
                        const data = item[language]
                        return (
                            <CCol lg={3} md={4} sm={6} xsm={12} key={index}>
                                <div className="reason_info">
                                    <div className="flex flex-col justify-start items-start h-full">
                                        <h4>{data.text}</h4>
                                        <p>{data.para}</p>
                                    </div>
                                    <div className="reason_svg">
                                        {data.svg}
                                    </div>
                                </div>
                            </CCol>
                        )
                    })}
                </CRow>
                {/* mobile view  */}
                <CustomSlider
                    className="mobile_view"
                    settings={{
                        dots: false,
                        slidesToShow: 4,
                        slidesToScroll: 4,
                        autoplay: true
                    }}
                >
                    {NetflixDataInfo.map((item, index) => {
                        const data = item[language];
                        return (
                            <div key={index}>
                                <div className="reason_info">
                                    <h4>{data.text}</h4>
                                    <p>{data.para}</p>
                                    <div className="reason_svg">{data.svg}</div>
                                </div>
                            </div>
                        );
                    })}
                </CustomSlider>
            </CContainer>
        </section>
    )
}
export default NetflixReason;