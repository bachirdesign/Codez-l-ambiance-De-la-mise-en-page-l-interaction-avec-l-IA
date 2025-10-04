(() => {
	const root = document.documentElement;
	const toggle = document.getElementById('theme-toggle');
	const storageKey = 'theme-preference';

	function applyTheme(theme){
		if(theme === 'dark'){
			document.documentElement.setAttribute('data-theme','dark');
			toggle.setAttribute('aria-pressed','true');
			toggle.textContent = '☀️';
		} else {
			document.documentElement.removeAttribute('data-theme');
			toggle.setAttribute('aria-pressed','false');
			toggle.textContent = '🌙';
		}
	}

	function getPreferredTheme(){
		const saved = localStorage.getItem(storageKey);
		if(saved) return saved;
		const media = window.matchMedia('(prefers-color-scheme: dark)');
		return media && media.matches ? 'dark' : 'light';
	}

	// Initialize
	applyTheme(getPreferredTheme());

	// Toggle handler
	toggle.addEventListener('click', () => {
		const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
		const next = isDark ? 'light' : 'dark';
		applyTheme(next);
		try{ localStorage.setItem(storageKey, next); }catch(e){}
	});

	// Keyboard: allow Enter/Space to toggle when button focused (button element already handles this but keep explicit for other controls)
	toggle.addEventListener('keydown', (e) => {
		if(e.key === 'Enter' || e.key === ' '){
			e.preventDefault();
			toggle.click();
		}
	});

	// Fade-in cards with a small stagger, respect prefers-reduced-motion
	function revealCards(){
		const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		const cards = Array.from(document.querySelectorAll('.card'));
		cards.forEach((c,i) => {
			c.setAttribute('data-index', String(i));
			if(prefersReduced){
				c.classList.add('show');
			} else {
				// small timeout to allow CSS transitions to run
				setTimeout(() => c.classList.add('show'), 100 + i * 80);
			}
		});
	}

	if(document.readyState === 'loading'){
		document.addEventListener('DOMContentLoaded', revealCards);
	} else revealCards();

})();
