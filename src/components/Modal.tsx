import React from "react";
import { formatTicketPrices, messageInfo } from "../constant/messages";

interface ModalProps {
  info: string;
  onClose: () => void;
  officialDollarRate?: number;
}

const Modal: React.FC<ModalProps> = ({
  info,
  onClose,
  officialDollarRate,
}) => {
  const data = messageInfo.find((message) => message.img === info);

  if (!data) return null;

  const place =
    data.img === "tickets.webp"
      ? formatTicketPrices(officialDollarRate)
      : data.place;

  return (
    <div className="modal">
      <div className="container">
        <div className="touch-buttons">
          <img src={`assets/icons/${data.img}`} alt={data.title} />
        </div>
        <div className="central">
          <h2>{data.title}</h2>
          {data.link ? (
            <a
              href={data.link}
              target="_blank"
              rel="noopener noreferrer"
              className="h3"
            >
              {place}
            </a>
          ) : place ? (
            <h3
              className={
                data.img === "tickets.webp" ? "alias ticket-price" : "alias"
              }
            >
              {place}
            </h3>
          ) : null}
          {data.time && <h4 className="important">{data.time}</h4>}
          {data.ubication && <h4>{data.ubication}</h4>}
          <p>{data.messages}</p>
          {data.extra && (
            <div className="content-extra">
              <img src={`assets/icons/${data.img}`} alt={data.title} />
              <span className="alias">{data.extra}</span>
            </div>
          )}
        </div>
        <div className="close-buttons" onClick={onClose}>
          <img src="assets/icons/close.png" alt="wind" />
        </div>
      </div>
    </div>
  );
};

export default Modal;
