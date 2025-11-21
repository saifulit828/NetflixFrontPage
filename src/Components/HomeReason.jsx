import { CCol, CContainer, CRow } from "@coreui/react";
import './Homereason.scss';
import { ReasonComponent } from "./ReasonComponent";

export const HomeReason = () => {
    return (
        <section className="HomeReason -mt-6 relative z-20">
             <CContainer>
                  <h2 className="text-[28px] font-medium capitalize text-white pb-[40px]">More reasons to join</h2>
                  <CRow>
                    {ReasonComponent.map((item, index)=>{
                        const {title, dec, svg} = item;
                        return (
                         <CCol lg={3} md={4} sm={6} key={index}>
                          <div className="Reason_box">
                             <h2>{title}</h2>
                             <p>
                                {dec}
                             </p>
                             <div className="flex justify-end mb-auto mt-auto pt-[20px]">
                                  {svg}
                             </div>
                          </div>
                     </CCol>
                        )
                    })}
                  </CRow>
             </CContainer>
        </section>
    )
}