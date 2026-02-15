import React from "react";
import '../styles/Popup.scss';

const Popup = ({ isOpenPopup, onClose, popupTitle, children }) => {


    return (
        <div className={`popup-overlay ${isOpenPopup ? 'popup-overlay_active' : ''}`} onClick={onClose}>
            <div className="popup" onClick={(e) => e.stopPropagation()}>
                <div className="popup__inner">
                    <div className="popup__header">
                        <div className="popup__title">{popupTitle}</div>
                        <button className="popup__btn-close btn-close" onClick={onClose}> <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="23"
                            height="23"
                            fill="none"
                            viewBox="0 0 23 23"
                        >
                            <path
                                fill="#0F0F17"
                                fillRule="evenodd"
                                d="M20.7 23 0 2.3 2.3 0 23 20.7z"
                                clipRule="evenodd"
                            ></path>
                            <path
                                fill="#0F0F17"
                                fillRule="evenodd"
                                d="M20.7 0 0 20.7 2.3 23 23 2.3z"
                                clipRule="evenodd"
                            ></path>
                        </svg>
                        </button>
                    </div>
                    <div className="popup__content">
                        {children}
                    </div>

                </div>
            </div>
        </div>
    );
}

export default Popup;