import data from '../data/data'
import ContactForm from './contactForm'

const FOOTER_CONTACTS = ['Email', 'linkedIn', 'Github']

const contacts = FOOTER_CONTACTS
	.map((name) => data.person.contact.find((contact) => contact.name === name))
	.filter((contact) => contact !== undefined)

function Contact() {
	return (
		<div id="Contact" className="contact w-full h-auto flex flex-col text-(--color-dark) py-[1.75rem]">
			<div className="contact--content mx-auto flex w-full min-w-0 max-w-[1320px] flex-col px-5 sm:px-8 lg:px-12 desk:flex-row desk:items-start desk:gap-12">
				<div className="contact--info w-full desk:w-1/2">
					<div className="contact--title font-display font-black text-4xl mb-2 md:text-left">
						<h2>Lets Vibe</h2>
					</div>

					<div className="contact--copy w-full text-left text-lg mb-2">
						<p> Got something you want built? <br/> Drop me a line and let's make it happen or fill out the form! </p>

						<p> I usually respond within a day </p>

					</div>

					<ul className="contact--links flex flex-row flex-wrap border-b-4 desk:border-b-0">
						{contacts.map((contact) => {
							const isMail = contact.link.toLowerCase().startsWith('mailto:')

							return (
								<li key={contact.name} className={`contact--link flex flex-row flex-wrap ${contact.name === 'Email' ? 'w-full justify-start flex-col mb-2' : 'w-12 justify-center'}`}>
									<a
										href={contact.link}
										aria-label={contact.name}
										className={`flex  items-center ${contact.name === 'Email' ? 'flex-row-reverse justify-space' : 'flex-col justify-center ml-2'}`}
										{...(isMail ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
									>
										<img className={`contact--icon h-16 w-16 object-contain mb-2 ${contact.name === 'Email' ? 'hidden' : null}`} src={contact.icon} alt="" />
										<span className={`contact--handle font-display text-lg font-bold ${contact.name != 'Email' ? 'hidden' : null}`}>{contact.handle}</span>
									</a>
								</li>
							)
						})}
					</ul>
				</div>

				<div className="contact--form-wrap w-full desk:w-1/2 desk:border-l-4 desk:pl-4">
					<ContactForm />
				</div>
			</div>
		</div>
	)
}

export default Contact
