import { CCol, CContainer, CRow,CAccordion, CAccordionItem, CAccordionHeader, CAccordionBody } from "@coreui/react";
import './Faq.scss';
import { FaqComponent } from "./FaqComponent";

export const HomeFaq = () => {
    return (
        <section className="faq pt-[40px]">
            <CContainer>
                <h2 className="text-[28px] font-medium capitalize text-white pb-[40px]">
                    Frequently Asked Questions</h2>
                <CRow>
                    <CCol lg={12}>
                        <CAccordion flush activeItemKey={2}>
                            {FaqComponent.map((item, index)=>(
                                <CAccordionItem itemKey={index + 1} key={index}>
                                <CAccordionHeader>{item.title}</CAccordionHeader>
                                <CAccordionBody>
                                     <p>{item.para}</p>
                                     <p>{item.para2}</p>
                                </CAccordionBody>
                            </CAccordionItem>
                            ))}
                        </CAccordion>
                    </CCol>
                </CRow>
            </CContainer>
        </section>
    )
}