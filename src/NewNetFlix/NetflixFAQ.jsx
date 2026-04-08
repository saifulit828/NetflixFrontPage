import { CCol, CContainer, CRow } from "@coreui/react";
import { FaqHeader } from "./NetflixFAQData";
import { useContext } from "react";
import { ContextNetlix } from "./NetflixContext";
import './netflixfaq.scss';
import { AccordionExample } from "./NetflixAcc";
// import NetflixAccordion from "./NetflixAccrodion";
const NetflixFAQ = () => {
    const {language} = useContext(ContextNetlix)
    return (
        <section id="faq">
            <CContainer>
                   {FaqHeader.map((item, index)=>{
                       const data = item[language];
                       return (
                          <h2 key={index}>{data.title}</h2>
                       )
                   })}
                   {/* faq content */}
                   <CRow>
                       <CCol lg={12}>
                           {/* faq items would go here */}
                           {/* <NetflixAccordion/> */}
                           <AccordionExample/>
                       </CCol>
                   </CRow>
            </CContainer>
        </section>
    )
}
export default NetflixFAQ;