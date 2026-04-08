import React, { useContext } from 'react'
import { CAccordion, CAccordionBody, CAccordionHeader, CAccordionItem } from '@coreui/react'
import { AccordionInfo } from './AccordionInfo'
import { ContextNetlix } from './NetflixContext'

export const AccordionExample = () => {
    const { language } = useContext(ContextNetlix);
    return (
        <CAccordion activeItemKey={2}>
            {AccordionInfo.map((item, index) => {
                const data = item[language];
                return (
                    <CAccordionItem itemKey={item.id} key={index}>
                        <CAccordionHeader>{data.title}</CAccordionHeader>
                        <CAccordionBody>
                             {data.dec}
                        </CAccordionBody>
                    </CAccordionItem>
                )
            })}
        </CAccordion>
    )
}
