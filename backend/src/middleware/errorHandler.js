export function notFound(req, res) {
  res.status(404).json({ success: false, message: `Route not found: ${req.method} ${req.originalUrl}` });
}

export function errorHandler(error, req, res, next) {
  if (res.headersSent) return next(error);
  let status = error.statusCode || 500;
  let message = error.message || 'Internal server error.';
  if (error.name === 'ValidationError' || error.name === 'ZodError') { status = 400; message = 'Validation failed. Check the submitted fields.'; }
  if (error.name === 'CastError') { status = 400; message = 'Invalid resource identifier.'; }
  if (error.code === 11000) { status = 409; message = 'A record with this value already exists.'; }
  if (error.name === 'MulterError') { status = 400; message = error.message; }
  if (status >= 500) console.error(error);
  res.status(status).json({ success: false, message, ...(error.details ? { details: error.details } : error.name === 'ZodError' ? { details: error.issues?.map((issue) => ({ path: issue.path, message: issue.message })) } : {}), ...(process.env.NODE_ENV !== 'production' && status >= 500 ? { stack: error.stack } : {}) });
}
