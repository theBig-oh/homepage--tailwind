import bwFace from '../assets/img/bw-face.webp'
import useScrollOffset from '../hooks/useScrollOffset'
import useScrolled from '../hooks/useScrolled'
import data from '../data/data'

const skills = data.person.skillSet
const spanFieldClass = `text-lg md:text-[1.3rem] font-bold font-display capitalize`

function About() {
	 const isScrolled = useScrolled(230);
	const nameRef = useScrollOffset<HTMLDivElement>(200, 0.5, 140);

	return (
		<div id="about" className={`about flex flex-col justify-self-center h-auto w-full transition py-16 bg-(--color-dark) ${isScrolled ? 'pt-8' : 'pt-32'}`}>
			<div className="about--content mx-auto flex w-full min-w-0 max-w-[1320px] flex-col px-5 sm:px-8 lg:px-12 desk:flex-row desk:items-start desk:gap-12">
			<div className="about--left w-full flex flex-col justify-center desk:w-[400px] desk:shrink-0 desk:border-r-[3px] desk:border-(--color-light) desk:pr-12">
				<div
					ref={nameRef}
					className="about--name w-full text-4xl mb-8 font-display font-black translate-y-(--scroll-offset-up) text-[color-mix(in_oklab,var(--color-light-tan)_var(--scroll-percent),var(--color-dark))]"
				>
					<h1>Oscar Medrano</h1>
				</div>

				<div className="about--image w-full flex md:w-1/2 desk:w-full self-center mb-8 ">
					<img src={bwFace} alt="Oscar Medrano portrait" className="h-auto max-w-full rounded-3xl" />
				</div>

				<div className="about--job-title w-full text-3xl font-black">
					<h2>Software Developer</h2>
				</div>
			</div>

			<div className="about--right w-full desk:flex-1 desk:min-w-0 md:text-[1.25rem]">
				<div className="about--bio">
					<p><span className="intro text-xl font-black italic mb-8 md:mb-[1rem] block md:text-2xl">-- NYC-raised and based --</span></p>

					<p>I'm <span className={spanFieldClass}>Oscar Medrano</span>. 
						For the past 8+ years, I have been 
						building products end to end in Vue, React and TypeScript, 
						mostly for consumer brands like 
						<br/>  
						<span className={spanFieldClass}> people</span>, 
						<span className={spanFieldClass}> inStyle</span>, 
						<span className={spanFieldClass}> the spruce</span> and 
						<span className={spanFieldClass}> Food&amp;Wine</span>.
					</p>
					<br/>
					<p>Not being a stranger to <span className={spanFieldClass}> A.I. </span> 
						as it is part of the daily workflow, with 
						<span className={spanFieldClass}> claude code</span>, 
						<span className={spanFieldClass}> cursor</span>, 
						<span className={spanFieldClass}> windsurf </span> and 
						<span className={spanFieldClass}> chatGPT </span> in the mix. 
						Most recently, I developed an AI workflow to cut development time by 20% at People Inc.
					</p>

					<br/>
					<p>Tech has been part of life long before the career started with coding simple IRC scripts at age 10, 
						to building custom PC's and attaining 
						<span className={spanFieldClass}> CompTIA A+ </span> 
						certification. Off the clock, it's 
						<span className={spanFieldClass}> Music </span>, 
						which explains why half my side projects are music related.
					</p>
					<br/>
					<p>Quality work and fast turnaround is always a 
						<span> priority </span>. So let's get in 
						<span> contact </span> and see what we can accomplish 
						<span> together </span>.
					</p>
					<br/>
					<p>P.S. If you're still reading this, try to find my dog, he's hidden somewhere in this site. --- <span className="hint text-xs">Hint: The logo</span></p>
					
					<p className="sig text-xl font-black font-display mt-6">Oscar Medrano</p>
				</div>

				<div className="about--skills mt-8">
					<h3 className="text-xl font-display font-black w-full">Skills:</h3>

					<ul className="skills--list flex flex-row flex-wrap w-full justify-center">
						{skills.map((skill) => (
							<li key={skill.name} className="skills--item w-24 mb-2">
								<span
									className="skills--icon w-16 flex justify-self-center"
									aria-hidden="true"
									dangerouslySetInnerHTML={{ __html: skill.icon }}
								/>
								<p className="skills--name font-bold font-display text-lg ">{skill.name}</p>
							</li>
						))}
					</ul>
				</div>

			</div>
			</div>
		</div>

	)

}

export default About;