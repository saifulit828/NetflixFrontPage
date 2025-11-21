import { CContainer } from "@coreui/react"
import './homebanner.scss';
import { CAccordion, CAccordionBody, CAccordionHeader, CAccordionItem } from '@coreui/react'
import { accordionData } from "./HomeAccordion";
const HomeFaq = () => {
    return (
        <section id="homeFaq">
            <CContainer>
                <h3 style={{ fontSize: "28px",marginBottom: "40px", fontWeight: "700", color: "#fff" }}>Frequently Asked Questions</h3>
                {/* faq */}
                <CAccordion activeItemKey={1}>
                    {accordionData.map((item, index)=>{
                        const {title, para, para1} = item;
                       return (
                          <CAccordionItem itemKey={index + 1} key={index}>
                        <CAccordionHeader>{title}</CAccordionHeader>
                        <CAccordionBody>
                            <p>{para}</p>
                            <p>
                               {para1}
                            </p>
                        </CAccordionBody>
                    </CAccordionItem>    
                       )
                    })}
                </CAccordion>
            </CContainer>
        </section>
    )
}
export default HomeFaq;