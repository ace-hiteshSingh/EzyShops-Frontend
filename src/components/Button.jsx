import "./Button.css";

function Button({

  children,

  onClick,

  type = "button",

  variant = "primary",

  size = "medium",

  disabled = false,

  fullWidth = false,

  icon,

}) {

  return (

    <button

      type={type}

      onClick={onClick}

      disabled={disabled}

      className={`

        button

        ${variant}

        ${size}

        ${fullWidth ? "full-width" : ""}

      `}

    >

      {icon && (

        <span className="button-icon">

          {icon}

        </span>

      )}

      {children}

    </button>

  );

}

export default Button;