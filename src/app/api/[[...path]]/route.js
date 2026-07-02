const getBackendBaseUrl = () => {
  const url = process.env.BACKEND_API_URL;

  if (!url) {
    throw new Error("BACKEND_API_URL is not configured");
  }

  return url.replace(/\/$/, "");
};

async function proxyRequest(req, context) {
  let backendUrl = "";

  try {
    const backendBaseUrl = getBackendBaseUrl();

    const params = await context.params;
    const pathArray = params?.path || [];
    const path = Array.isArray(pathArray) ? pathArray.join("/") : "";

    const requestUrl = new URL(req.url);
    const query = requestUrl.search || "";

    backendUrl = `${backendBaseUrl}/api/${path}${query}`;

    console.log("[api proxy] method:", req.method);
    console.log("[api proxy] path:", path);
    console.log("[api proxy] backendUrl:", backendUrl);
    console.log("[api proxy] cookie exists:", Boolean(req.headers.get("cookie")));

    const headers = {};

    const cookie = req.headers.get("cookie");
    const contentType = req.headers.get("content-type");
    const authorization = req.headers.get("authorization");

    if (cookie) headers.cookie = cookie;
    if (contentType) headers["content-type"] = contentType;
    if (authorization) headers.authorization = authorization;

    // Send the frontend's origin URL so the backend knows which Better Auth instance to contact
    headers["x-frontend-url"] = requestUrl.origin;

    const options = {
      method: req.method,
      headers,
    };

    if (req.method !== "GET" && req.method !== "HEAD") {
      options.body = await req.text();
    }

    const backendRes = await fetch(backendUrl, options);
    const text = await backendRes.text();

    console.log("[api proxy] backend status:", backendRes.status);

    // Forward response headers (esp. Set-Cookie) back to the browser
    const responseHeaders = new Headers();
    const backendContentType = backendRes.headers.get("content-type");
    if (backendContentType) {
      responseHeaders.set("content-type", backendContentType);
    } else {
      responseHeaders.set("content-type", "application/json");
    }

    // Forward Set-Cookie headers individually (Node fetch collapses them into one string)
    const setCookieRaw = backendRes.headers.getSetCookie?.();
    if (Array.isArray(setCookieRaw)) {
      for (const cookieStr of setCookieRaw) {
        responseHeaders.append("set-cookie", cookieStr);
      }
    } else {
      const single = backendRes.headers.get("set-cookie");
      if (single) responseHeaders.set("set-cookie", single);
    }

    return new Response(text, {
      status: backendRes.status,
      headers: responseHeaders,
    });
  } catch (error) {
    console.error("[api proxy] failed:", error);

    return Response.json(
      {
        error: "Proxy failed",
        detail: error.message,
        backendUrl,
        envExists: Boolean(process.env.BACKEND_API_URL),
      },
      { status: 500 }
    );
  }
}

export const GET = proxyRequest;
export const POST = proxyRequest;
export const PATCH = proxyRequest;
export const DELETE = proxyRequest;
export const PUT = proxyRequest;
