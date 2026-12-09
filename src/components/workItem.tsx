import type { Job } from '../data/data'
import useInView from '../hooks/useInView'

function WorkItem({ job }: { job: Job }) {
	const dates = `${job.startDate} - ${job.isPresent ? 'Present' : job.endDate}`
	const [ref, inView] = useInView<HTMLDivElement>(0.4)

	return (
		<div
			ref={ref}
			data-visible={inView}
			className="work--item w-full border-b-2 desk:grid desk:grid-cols-[1fr_2fr_1fr] desk:gap-10 text-left text-(--color-highlight) px-6 py-8 opacity-0 
			translate-y-6 
			transition-[opacity,translate] 
			duration-700 
			ease-out 
			data-[visible=true]:opacity-100 
			data-[visible=true]:translate-y-0 
			motion-reduce:opacity-100 
			motion-reduce:translate-y-0 
			motion-reduce:transition-none"
		>
			<div className="work--company desk:col-start-1 desk:row-start-1">
				<h3 className="work--name font-display font-bold text-3xl">{job.name}</h3>
				<p className="work--position italic text-2xl">{job.position}</p>
			</div>

			<div className="work--info desk:col-start-3 desk:row-start-1 desk:text-right">
				<p className="work--location text-lg font-bold">{job.location}</p>
				<p className="work--dates italic text-lg">{dates}</p>
			</div>

			<ul className="work--duties desk:col-start-2 desk:row-start-1 desk:mt-[2rem] list-disc">
				{job.duties.map((duty) => (
					<li key={duty} className='text-lg/5 mb-[8px] tracking-wide'>{duty}</li>
				))}
			</ul>
		</div>
	)
}

export default WorkItem
