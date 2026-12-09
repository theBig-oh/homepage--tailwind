import data from '../data/data'
import BigOhLogo from '../assets/svg/thebigoh-logo.svg?react'
import GhostLogo from '../assets/svg/ghost-logo.svg?react'

const QUICK_LINKS = [
	{ label: 'Home', href: '#top' },
	{ label: 'About', href: '#about' },
	{ label: 'Experience', href: '#work' },
	{ label: 'Projects', href: '#projects' },
	{ label: 'Contact', href: '#Contact' },
]

const FOOTER_CONTACTS = ['Email', 'linkedIn', 'Github']

const contacts = FOOTER_CONTACTS
	.map((name) => data.person.contact.find((contact) => contact.name === name))
	.filter((contact) => contact !== undefined)

const linkClass =
	'rounded-md hover:text-white ' +
	'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--color-light)/70 ' +
	'focus-visible:ring-offset-2 focus-visible:ring-offset-(--color-dark)'

const labelClass = 'text-xs uppercase tracking-[0.2em]'

function Footer() {
	return (
		<footer className="footer w-full border-t border-(--color-light)/20 bg-(--color-dark) pt-16 pb-[max(2.5rem,env(safe-area-inset-bottom))] text-left text-(--color-light) sm:pt-20">
			<div className="mx-auto w-full min-w-0 max-w-[1320px] px-5 sm:px-8 lg:px-12">
				<p className="footer--tagline max-w-4xl font-display text-[clamp(2.6rem,8vw,3.25rem)] leading-[0.92] tracking-tight">
					Quality work.<br/>Fast turnaround.
				</p>

				<div className="footer--grid mt-8 grid gap-10 border-t border-(--color-light)/20 pt-10 sm:grid-cols-3">
					<nav aria-label="Footer">
						<p className={labelClass}>/ Quick links</p>
						<ul className="mt-4 space-y-2 text-sm">
							{QUICK_LINKS.map((link) => (
								<li key={link.href}>
									<a href={link.href} className={linkClass}>{link.label}</a>
								</li>
							))}
						</ul>
					</nav>

					<div>
						<p className={labelClass}>/ Contact</p>
						<ul className="mt-4 space-y-2 text-sm">
							{contacts.map((contact) => {
								const isMail = contact.link.toLowerCase().startsWith('mailto:')

								return (
									<li key={contact.name}>
										<a
											href={contact.link}
											className={linkClass}
											{...(isMail ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
										>
											{contact.handle}
											{!isMail && <span className="sr-only"> ({contact.name}, opens in a new tab)</span>}
										</a>
									</li>
								)
							})}
						</ul>
					</div>

					<p className="footer--sig flex items-center gap-3 font-display text-2xl italic tracking-tight sm:justify-end sm:text-6xl">
						<span className="footer--logos flex shrink-0 items-center gap-2">
							<BigOhLogo aria-hidden="true" className="footer--bigoh h-12 w-auto shrink-0 fill-(--color-light) sm:h-10 desk:h-[5rem]" />
							<GhostLogo aria-hidden="true" className="footer--ghost h-12 w-auto shrink-0 fill-(--color-light) sm:h-10 desk:h-[5rem]" />
						</span>
					</p>
				</div>

				<p className="footer--copy mt-12 text-xs">&copy; {new Date().getFullYear()} Oscar Medrano.</p>
			</div>
		</footer>
	)
}

export default Footer
