import { CContainer } from "@coreui/react";
import Acccordion from "./Acccordion";
const FAQ = () => {
    return (
        <section id="faq" className="pt-[25px] pb-[40px]">
            <CContainer>
                   <h2 className="font-bold capitalize text-[20px] mt-[20px]" style={{color: "#fff",fontSize: "26px"}}>Frequently Asked Questions</h2>
                     <Acccordion/>
            </CContainer>
        </section>
    )
}
export default FAQ;