import type { Project } from '../data/data'
import Dialog from './dialog'

type ProjectDialogProps = {
	project: Project
	open: boolean
	onClose: () => void
	titleId: string
}

const hostOf = (url: string) => {
	try {
		return new URL(url).hostname
	} catch {
		return url
	}
}

function ProjectDialog({ project, open, onClose, titleId }: ProjectDialogProps) {
	return (
		<Dialog open={open} onClose={onClose} titleId={titleId}>
			<div className="dialog--panel flex flex-col w-[min(90vw,48rem)] min-h-[75vh] bg-(--color-darkest) rounded-lg rounded-t-2xl text-(--color-light) relative">
				<div className="dialog--header relative">
					<img
						className="dialog--image block w-full aspect-[1095/618] object-cover object-top rounded-t-2xl"
						src={project.projectImage}
						alt={`${project.name} screenshot`}
					/>

					<div
						aria-hidden="true"
						className="dialog--fade pointer-events-none absolute inset-x-0 bottom-0 h-3/4 bg-linear-to-t from-(--color-darkest)/100 to-transparent"
					/>

					<button type="button" className="dialog--close
						focus-visible:outline-hidden
						flex 
						items-center 
						justify-center 
						text-4xl 
						leading-none 
						absolute bg-(--color-light)  rounded-full top-2 right-2 w-4 h-4 opacity-85" aria-label="Close" onClick={onClose}>
						<span aria-hidden="true" className="-translate-y-[0.17em] text-(--color-dark)">&times;</span>
					</button>
				</div>

				<div className="dialog--body flex flex-1 flex-col text-left p-3">
					<h2 id={titleId} className="dialog--title mb-3 font-display text-3xl font-black absolute top-[9rem] desk:top-[20rem] desk:text-4xl ">{project.name}</h2>

					<a className="dialog--link absolute top-[11rem] desk:top-[22rem] desk:text-4xl italic text-lg flex items-center gap-1" href={project.url} target="_blank" rel="noopener noreferrer">
						{hostOf(project.url)}
						<span className="sr-only"> (opens in a new tab)</span>
						<svg
							xmlns="http://www.w3.org/2000/svg"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							strokeWidth={2}
							strokeLinecap="round"
							strokeLinejoin="round"
							className="h-[0.9em] w-[0.9em] shrink-0 opacity-80"
							aria-hidden="true"
						>
							<path d="M7 7h10v10" />
							<path d="M7 17 17 7" />
						</svg>
					</a>

					<div className="dialog--section mt-4">
						<h3 className="dialog--heading font-display font-black text-2xl">Highlights</h3>
						<ul className="dialog--list text-lg">
							{project.purpose.map((purp) => (
								<li key={purp}>- {purp}</li>
							))}
						</ul>
					</div>

					<div className="dialog--section mt-auto pt-8">
						<h3 className="dialog--heading">Built with</h3>
						<p className="dialog--stack flex flex-col items-start gap-1">
							<span
								className="dialog--stack-icon h-16 w-16 [&>svg]:h-full [&>svg]:w-full "
								aria-hidden="true"
								dangerouslySetInnerHTML={{ __html: project.frameIcon }}
							/>
							<span>{project.framework}</span>
						</p>
					</div>
				</div>
			</div>
		</Dialog>
	)
}

export default ProjectDialog
