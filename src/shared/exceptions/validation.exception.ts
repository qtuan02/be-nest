import { HttpException, HttpStatus } from '@nestjs/common';
import { ERROR_CODES } from '../constants/error-codes';

export class ValidationException extends HttpException {
  constructor(message: string, errors?: any[]) {
    super(
      {
        statusCode: HttpStatus.BAD_REQUEST,
        message,
        errorCode: ERROR_CODES.VALIDATION_ERROR,
        errors,
      },
      HttpStatus.BAD_REQUEST,
    );
  }
}
