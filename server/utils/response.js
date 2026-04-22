export const sendSuccess = (res, data, message = '', status = 200) => {
  return res.status(status).json({
    success: true,
    data,
    message
  });
};

export const sendError = (res, error, status = 500) => {
  return res.status(status).json({
    success: false,
    error: typeof error === 'string' ? error : error.message
  });
};
