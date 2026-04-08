import { Link } from "react-router-dom";

const ButtonComponents = ({ text, to, type="button", style, className, onClick }) => {
    // If "to" exists → render Link
    if (to) {
        return (
            <Link to={to}>
                <button 
                    type={type}
                    style={style}
                    className={`bg-red-700 text-white py-[8px] rounded-[5px] shadow-2xl ${className}`}
                >
                    {text}
                </button>
            </Link>
        );
    }

    // Normal button
    return (
        <button
            onClick={onClick}
            type={type}
            style={style}
            className={`bg-red-700 text-white py-[8px] rounded-[5px] shadow-2xl ${className}`}
        >
            {text}
        </button>
    );
};

export default ButtonComponents;
