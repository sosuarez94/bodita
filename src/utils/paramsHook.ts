export interface InvitationParams {
  id: string | null;
  telefono: string | null;
}

export const getInvitationParams = (): InvitationParams => {
  const params = new URLSearchParams(window.location.search);

  return {
    id: params.get("id"),
    telefono: params.get("telefono"),
  };
};
