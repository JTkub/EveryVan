import { request } from "../../http/request";

export const reportIncident = (id: string, detail: string, incidentType: "breakdown" | "accident") => request(`/trips/${id}/incident`, {
    method: "POST",
    body: JSON.stringify({ detail, incident_type: incidentType }),
});
