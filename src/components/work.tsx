import data from '../data/data'
import WorkItem from './workItem'

function Work() {

	return (
		<>
			<div id="work" className={`work w-full h-auto bg-(--color-mid) flex flex-col py-16`}>
				<div className="work--content mx-auto flex w-full min-w-0 max-w-[1320px] flex-col px-5 sm:px-8 lg:px-12">
					<div className={`work--title w-full text-(--color-highlight) text-3xl font-display font-black desk:text-left md:text-4xl`}>
						<h2>Experience</h2>
					</div>

					{data.work.map((job) => (
						<WorkItem key={`${job.name}-${job.startDate}`} job={job} />
					))}
				</div>
			</div>
		</>
	)
}

export default Work;
