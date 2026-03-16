import { Injectable } from '@nestjs/common'
import type { OtpRequestedEvent } from '@vendee-cinema/contracts'

import { MailService } from '@/infrastructure/mail'
import { SmsService } from '@/infrastructure/sms'

@Injectable()
export class NotificationService {
	public constructor(
		private readonly mailService: MailService,
		private readonly smsService: SmsService
	) {}

	public async sendOtp(data: OtpRequestedEvent) {
		const { code, identifier, type } = data
		if (type === 'EMAIL') await this.mailService.sendOtp(identifier, code)
		else await this.smsService.sendOtp(identifier, code)
	}
}
