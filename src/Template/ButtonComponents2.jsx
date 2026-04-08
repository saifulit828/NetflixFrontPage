const ButtonComponents2 = ({to, text, className, type="button", style, onclick}) => {
    return (
        <div>
            { to ? (
                <Link to={to}>
                     <button type={type} style={style} onClick={onclick} className={`  font-semibold text-white py-[6px] px-[20px] ${className}`}>{text}</button>
                </Link>
            ): (
                <button type={type} style={style} onClick={onclick} className={` font-semibold text-white py-[6px] px-[20px] ${className}`}>{text}</button>
            )}
        </div>
    )
}
export default ButtonComponents2;