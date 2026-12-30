const APP_URL = import.meta.env.VITE_APP_URL;

export interface InvitationPerson {
  index: number;
  name: string;
  confirmado: boolean;
}

export interface InvitationData {
  id: string;
  personas: InvitationPerson[];
  cantidad: number;
  cantidadConfirmados: number;
}

export interface OfficialDollarQuote {
  venta: number;
  fechaActualizacion: string;
  fuente: "dolarapi" | "cache" | "respaldo";
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null;

const isIndex = (value: unknown): value is number =>
  typeof value === "number" && Number.isInteger(value) && value >= 0;

const isInvitationPerson = (value: unknown): value is InvitationPerson => {
  if (!isRecord(value)) return false;

  return (
    isIndex(value.index) &&
    typeof value.name === "string" &&
    typeof value.confirmado === "boolean"
  );
};

const parseInvitation = (value: unknown): InvitationData => {
  if (!isRecord(value)) {
    throw new Error("La respuesta de la invitación tiene un formato inválido.");
  }

  const { id, personas, cantidad, cantidadConfirmados } = value;

  if (
    typeof id !== "string" ||
    !id ||
    !Array.isArray(personas) ||
    !personas.every(isInvitationPerson) ||
    typeof cantidad !== "number" ||
    !Number.isInteger(cantidad) ||
    cantidad !== personas.length ||
    typeof cantidadConfirmados !== "number" ||
    !Number.isInteger(cantidadConfirmados) ||
    cantidadConfirmados < 0 ||
    cantidadConfirmados > cantidad
  ) {
    throw new Error("La respuesta de la invitación contiene datos inválidos.");
  }

  return {
    id,
    personas: personas.map((person, index) => ({
      ...person,
      index,
      confirmado: person.confirmado === true,
    })),
    cantidad,
    cantidadConfirmados,
  };
};

const parseQuote = (value: unknown): OfficialDollarQuote | null => {
  if (!isRecord(value)) return null;

  const { venta, fechaActualizacion, fuente } = value;
  if (
    typeof venta !== "number" ||
    !Number.isFinite(venta) ||
    venta <= 0 ||
    typeof fechaActualizacion !== "string" ||
    !fechaActualizacion
  ) {
    return null;
  }

  return {
    venta,
    fechaActualizacion,
    fuente:
      fuente === "cache" || fuente === "respaldo" ? fuente : "dolarapi",
  };
};

const parseApiResponse = <T>(
  value: unknown,
  parseData: (data: unknown) => T,
): T => {
  if (!isRecord(value)) {
    throw new Error("La respuesta del servidor no es válida.");
  }

  if (value.success !== true) {
    throw new Error(
      typeof value.error === "string"
        ? value.error
        : "No se pudo completar la operación.",
    );
  }

  return parseData(value.data);
};

const getAppUrl = (): URL => {
  if (!APP_URL) {
    throw new Error("Falta configurar VITE_APP_URL.");
  }

  return new URL(APP_URL);
};

const request = async <T>(
  url: URL,
  options: RequestInit,
  parseData: (data: unknown) => T,
): Promise<T> => {
  let response: Response;

  try {
    response = await fetch(url, options);
  } catch {
    throw new Error("No se pudo conectar con el servidor.");
  }

  let payload: unknown;
  try {
    payload = await response.json();
  } catch {
    throw new Error("El servidor devolvió una respuesta inválida.");
  }

  if (!response.ok) {
    const message =
      isRecord(payload) && typeof payload.error === "string"
        ? payload.error
        : "El servidor no pudo completar la operación.";
    throw new Error(message);
  }

  return parseApiResponse(payload, parseData);
};

export const getInvitation = async (
  id: string,
  telefono: string,
  signal?: AbortSignal,
): Promise<InvitationData> => {
  const url = getAppUrl();
  url.searchParams.set("telefono", telefono);
  url.searchParams.set("id", id);

  return request(url, { signal }, parseInvitation);
};

export const postConfirmation = async (
  id: string,
  telefono: string,
  nombres: string[],
): Promise<InvitationData> => {
  return request(
    getAppUrl(),
    {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ id, telefono, nombres }),
    },
    parseInvitation,
  );
};

export const getOfficialDollarQuote = async (): Promise<OfficialDollarQuote | null> => {
  const url = getAppUrl();
  url.searchParams.set("action", "dolar");

  return request(url, {}, parseQuote);
};
