import { useState } from "react";
import { AccordionData } from "./AccordionData";
import { CContainer } from "@coreui/react";

const Acccordion = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section>
      <CContainer>
    <div className="w-full mx-auto py-6">
      {AccordionData.map((item, index) => {
        const {title, para, para2} = item;
        return (
        <div key={index} className="border-b border-gray-700 py-4 px-3 mb-3" style={{background: "rgb(45,45,45)"}}>
          {/* Accordion Header */}
          <button
            className="w-full flex justify-between items-center text-left text-white text-lg font-medium"
             style={{fontSize: "20px"}}
          >
            <span className="flex items-center gap-3">
              {title}
            </span>

            <span className="text-3xl" onClick={() => toggleAccordion(index)}>
              {activeIndex === index ? "−" : "+"}
            </span>
          </button>

          {/* Accordion Body */}
          <div
            className={`overflow-hidden transition-all duration-300 ${
              activeIndex === index ? "max-h-40 mt-3" : "max-h-0"
            }`}
          >
            <p className="text-gray-300">{para}</p>
            <p className="text-gray-300">{para2}</p>
          </div>
        </div>
        )
       })}
    </div>
      </CContainer>
    </section>
  );
};

export default Acccordion;
