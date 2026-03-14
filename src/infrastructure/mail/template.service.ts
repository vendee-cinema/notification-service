import { Injectable } from '@nestjs/common'
import { readFileSync } from 'fs'
import { compile, TemplateDelegate } from 'handlebars'
import path from 'path'

@Injectable()
export class TemplateService {
	private cache = new Map<string, TemplateDelegate>()

	public async render(templateName: string, context?: Record<string, any>) {
		if (!this.cache.has(templateName)) {
			const templatePath = path.join(
				process.cwd(),
				'src/infrastructure/mail/templates',
				`${templateName}.hbs`
			)
			const file = readFileSync(templatePath, 'utf-8')
			this.cache.set(templateName, compile(file))
		}
		const template = this.cache.get(templateName)
		return template(context)
	}
}
