const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api";

export async function fetchApi<T>(
  endpoint: string,
  options?: RequestInit
): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
    ...options,
  });

  if (!response.ok) {
    throw new Error(`API Error: ${response.status} ${response.statusText}`);
  }

  return response.json();
}

export const api = {
  processes: {
    list: () => fetchApi("/processes"),
    get: (id: string) => fetchApi(`/processes/${id}`),
    create: (data: unknown) =>
      fetchApi("/processes", {
        method: "POST",
        body: JSON.stringify(data),
      }),
  },
  generation: {
    start: (processId: string) =>
      fetchApi("/generation/start", {
        method: "POST",
        body: JSON.stringify({ processId }),
      }),
    status: (jobId: string) => fetchApi(`/generation/${jobId}/status`),
  },
  execution: {
    run: (processId: string) =>
      fetchApi("/execution/run", {
        method: "POST",
        body: JSON.stringify({ processId }),
      }),
    logs: (executionId: string) =>
      fetchApi(`/execution/${executionId}/logs`),
  },
  chat: {
    send: (message: string, processId: string) =>
      fetchApi("/chat", {
        method: "POST",
        body: JSON.stringify({ message, processId }),
      }),
  },
  git: {
    push: (processId: string, branch: string) =>
      fetchApi("/git/push", {
        method: "POST",
        body: JSON.stringify({ processId, branch }),
      }),
  },
};
