import { useEffect, useState } from 'react';

function useScrolled(threshold = 230) {
	const [scrolled, setScrolled] = useState(() => window.scrollY > threshold);

	useEffect(() => {
		const onScroll = () => setScrolled(window.scrollY > threshold);

		window.addEventListener('scroll', onScroll, {passive: true});
		console.log('this is scrolling');

		return () => window.removeEventListener('scroll', onScroll);
	}, [threshold])

	return scrolled
}

export default useScrolled;