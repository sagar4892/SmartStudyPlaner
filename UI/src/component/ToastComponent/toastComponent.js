import { createContext, useContext, useState, useRef } from "react";
import ToastPortal from "../ToastPortal/toastPortal";

const ToastContext = createContext();

export const useToast = () => useContext(ToastContext);

export const ToastProvider = ({ children }) => {
    const [toast, setToast] = useState({
        show: false,
        type: "",
        msg: "",
        onClick: null
    });

    const timerRef = useRef(null);
    const showToast = (type, msg, duration = 3000, onClick=null) => {
        // clear previous timer
        if (timerRef.current) {
            clearTimeout(timerRef.current);
        }

        // 🔊 Play sound based on toast type
        try {
            let audio;
            if(type === "success") {
                audio = new Audio("/assets/sound/success.mp3"); // Success sound
            } else if(type === "error") {
                audio = new Audio("/assets/sound/error.mp3");   // Error sound
            }
            audio?.play().catch(err => console.log("Audio play error:", err));
        } catch(err) {
            console.log("Audio error:", err);
        }

        setToast({ show: true, type, msg, onClick });

        timerRef.current = setTimeout(() => {
            setToast({ show: false, type: "", msg: "", onClick:null });
        }, duration);
    };

    return (
        <ToastContext.Provider value={{ showToast }}>
            {toast.show && (
                <ToastPortal>
                    <div className={`toast ${toast.type}`}
                        onClick={toast.onClick}
                        style={{ cursor: toast.onClick ? "pointer" : "default" }}>
                        {toast.msg}
                    </div>
                </ToastPortal>
            )}
            {children}
        </ToastContext.Provider>
    );
};