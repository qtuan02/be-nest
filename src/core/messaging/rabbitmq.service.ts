import { Injectable, Inject } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class RabbitMQService {
  constructor(@Inject('RABBITMQ_SERVICE') private client: ClientProxy) {}

  async send(pattern: string, data: any): Promise<any> {
    return firstValueFrom(this.client.send(pattern, data));
  }

  emit(pattern: string, data: any): void {
    this.client.emit(pattern, data);
  }
}
