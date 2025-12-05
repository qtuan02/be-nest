import { Injectable } from '@nestjs/common';
import { LoggerService } from '../../../shared/logger/logger.service';

@Injectable()
export class UserRegisteredHandler {
  constructor(private readonly logger: LoggerService) {}

  handle(data: any) {
    this.logger.log(
      `Processing user registered event: ${JSON.stringify(data)}`,
    );
    // Implement user registered notification logic
  }
}
