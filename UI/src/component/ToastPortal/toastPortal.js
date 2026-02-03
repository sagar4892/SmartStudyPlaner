import { createPortal } from "react-dom";

const ToastPortal = ({ children }) => {
  return createPortal(children, document.body);
};

export default ToastPortal;