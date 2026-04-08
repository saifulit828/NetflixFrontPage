import { Link } from "react-router-dom";

const ButtonComponents = ({to, text, className, style, onClick}) => {
    return (
          <div>
             { to ? (
                 <Link to={to}>
                     <button onClick={onClick} style={style} className={`py-[6px] w-full rounded-[5px] shadow-md cursor-pointer ${className}`}>{text}</button>
                 </Link>
             ): (
                <button onClick={onClick} style={style} className={`py-[6px] w-full rounded-[5px] shadow-md cursor-pointer ${className}`}>{text}</button>
             )}
          </div>
    )
}
export default ButtonComponents;