class ApiError extends Error {
  statusCode: number;
  data: any;
  success: boolean;
  isOperational: boolean;

  constructor(
    statusCode: number,
    message: string = "Something went wrong",
    errors: any = [],
    stack: string = ""
  ) {
    super(message);
    this.statusCode = statusCode;
    this.data = null;
    this.message = message;
    this.success = false;
    this.isOperational = true;

    if (stack) {
      this.stack = stack;
    } else {
      Error.captureStackTrace(this, this.constructor);
    }
  }
}

export { ApiError };
