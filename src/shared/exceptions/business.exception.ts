import { HttpException, HttpStatus } from '@nestjs/common';
import { ERROR_CODES } from '../constants/error-codes';

export class BusinessException extends HttpException {
  constructor(
    message: string,
    statusCode: HttpStatus = HttpStatus.BAD_REQUEST,
    errorCode?: string,
  ) {
    super(
      {
        statusCode,
        message,
        errorCode: errorCode || ERROR_CODES.INTERNAL_SERVER_ERROR,
      },
      statusCode,
    );
  }
}
