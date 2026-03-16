import { Controller, Logger } from '@nestjs/common'
import { Ctx, EventPattern, Payload, RmqContext } from '@nestjs/microservices'
import type {
	EmailChangedEvent,
	OtpRequestedEvent,
	PhoneChangedEvent
} from '@vendee-cinema/contracts'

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

	@EventPattern('account.email.changed')
	public async emailChanged(
		@Payload() data: EmailChangedEvent,
		@Ctx() context: RmqContext
	) {
		try {
			await this.notificationService.sendEmailChange(data)
			this.rmqService.ack(context)
		} catch (error: any) {
			this.logger.error('Email change error: ', error.message ?? error)
			this.rmqService.nack(context)
		}
	}

	@EventPattern('account.phone.changed')
	public async phoneChanged(
		@Payload() data: PhoneChangedEvent,
		@Ctx() context: RmqContext
	) {
		try {
			await this.notificationService.sendPhoneChange(data)
			this.rmqService.ack(context)
		} catch (error: any) {
			this.logger.error('Phone change error: ', error.message ?? error)
			this.rmqService.nack(context)
		}
	}
}
