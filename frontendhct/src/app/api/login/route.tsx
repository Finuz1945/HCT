// Toggle untuk mock/development
const USE_MOCK = process.env.NODE_ENV === "development" || !process.env.BACKEND_URL;
const BACKEND_URL = process.env.BACKEND_URL || "http://localhost:8000/api/login";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    console.log("Login request received:", body);

    // Mock response untuk development/testing
    if (USE_MOCK) {
      console.log("⚠️ Using MOCK response (development mode)");
      
      // Simulasi login dengan dummy credentials
      if (body.email === "test@test.com" && body.password === "test") {
        return Response.json(
          { 
            status: "success",
            token: "mock-jwt-token-" + Date.now(), 
            user: { id: 1, email: body.email, name: "Test User" } 
          },
          { status: 200 }
        );
      } else if (body.email === "andrew@example.com" && body.password === "password123") {
        return Response.json(
          { 
            status: "success",
            token: "1|JqE5oVHA7gAbA0A7L9Ic6OSeMx7oKIMBbIRdL1g2ed8aeb80",
            user: { 
              id: 1, 
              name: "Andrew",
              email: body.email,
              email_verified_at: null,
              created_at: "2025-11-13T10:02:18.000000Z",
              updated_at: "2025-11-13T10:02:18.000000Z"
            } 
          },
          { status: 200 }
        );
      } else {
        return Response.json(
          { status: "error", message: "Invalid credentials (mock)" },
          { status: 401 }
        );
      }
    }

    // Production: call real backend
    console.log("Attempting to fetch from:", BACKEND_URL);

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000);

    const res = await fetch(BACKEND_URL, {
      method: "POST",
      headers: { 
        "Content-Type": "application/json",
        "User-Agent": "NextJS-Frontend",
      },
      body: JSON.stringify(body),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    console.log("Backend response status:", res.status);
    const data = await res.json();
    console.log("Backend response data:", data);

    return Response.json(data, { status: res.status });
  } catch (error: unknown) {
    const err = error instanceof Error ? error : new Error(String(error));
    console.error("API route error details:", {
      message: err.message,
      stack: err.stack,
    });

    let errorMsg = "Tidak dapat terhubung ke server backend";
    if (err.message?.includes("abort")) {
      errorMsg = "Request timeout (backend tidak merespons dalam 10 detik)";
    }

    return Response.json(
      { status: "error", error: errorMsg, details: err.message },
      { status: 500 }
    );
  }
}
