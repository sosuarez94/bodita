import React, { useEffect, useState } from "react";
import Modal from "./Modal";
import {
  getOfficialDollarQuote,
  type OfficialDollarQuote,
} from "../services/api";

const Info: React.FC = () => {
  const [modalImg, setModalImg] = useState<string | null>(null);
  const [dollarQuote, setDollarQuote] = useState<OfficialDollarQuote | null>(
    null,
  );

  useEffect(() => {
    let active = true;

    const loadDollarQuote = async () => {
      try {
        const quote = await getOfficialDollarQuote();
        if (active) setDollarQuote(quote);
      } catch {
        if (active) setDollarQuote(null);
      }
    };

    void loadDollarQuote();

    return () => {
      active = false;
    };
  }, []);

  const mostrarModal = (imgName: string) => {
    setModalImg(imgName);
  };

  const cerrarModal = () => {
    setModalImg(null);
  };

  return (
    <section className="info">
      <div className="img-content">
        <div className="cover-over"></div>
        <div className="inverter-cover"></div>
        <div className="date">
          <h3>Julio</h3>
          <h3 className="center">10</h3>
          <h3>2027</h3>
        </div>

        <div className="three-cont">
          <div className="buttons" onClick={() => mostrarModal("rings.webp")}>
            <div className="touch-buttons">
              <img src="assets/icons/rings.webp" alt="rings.webp" />
            </div>
            <span>Ubicación</span>
          </div>
          <div className="buttons" onClick={() => mostrarModal("suit.webp")}>
            <div className="touch-buttons">
              <img src="assets/icons/suit.webp" alt="suit.webp" />
            </div>
            <span>Vestimenta</span>
          </div>
          <div className="buttons" onClick={() => mostrarModal("tickets.webp")}>
            <div className="touch-buttons">
              <img src="assets/icons/tickets.webp" alt="tickets.webp" />
            </div>
            <span>Tarjeta</span>
          </div>
          <div className="buttons" onClick={() => mostrarModal("gif.webp")}>
            <div className="touch-buttons">
              <img src="assets/icons/gif.webp" alt="gif.webp" />
            </div>
            <span>Regalo</span>
          </div>
        </div>
      </div>

      <div className="img-box">
        <img src="assets/icons/grape.webp" alt="grape" />
      </div>

      {modalImg && (
        <Modal
          info={modalImg}
          onClose={cerrarModal}
          officialDollarRate={dollarQuote?.venta}
        />
      )}
    </section>
  );
};

export default Info;
