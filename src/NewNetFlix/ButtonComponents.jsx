const ButtonComponents = ({type="submit", className, text, onclick, style}) => {
    return (
        <button onClick={onclick} type={type} style={style} className={`${className} text-white bg-red-700 rounded-[5px] shadow-md`}>{text}</button> 
    )
}
export default ButtonComponents;