import { Controller, Logger } from '@nestjs/common'
import { Ctx, EventPattern, Payload, RmqContext } from '@nestjs/microservices'
import type { OtpRequestedEvent } from '@vendee-cinema/contracts'

import { RmqService } from '@/infrastructure/rmq'

import { NotificationService } from './notification.service'

@Controller()
export class NotificationController {
	private readonly logger = new Logger(NotificationController.name)

	public constructor(
		private readonly notificationService: NotificationService,
		private readonly rmqService: RmqService
	) {}

	@EventPattern('auth.otp.requested')
	public async otpRequested(
		@Payload() data: OtpRequestedEvent,
		@Ctx() context: RmqContext
	) {
		try {
			await this.notificationService.sendOtp(data)
			this.rmqService.ack(context)
		} catch (error: any) {
			this.logger.error('OTP processing error: ', error.message ?? error)
			this.rmqService.nack(context)
		}
	}
}
