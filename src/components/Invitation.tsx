import React, { useEffect, useState } from "react";
import {
  getInvitation,
  postConfirmation,
  type InvitationData,
  type InvitationPerson,
} from "../services/api";
import { getInvitationParams } from "../utils/paramsHook";

const Invitation: React.FC = () => {
  const [invitation, setInvitation] = useState<InvitationData | null>(null);
  const [selected, setSelected] = useState<Set<number>>(new Set());
  const [loading, setLoading] = useState(true);
  const [sendLoading, setSendLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const { id, telefono } = getInvitationParams();

    if (!id || !telefono) {
      setError("Faltan parámetros en la URL");
      setLoading(false);
      return;
    }

    const fetchInvitation = async () => {
      try {
        const data = await getInvitation(id, telefono, controller.signal);
        if (!controller.signal.aborted) setInvitation(data);
      } catch (fetchError) {
        if (!controller.signal.aborted) {
          setError(
            fetchError instanceof Error
              ? fetchError.message
              : "No se pudo cargar la invitación.",
          );
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };

    void fetchInvitation();

    return () => controller.abort();
  }, []);

  const alreadyConfirmed = invitation?.cantidadConfirmados ?? 0;
  const remaining = invitation
    ? invitation.cantidad - alreadyConfirmed
    : 0;
  const allConfirmed = invitation !== null && remaining === 0;

  const handleToggle = (person: InvitationPerson) => {
    if (sendLoading || allConfirmed || person.index < alreadyConfirmed) return;

    setSelected((current) => {
      const next = new Set(current);
      if (next.has(person.index)) {
        next.delete(person.index);
      } else if (next.size < remaining) {
        next.add(person.index);
      }
      return next;
    });
  };

  const handleConfirm = async () => {
    if (sendLoading) return;

    const { id, telefono } = getInvitationParams();
    if (!id || !telefono) {
      setError("Faltan parámetros en la URL");
      return;
    }

    if (selected.size === 0) {
      alert("Seleccioná al menos una persona.");
      return;
    }

    if (selected.size > remaining) {
      alert("La cantidad de confirmados supera la cantidad disponible.");
      return;
    }

    setSendLoading(true);

    try {
      const updatedInvitation = await postConfirmation(
        id,
        telefono,
        selected.size,
      );
      setInvitation(updatedInvitation);
      setSelected(new Set());
      alert("Confirmación enviada");
    } catch (sendError) {
      alert(
        sendError instanceof Error
          ? sendError.message
          : "Error al enviar la confirmación.",
      );
    } finally {
      setSendLoading(false);
    }
  };

  const renderPerson = (person: InvitationPerson) => {
    const confirmed = person.index < alreadyConfirmed;
    const checked = confirmed || selected.has(person.index);
    const inputId = `person-${person.index}`;

    return (
      <div className="item" key={person.index}>
        <label htmlFor={inputId}>{person.name}</label>
        <input
          type="checkbox"
          className="checkbox"
          id={inputId}
          checked={checked}
          disabled={confirmed || sendLoading || allConfirmed}
          onChange={() => handleToggle(person)}
        />
      </div>
    );
  };

  return (
    <section className="invitation">
      <div className="inverter-cover"></div>
      <div className="content">
        <h2>Invitados:</h2>
        {sendLoading && (
          <div className="content-msg">
            <span className="loader"></span>
          </div>
        )}

        {loading && (
          <div className="content-msg">
            <p>Cargando datos...</p>
          </div>
        )}
        {error && (
          <div className="content-msg">
            <p style={{ color: "red" }}>{error}</p>
          </div>
        )}

        {!loading && !error && !sendLoading && invitation && (
          <>
            <div className="grid-container">
              {invitation.personas.map(renderPerson)}
            </div>

            <button
              className="send"
              onClick={handleConfirm}
              disabled={
                allConfirmed || selected.size === 0 || selected.size > remaining
              }
            >
              Confirmar
            </button>
          </>
        )}
      </div>
      <div className="img-box rings-box">
        <img src="assets/icons/rings.webp" alt="rings" />
      </div>
    </section>
  );
};

export default Invitation;
