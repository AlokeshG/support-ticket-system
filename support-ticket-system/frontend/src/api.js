const API = "http://localhost:8000/api";

export const getTickets = () =>
  fetch(`${API}/tickets/`).then(res => res.json());

export const createTicket = (data) =>
  fetch(`${API}/tickets/`, {
    method: "POST",
    headers: {"Content-Type":"application/json"},
    body: JSON.stringify(data)
  }).then(res => res.json());

export const classify = (description) =>
  fetch(`${API}/tickets/classify/`, {
    method: "POST",
    headers: {"Content-Type":"application/json"},
    body: JSON.stringify({description})
  }).then(res => res.json());

export const getStats = () =>
  fetch(`${API}/tickets/stats/`).then(res => res.json());