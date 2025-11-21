const CButton = ({text, onClick, className="",style={} }) => {
    return (
        <button onClick={onClick} className={`${className} text-white py-[6px] px-[20px] rounded-md cursor-pointer`} style={style}>{text}</button>
    ) 
}
export default CButton;