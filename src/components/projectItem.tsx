import { useId, useState } from 'react'
import type { Project } from '../data/data'
import useInView from '../hooks/useInView'
import ProjectDialog from './projectDialog'

function ProjectItem({ project }: { project: Project }) {
	const [ref, inView] = useInView<HTMLDivElement>(0.6)
	const [open, setOpen] = useState(false)
	const titleId = useId()

	const projectContainer = `project--item group cursor-pointer w-full border-b-2 text-left text-(--color-light) px-4 py-8 opacity-0 
			translate-y-6 
			transition-[opacity,translate] 
			duration-700 
			ease-out 
			data-[visible=true]:opacity-100 
			data-[visible=true]:translate-y-0 
			motion-reduce:opacity-100 
			motion-reduce:translate-y-0 
			motion-reduce:transition-none`

	return (
		<>
		<div
			ref={ref}
			data-visible={inView}
			onClick={() => setOpen(true)}
			className={projectContainer}
		>

			<div className="project--image-wrapper overflow-hidden mb-4 w-max rounded-lg shadow-[3px_2px_9px_0px_rgba(0,0,0,1)]">
				<img
					className="project--image h-42 max-w-full transition aspect-[1095/512] object-cover object-top group-hover:scale-110"
					src={project.projectImage}
					alt={`${project.name} screenshot`}
					loading="lazy"
				/>


			</div>

			<h3 className="project--name font-display font-bold text-3xl">{project.name}</h3>

			<button
				type="button"
				className="project--more mt-1 inline-flex cursor-pointer items-center gap-1.5 rounded-sm text-(--color-light)/80 underline-offset-4 transition-colors duration-200 hover:text-white hover:underline group-hover:text-white group-hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--color-light)"
				aria-haspopup="dialog"
			>
				View details<span className="sr-only">: {project.name}</span>
				<svg
					xmlns="http://www.w3.org/2000/svg"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					strokeWidth={2}
					strokeLinecap="round"
					strokeLinejoin="round"
					className="h-[1em] w-[1em] shrink-0 transition-transform duration-200 ease-out group-hover:translate-x-1 group-focus-within:translate-x-1 motion-reduce:transition-none motion-reduce:transform-none"
					aria-hidden="true"
				>
					<path d="M5 12h14" />
					<path d="m12 5 7 7-7 7" />
				</svg>
			</button>
		</div>

		<ProjectDialog project={project} open={open} onClose={() => setOpen(false)} titleId={titleId} />
		</>
	)
}

export default ProjectItem
