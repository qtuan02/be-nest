import { Injectable } from '@nestjs/common';
import { LoggerService } from '../../../shared/logger/logger.service';

@Injectable()
export class OrderCreatedHandler {
  constructor(private readonly logger: LoggerService) {}

  handle(data: any) {
    this.logger.log(`Processing order created event: ${JSON.stringify(data)}`);
    // Implement order created notification logic
  }
}
