import { Injectable } from '@nestjs/common'
import type {
	EmailChangedEvent,
	PhoneChangedEvent
} from '@vendee-cinema/contracts/account'
import type { OtpRequestedEvent } from '@vendee-cinema/contracts/auth'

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

	public async sendEmailChange(data: EmailChangedEvent) {
		const { email, code } = data
		return await this.mailService.sendEmailChange(email, code)
	}

	public async sendPhoneChange(data: PhoneChangedEvent) {
		const { phone, code } = data
		return await this.smsService.sendPhoneChange(phone, code)
	}
}
