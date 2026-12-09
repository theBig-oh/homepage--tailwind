import { useEffect, useRef } from 'react';

function useScrollOffset<T extends HTMLElement>(max = 190, speed = 0.5, smooth = 140) {
	const ref = useRef<T>(null);

	useEffect(() => {
		const el = ref.current;
		if (!el) return;

		const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

		let current = 0;
		let target = 0;
		let frame = 0;
		let last = 0;

		const apply = () => {
			el.style.setProperty('--scroll-offset-up', `${current - max}px`);
			el.style.setProperty('--scroll-percent', `${(current / max) * 100}%`);
			el.dataset.scrolling = String(current >= max);
		};

		const tick = (now: number) => {
			const dt = Math.min(now - last, 64);
			last = now;

			const k = 1 - Math.exp(-dt / smooth);
			current += (target - current) * k;

			if (Math.abs(target - current) < 0.05) {
				current = target;
				frame = 0;
			} else {
				frame = requestAnimationFrame(tick);
			}
			apply();
		};

		const onScroll = () => {
			target = Math.min(window.scrollY * speed, max);

			if (reduceMotion || smooth <= 0) {
				current = target;
				apply();
			} else if (!frame) {
				last = performance.now();
				frame = requestAnimationFrame(tick);
			}
		};

		target = Math.min(window.scrollY * speed, max);
		current = target;
		apply();

		window.addEventListener('scroll', onScroll, { passive: true });

		return () => {
			window.removeEventListener('scroll', onScroll);
			cancelAnimationFrame(frame);
		};
	}, [max, speed, smooth]);

	return ref;
}

export default useScrollOffset;
