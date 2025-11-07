export const asyncHandler = (fnHandler) => async (req, res, next) => {
  try {
    await fnHandler(req, res, next);
  } catch (err) {
    console.log(err);
    res.status(500).json({
      success: false,
      status: "error",
      error: {
        code: "INTERNAL_SERVER_ERROR",
        message: "Something went wrong try again later",
      },
    });
  }
};
