import { useId, useState } from 'react'
import type { FormEvent } from 'react'

type Status = 'idle' | 'sending' | 'success' | 'error'

const ENDPOINT = 'https://api.web3forms.com/submit'

const fieldClass =
	'w-full rounded-lg border-2 border-(--color-dark) bg-(--color-dark) px-4 py-3 text-lg text-(--color-light) ' +
	'placeholder:text-(--color-light)/50 transition ' +
	'focus:outline-none focus:ring-2 focus:ring-(--color-light) focus:ring-offset-2 focus:ring-offset-(--color-mid) ' +
	'user-invalid:border-red-400'

const ACCESS_KEY = "c7829cae-60ac-4be7-acae-e9f23b431664"

function ContactForm() {
	const [status, setStatus] = useState<Status>('idle')
	const [errorMessage, setErrorMessage] = useState('')

	const nameId = useId()
	const emailId = useId()
	const messageId = useId()

	async function handleSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault()

		if (status === 'sending') return

		if (!ACCESS_KEY) {
			console.error('Contact form: VITE_WEB3FORMS_KEY is missing. Add it to .env and restart the dev server.')
			setErrorMessage('The contact form is not set up yet.')
			setStatus('error')
			return
		}

		const form = event.currentTarget
		const data = new FormData(form)
		data.append('access_key', ACCESS_KEY)
		data.append('subject', 'New message from the portfolio contact form')
		data.append('from_name', 'Portfolio contact form')

		setStatus('sending')
		setErrorMessage('')

		try {
			const response = await fetch(ENDPOINT, {
				method: 'POST',
				headers: { Accept: 'application/json' },
				body: data,
			})
			const result = await response.json()

			if (!response.ok || !result.success) {
				throw new Error(result.message || `HTTP ${response.status}`)
			}

			form.reset()
			setStatus('success')
		} catch (error) {
			console.error('Contact form failed:', error)
			setErrorMessage('Something went wrong. Please try again, or email me directly.')
			setStatus('error')
		}
	}

	return (
		<form className="contact--form flex flex-col gap-4 mt-6 desk:mt-0 text-left" onSubmit={handleSubmit}>
			<div className="contact--field flex flex-col gap-1">
				<label htmlFor={nameId} className="font-display font-bold">Name</label>
				<input id={nameId} name="name" type="text" required autoComplete="name" placeholder="Your name" className={fieldClass} />
			</div>

			<div className="contact--field flex flex-col gap-1">
				<label htmlFor={emailId} className="font-display font-bold">Email</label>
				<input id={emailId} name="email" type="email" required autoComplete="email" placeholder="you@example.com" className={fieldClass} />
			</div>

			<div className="contact--field flex flex-col gap-1">
				<label htmlFor={messageId} className="font-display font-bold">Message</label>
				<textarea id={messageId} name="message" required minLength={10} rows={5} placeholder="What are you working on?" className={`${fieldClass} resize-y`} />
			</div>

			<input
				type="checkbox"
				name="botcheck"
				className="hidden"
				tabIndex={-1}
				autoComplete="off"
				aria-hidden="true"
			/>

			<button type="submit" className="contact--submit bg-(--color-dark) text-(--color-light) rounded-lg py-3 font-display font-black" disabled={status === 'sending'}>
				{status === 'sending' ? 'Sending...' : 'Send'}
			</button>

			<p className="contact--status font-display font-black" role="status" aria-live="polite">
				{status === 'success' && 'Thanks, your message was sent.'}
				{status === 'error' && errorMessage}
			</p>
		</form>
	)
}

export default ContactForm
