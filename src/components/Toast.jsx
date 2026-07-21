import "./Toast.css";

import {
  FaCheckCircle,
  FaTimesCircle,
  FaInfoCircle,
} from "react-icons/fa";

function Toast({

  message,

  type = "success",

  show,

}) {

  if (!show) return null;

  const getIcon = () => {

    switch (type) {

      case "success":
        return <FaCheckCircle />;

      case "error":
        return <FaTimesCircle />;

      default:
        return <FaInfoCircle />;

    }

  };

  return (

    <div className={`toast ${type}`}>

      <span className="toast-icon">

        {getIcon()}

      </span>

      <span>

        {message}

      </span>

    </div>

  );

}

export default Toast;