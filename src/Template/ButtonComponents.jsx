import { Link } from "react-router-dom";

const ButtonComponents = ({
  to,
  text = "Read More",
  className = "",
  style = {},
  type = "button"
}) => {
  return (
    <div>
      {to ? (
        <Link to={to}>
          <button
            type={type}
            style={style}
            className={`bg-red-800 text-white py-[10px] px-[40px] shadow-2xl ${className}`}
          >
            {text}
          </button>
        </Link>
      ) : (
        <button
          type={type}
          style={style}
          className={`bg-red-800 text-white py-[10px] px-[40px] shadow-2xl ${className}`}
        >
          {text}
        </button>
      )}
    </div>
  );
};

export default ButtonComponents;
