// Handles requests for paths that do not match any registered endpoint.
export function notFoundHandler(req, res, _next) {
  res.status(404).json({ error: `Route not found: ${req.method} ${req.originalUrl}` });
}

// Centralized error middleware keeps API error responses predictable.
export function errorHandler(error, _req, res, _next) {
  console.error(error);

  // Invalid JSON submitted by a client.
  if (error instanceof SyntaxError && "body" in error) {
    return res.status(400).json({ error: "Malformed JSON request body" });
  }

  // Mongoose validation errors (for example, missing title).
  if (error.name === "ValidationError") {
    return res.status(400).json({ error: error.message });
  }

  // Duplicate-key database errors, if a unique field is added later.
  if (error.code === 11000) {
    return res.status(409).json({ error: "Duplicate value" });
  }

  res.status(500).json({ error: "Internal server error" });
}
