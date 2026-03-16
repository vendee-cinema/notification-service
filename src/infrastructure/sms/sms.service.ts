import { Inject, Injectable } from '@nestjs/common'
import type { Twilio } from 'twilio'
import twilio from 'twilio'

import { SMS_OPTIONS } from './constants'
import type { SmsOptions } from './interfaces'

@Injectable()
export class SmsService {
	private client: Twilio

	constructor(
		@Inject(SMS_OPTIONS)
		private readonly options: SmsOptions
	) {
		this.client = twilio(options.accountSid, options.authToken)
	}

	async send(to: string, message: string) {
		return await this.client.messages.create({
			to,
			messagingServiceSid: this.options.messagingServiceSid,
			body: message
		})
	}

	async sendOtp(to: string, code: string) {
		return await this.send(to, `VendeeCinema confirmation code: ${code}`)
	}

	async sendPhoneChange(to: string, code: string) {
		return await this.send(to, `Phone number change confirmation code: ${code}`)
	}
}
