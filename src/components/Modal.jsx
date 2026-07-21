import "./Modal.css";

import { FaTimes } from "react-icons/fa";

function Modal({

  isOpen,

  onClose,

  title,

  children,

}) {

  if (!isOpen) return null;

  return (

    <div
      className="modal-overlay"
      onClick={onClose}
    >

      <div
        className="modal-container"
        onClick={(event) =>
          event.stopPropagation()
        }
      >

        <div className="modal-header">

          <h2>{title}</h2>

          <button
            className="close-btn"
            onClick={onClose}
          >

            <FaTimes />

          </button>

        </div>

        <div className="modal-body">

          {children}

        </div>

      </div>

    </div>

  );

}

export default Modal;