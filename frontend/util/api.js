// Small fetch wrapper. Rejects with { statusText, responseJSON } so the
// Redux actions can show the messages Rails sends back.
const csrfToken = () =>
  document.querySelector('meta[name="csrf-token"]')?.content;

export const request = async (method, url, data) => {
  const response = await fetch(url, {
    method,
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      "X-CSRF-Token": csrfToken(),
    },
    credentials: "same-origin",
    body: data ? JSON.stringify(data) : undefined,
  });

  const body = await response.json().catch(() => null);
  if (response.ok) return body;

  throw {
    status: response.status,
    statusText: response.statusText,
    responseJSON: Array.isArray(body)
      ? body
      : ["Something went wrong. Please try again."],
  };
};
