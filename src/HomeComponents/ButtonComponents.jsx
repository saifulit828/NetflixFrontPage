const ButtonComponents = ({type="button", text, className, handleClick}) => {
    return (
        <button type={type} className={`${className} bg-[oklch(0.577 0.245 27.325)] text-white py-[6px] px-[15px] rounded-[5px] shadow-none cursor-pointer`} style={{borderRadius: "5px"}} onClick={handleClick}>
            {text}
        </button>
    )
}
export default  ButtonComponents;