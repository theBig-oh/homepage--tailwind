import data from '../data/data'
import ProjectItem from './projectItem'

function Projects() {

	return (
		<>
			<div id="projects" className={`projects w-full h-auto bg-(--color-dark) flex flex-col py-16`}>
				<div className="projects--content mx-auto flex w-full min-w-0 max-w-[1320px] flex-col px-5 sm:px-8 lg:px-12">
					<div className={`projects--title w-full text-(--color-light) text-3xl font-display font-black md:text-left md:text-4xl`}>
						<h2>Projects</h2>
					</div>

					<div className="projects--grid grid grid-cols-1 gap-x-8 md:grid-cols-2">
						{data.projects.map((project) => (
							<ProjectItem key={`${project.name}}`} project={project} />
						))}
					</div>
				</div>
			</div>
		</>
	)
}

export default Projects;