import { Controller } from '@nestjs/common';
import { EventPattern, Payload } from '@nestjs/microservices';
import { NotificationsService } from './notifications.service';
import { EVENT_PATTERNS } from '../../shared/constants/event-patterns';

@Controller()
export class NotificationsController {
  constructor(private readonly notificationsService: NotificationsService) {}

  @EventPattern(EVENT_PATTERNS.ORDER_CREATED)
  async handleOrderCreated(@Payload() data: any) {
    return this.notificationsService.handleOrderCreated(data);
  }

  @EventPattern(EVENT_PATTERNS.USER_REGISTERED)
  async handleUserRegistered(@Payload() data: any) {
    return this.notificationsService.handleUserRegistered(data);
  }
}
