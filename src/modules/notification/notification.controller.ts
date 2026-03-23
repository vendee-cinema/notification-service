import { Controller, Logger } from '@nestjs/common'
import { Ctx, EventPattern, Payload, RmqContext } from '@nestjs/microservices'
import type {
	EmailChangedEvent,
	PhoneChangedEvent
} from '@vendee-cinema/contracts/account'
import type { OtpRequestedEvent } from '@vendee-cinema/contracts/auth'
import { InjectMetric } from '@willsoto/nestjs-prometheus'
import { Counter, Histogram } from 'prom-client'

import { RmqService } from '@/infrastructure/rmq'

import { NotificationService } from './notification.service'

@Controller()
export class NotificationController {
	private readonly SERVICE_NAME: string

	private readonly logger = new Logger(NotificationController.name)

	public constructor(
		private readonly notificationService: NotificationService,
		private readonly rmqService: RmqService,
		@InjectMetric('rmq_event_processing_duration_seconds')
		private readonly processingDuration: Histogram<string>,
		@InjectMetric('rmq_events_total')
		private readonly eventsTotal: Counter<string>
	) {
		this.SERVICE_NAME = 'notification-service'
	}

	@EventPattern('auth.otp.requested')
	public async otpRequested(
		@Payload() data: OtpRequestedEvent,
		@Ctx() context: RmqContext
	) {
		const event = 'auth.otp.requested'
		const endTimer = this.processingDuration.startTimer({
			service: this.SERVICE_NAME,
			event
		})
		try {
			await this.notificationService.sendOtp(data)
			this.eventsTotal.inc({
				service: this.SERVICE_NAME,
				event,
				status: 'success'
			})
			this.rmqService.ack(context, event)
		} catch (error: any) {
			this.eventsTotal.inc({
				service: this.SERVICE_NAME,
				event,
				status: 'error'
			})
			this.logger.error('OTP processing error: ', error.message ?? error)
			this.rmqService.nack(context, event)
			throw error
		} finally {
			endTimer()
		}
	}

	@EventPattern('account.email.changed')
	public async emailChanged(
		@Payload() data: EmailChangedEvent,
		@Ctx() context: RmqContext
	) {
		const event = 'account.email.changed'
		const endTimer = this.processingDuration.startTimer({
			service: this.SERVICE_NAME,
			event
		})
		try {
			await this.notificationService.sendEmailChange(data)
			this.eventsTotal.inc({
				service: this.SERVICE_NAME,
				event,
				status: 'success'
			})
			this.rmqService.ack(context, event)
		} catch (error: any) {
			this.eventsTotal.inc({
				service: this.SERVICE_NAME,
				event,
				status: 'error'
			})
			this.logger.error('Email change error: ', error.message ?? error)
			this.rmqService.nack(context, event)
		} finally {
			endTimer()
		}
	}

	@EventPattern('account.phone.changed')
	public async phoneChanged(
		@Payload() data: PhoneChangedEvent,
		@Ctx() context: RmqContext
	) {
		const event = 'account.phone.changed'
		const endTimer = this.processingDuration.startTimer({
			service: this.SERVICE_NAME,
			event
		})
		try {
			await this.notificationService.sendPhoneChange(data)
			this.eventsTotal.inc({
				service: this.SERVICE_NAME,
				event,
				status: 'success'
			})
			this.rmqService.ack(context, event)
		} catch (error: any) {
			this.eventsTotal.inc({
				service: this.SERVICE_NAME,
				event,
				status: 'error'
			})
			this.logger.error('Phone change error: ', error.message ?? error)
			this.rmqService.nack(context, event)
		} finally {
			endTimer()
		}
	}
}
