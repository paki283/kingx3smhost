const TARGET = "https://5000-3907f51b-6805-4dbc-b091-20b8c04c7ed5.daytonaproxy01.eu";

export default async (request) => {
  const url = new URL(request.url);
  const targetUrl = TARGET + url.pathname + url.search;

  const headers = new Headers(request.headers);
  headers.set("X-Daytona-Skip-Preview-Warning", "true");
  headers.set("X-Daytona-Trust-Forwarded-Host", "true");
  headers.set("X-Forwarded-Host", url.host);
  headers.delete("host");

  const init = { method: request.method, headers, redirect: "manual" };
  if (request.method !== "GET" && request.method !== "HEAD") {
    init.body = request.body;
  }

  return fetch(targetUrl, init);
};

export const config = { path: "/*" };
