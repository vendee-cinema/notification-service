import { ConfigService } from '@nestjs/config'

import type { SmsOptions } from '@/infrastructure/sms/interfaces'

export function getTwilioConfig(config: ConfigService): SmsOptions {
	return {
		accountSid: config.get('twilio.accountSid'),
		verificationServiceSid: config.get('twilio.verificationServiceSid'),
		messagingServiceSid: config.get('twilio.messagingServiceSid'),
		authToken: config.get('twilio.authToken'),
		sender: config.get('twilio.sender')
	}
}
