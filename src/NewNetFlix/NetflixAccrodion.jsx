import { useState, useContext } from "react";
import { ContextNetlix } from "./NetflixContext";
import "./netflixfaq.scss";
import { FaqDataInfo } from "./FaqDataInfo";

const NetflixAccordion = () => {
    const { language } = useContext(ContextNetlix);

    // ✅ default open first item
    const [openIndex, setOpenIndex] = useState(0);

    const handleToggle = (index) => {
        // if same क्लिक → close, else open new
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <div className="faq_wrapper">
            {FaqDataInfo.map((item, index) => {
                const data = item[language];

                return (
                    <div className="faq_item" key={item.id}>

                        <div
                            className="faq_header"
                            onClick={() => handleToggle(index)}
                        >
                            <h4>{data.title}</h4>

                            <span className="faq_icon">
                                {openIndex === index ? "−" : "+"}
                            </span>
                        </div>

                        {/* ✅ ALWAYS RENDER */}
                        <div className={`faq_body ${openIndex === index ? "active" : ""}`}>
                            <p>{data.dec}</p>
                        </div>

                    </div>
                );
            })}
        </div>
    );
};

export default NetflixAccordion;