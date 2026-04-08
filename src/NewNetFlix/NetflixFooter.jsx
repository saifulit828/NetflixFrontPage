import { CContainer } from '@coreui/react';
import TopFooter from './TopFooter';
import './netflixfooter.scss';
import BottomFoorter from './BottomFooter';
import { useContext } from 'react';
import { ContextNetlix } from './NetflixContext';
const NetflixFooter = () => {
    const {handleScroll, isScrolled} = useContext(ContextNetlix);
    return (
        <footer id="footer">
            <CContainer>
                 <TopFooter/>
                 <BottomFoorter/>
                 {/* scroll top to bottom */}
                 <div>
                    {isScrolled && (
                       <button onClick={handleScroll} className='fixed bottom-[35px] right-[35px] z-50 bg-red-700 text-white rounded-[5px] shadow-2xl w-[45px] h-[45px]' style={{borderRadius: "5px"}}><i className='bi bi-arrow-up'/></button>  
                    )}
                 </div>
            </CContainer>
        </footer>
    )
}
export default NetflixFooter;