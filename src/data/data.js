import reactGuitarImg from '../assets/img/reactguitar.webp';
import guitarReduxImg from '../assets/img/guitarredux.webp';
import wordleImg from '../assets/img/wordle.webp';
import evenHubImg from '../assets/img/evenhub.webp';
import emailIcon from '../assets/img/email.webp';
import linkedInIcon from '../assets/img/linkedIn.webp';
import gitIcon from '../assets/img/gitBlack.webp';
import jsIcon from '../assets/svg/JavaScript.svg?raw';
import htmlIcon from '../assets/svg/HTML5.svg?raw';
import cssIcon from '../assets/svg/CSS3.svg?raw';
import reactIcon from '../assets/svg/React.svg?raw';
import vueIcon from '../assets/svg/Vuejs.svg?raw';
import javaIcon from '../assets/svg/Java.svg?raw';
import tsIcon from '../assets/svg/TypeScript.svg?raw';
import tailIcon from '../assets/svg/tailwind.svg?raw';

var data = {
	person: {
		name: ['Oscar', 'Medrano'],
		position: ['front end developer', 'web developer', 'UX developer'],
		location: ['new york city', 'new york', 'nyc', 'bronx', 'queens'],
		contact: [
			{
				name: 'Email',
				link: 'mailTo:Oscar@TheBigOh.net',
				handle: 'Oscar@TheBigOh.net',
				icon: emailIcon,
			},
			{
				name: 'linkedIn',
				link: 'https://www.linkedin.com/in/oscarmedrano/',
				handle: 'LinkedIn',
				icon: linkedInIcon,
			},
			{
				name: 'Github',
				link: 'http://github.com/thebig-oh',
				handle: 'Github',
				icon: gitIcon,
			}
		],
		skillSet: [
			{
				name: 'JS/ES6',
				icon: jsIcon,
				level: 8.75,
			},
			{
				name: 'HTML5',
				icon: htmlIcon,
				level: 9,
			},
			{
				name: 'CSS',
				icon: cssIcon,
				level: 10,
			},
			{
				name: 'ReactJS',
				icon: reactIcon,
				level: 7.5,
			},
			{
				name: 'VueJS',
				icon: vueIcon,
				level: 7,
			},
			{
				name: 'Java',
				icon: javaIcon,
				level: 10,
			},
			{
				name: 'Tailwind',
				icon: tailIcon,
				level: 10,
			},
		],
	},
	work: [
		{
			name: 'People Inc.',
			position: 'Software Developer',
			location: 'New York, New York',
			startDate: 'Feb 2019',
			endDate: 'Oct 2026',
			isPresent: false,
			duties: [
				'Built Java/Spring controllers that turn CMS documents and GraphQL data into XML templates shared across 20+ brands. Owned error handling, reviews and deploys.',
				'Built components end to end with Vue.js, React and Node.js, using an AI agentic workflow.',
				'Shipped Figma designs to WCAG standards with designers and PMs on People, InStyle, The Spruce and Food & Wine.',
				'Built an AI development lifecycle that raised developer productivity 20% and cut token cost: AI code reviews, API-pulled mock data, automated dependency upgrades.',
			],
		},
		{
			name: 'Brickwork Software',
			position: 'Front End Developer',
			location: 'New York, New York',
			startDate: 'May 2017',
			endDate: 'July 2018',
			isPresent: false,
			duties: [
				'Worked with high-end fashion clients like Chanel, Saks and David Yurman on online-to-in-store conversions.',
				'Built React components and CSS3 styling to match client designs.',
				'Debugged the Ruby/Rails back end and JavaScript/CSS front end.',
				'Found ways to streamline how client projects were implemented.',
			],
		},
		{
			name: 'Freelance',
			position: 'Web Developer / Graphic Artist',
			location: 'New York, New York',
			startDate: 'July 2014',
			endDate: null,
			isPresent: true,
			duties: [
				'Designed and built custom websites for clients.',
				'Created logos, layouts and graphic assets in Illustrator.',
				'Hosted and maintained sites on personal servers.',
			],
		},
	],
	projects: [
		{
			name: 'BikeShare Viewer',
			codeName: 'bikeshare',
			url: 'https://hub.evenrealities.com/landing?package_id=com.omedrano.citibikemap',
			framework: 'TypeScript',
			frameIcon: tsIcon,
			purpose: [
				'Available for the Even Realities G2 glasses, using the ER design system.',
				'Supports multiple cities that use a bike share service.',
				'Real Time data from Bikeshare providers APIs.',
			],
			projectImage: evenHubImg,
		},
		{
			name: 'Guitar Tools',
			codeName: 'guitartools',
			url: 'http://reactguitar.thebigoh.net',
			framework: 'ReactJS',
			frameIcon: reactIcon,
			purpose: [
				'Wanted to help guitarists find their way around the fretboard with music theory',
				'Custom tuning options, along with presets',
				'Made with "Responsive Design" in mind.',
			],
			projectImage: reactGuitarImg,
		},
		{
			name: 'Harmonic Visualizer',
			codeName: 'harmvis',
			url: 'http://guitarredux.thebigoh.net',
			framework: 'Vanilla JS / No Framework',
			frameIcon: jsIcon,
			purpose: [
				'Helping guitarists learn where the nearest harmonic is for different positions on the fretboard',
				'Stylized to look like a marshalls amp',
				'Made with Vanilla JS only. Desktop Only',
			],
			projectImage: guitarReduxImg,
		},
		{
			name: 'Not Wordle',
			codeName: 'wordle',
			url: 'http://wordle.thebigoh.net',
			framework: 'ReactJS',
			frameIcon: reactIcon,
			purpose: [
				"...It's Wordle",
				'Built using Vite, ReactJS, and SCSS',
				'Can retry as many times as you want',
			],
			projectImage: wordleImg,
		},
	],
};

export default data;
