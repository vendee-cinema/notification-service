import { Injectable } from '@nestjs/common'
import type { OtpRequestedEvent } from '@vendee-cinema/contracts'

import { MailService } from '@/infrastructure/mail'

@Injectable()
export class NotificationService {
	public constructor(private readonly mailService: MailService) {}

	public async sendOtp(data: OtpRequestedEvent) {
		const { code, identifier, type } = data
		if (type === 'EMAIL') await this.mailService.sendOtp(identifier, code)
		else console.log('SMS')
	}
}
