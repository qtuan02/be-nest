import { PipeTransform, Injectable, ArgumentMetadata } from '@nestjs/common';
import { validate } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import { ValidationException } from '../exceptions/validation.exception';

@Injectable()
export class ValidationPipe implements PipeTransform<any> {
  async transform(value: unknown, { metatype }: ArgumentMetadata) {
    if (!metatype || !this.toValidate(metatype)) {
      return value;
    }

    const object = plainToInstance(metatype, value);
    const errors = await validate(object as object);

    if (errors.length > 0) {
      throw new ValidationException('Validation failed', errors);
    }

    return object;
  }

  private toValidate(
    metatype: unknown,
  ): metatype is new (...args: unknown[]) => unknown {
    const types: (new (...args: unknown[]) => unknown)[] = [
      String,
      Boolean,
      Number,
      Array,
      Object,
    ];
    return (
      typeof metatype === 'function' &&
      !types.includes(metatype as new (...args: unknown[]) => unknown)
    );
  }
}
