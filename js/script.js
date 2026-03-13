document.addEventListener("DOMContentLoaded", () => {
	const observerOptions = { root: null, rootMargin: '0px', threshold: 0.2 };
	
	const observer = new IntersectionObserver((entries, observer) => {
		entries.forEach(entry => {
			if (entry.isIntersecting) {
				entry.target.classList.add('is-visible');
				
				const counters = entry.target.querySelectorAll('.counter');
				counters.forEach(counter => {
					const target = +counter.getAttribute('data-target');
					const duration = 2000; 
					const stepTime = Math.abs(Math.floor(duration / target));
					let current = 0;
					
					const timer = setInterval(() => {
						current += 1;
						counter.innerText = current;
						if (current >= target) {
							counter.innerText = target;
							clearInterval(timer);
						}
					}, stepTime);
					counter.classList.remove('counter');
				});
				
				observer.unobserve(entry.target);
			}
		});
	}, observerOptions);

	document.querySelectorAll('.section-animate').forEach(section => {
		observer.observe(section);
	});

	const modalButtons = document.querySelectorAll('[data-modal-target]');
	const modals = document.querySelectorAll('.modal-overlay');
	const closeButtons = document.querySelectorAll('.modal-close');

	modalButtons.forEach(btn => {
		btn.addEventListener('click', (e) => {
			e.preventDefault();
			const targetId = btn.getAttribute('data-modal-target');
			const modal = document.querySelector(targetId);
			if (modal) {
				modal.classList.add('is-active');
				document.body.style.overflow = 'hidden'; 
			}
		});
	});

	closeButtons.forEach(btn => {
		btn.addEventListener('click', () => {
			btn.closest('.modal-overlay').classList.remove('is-active');
			document.body.style.overflow = ''; 
		});
	});

	modals.forEach(modal => {
		modal.addEventListener('click', (e) => {
			if (e.target === modal) {
				modal.classList.remove('is-active');
				document.body.style.overflow = '';
			}
		});
	});

	if (document.querySelector('.assortment-swiper')) {
		new Swiper('.assortment-swiper', {
			slidesPerView: 'auto', 
			spaceBetween: 30,      
			grabCursor: true,      
			freeMode: false        
		});
	}

	const mapData = {
		cafe: [
			{ coords: [49.970729, 82.620797], name: "Кафе, Лермонтова 50/1" },
			{ coords: [49.948643, 82.614329], name: "Кафе, Ауэзова 22" },
			{ coords: [49.907256, 82.625306], name: "Кафе, Сатпаева 60/2" }
		],
		points: [
			{ coords: [49.948365, 82.612595], name: "Ауэзова, 13 (Ауэзовский павильон)" },
			{ coords: [49.900177, 82.616449], name: "ТД Достык" },
			{ coords: [49.952712, 82.632915], name: "ТД Алем" }
		],
		culinary: [
			{ coords: [49.970729, 82.620797], name: "Кулинария, Лермонтова 50/1" }
		],
		office: [
			{ coords: [49.970729, 82.620797], name: "Центральный офис" }
		]
	};

	const tabs = document.querySelectorAll('.locations__tab');
	const panes = document.querySelectorAll('.locations__pane');
	let ymap;

	if (typeof ymaps !== 'undefined') {
		ymaps.ready(initMap);
	}

	function initMap() {
		ymap = new ymaps.Map("yandex-map", {
			center: [49.948, 82.627], 
			zoom: 13,
			controls: ['zoomControl'] 
		});
		
		ymap.behaviors.disable('scrollZoom');
		updateMapMarks('cafe');
	}

	function updateMapMarks(category) {
		if (!ymap) return;
		
		ymap.geoObjects.removeAll(); 
		
		const points = mapData[category];
		if (points && points.length > 0) {
			points.forEach(point => {
				const placemark = new ymaps.Placemark(point.coords, {
					hintContent: point.name,
					balloonContent: point.name
				}, {
					preset: 'islands#redFoodIcon'
				});
				ymap.geoObjects.add(placemark);
			});
			
			if (points.length > 1) {
				ymap.setBounds(ymap.geoObjects.getBounds(), { 
					checkZoomRange: true, 
					zoomMargin: 30,
					duration: 600 
				});
			} else {
				ymap.panTo(points[0].coords, {
					duration: 500,
					timingFunction: 'ease-in-out'
				}).then(() => {
					ymap.setZoom(15, { duration: 300 });
				});
			}
		}
	}

	tabs.forEach(tab => {
		tab.addEventListener('click', () => {
			if (tab.classList.contains('active')) return;

			const target = tab.getAttribute('data-target');
			const nextPane = document.getElementById('pane-' + target);

			tabs.forEach(t => t.classList.remove('active'));
			tab.classList.add('active');

			panes.forEach(p => p.classList.remove('active'));
			nextPane.classList.add('active');

			updateMapMarks(target);
		});
	});

	const initialPane = document.querySelector('.locations__pane.active');
	if (initialPane) {
		initialPane.style.opacity = '1';
	}

	const burgerBtn = document.getElementById('burger-btn');
	const header = document.querySelector('.header');
	const mobileMenu = document.getElementById('mobile-menu');

	if (burgerBtn && header && mobileMenu) {
		burgerBtn.addEventListener('click', () => {
			header.classList.toggle('menu-open');
			
			if (header.classList.contains('menu-open')) {
				const headerHeight = document.querySelector('.header-top').offsetHeight;
				mobileMenu.style.top = headerHeight + 'px';
				mobileMenu.style.maxHeight = `calc(100vh - ${headerHeight}px)`;
				document.body.style.overflow = 'hidden'; 
			} else {
				document.body.style.overflow = ''; 
			}
		});
	}

	const mobileLinks = document.querySelectorAll('.mobile-menu__link');
	mobileLinks.forEach(link => {
		link.addEventListener('click', () => {
			header.classList.remove('menu-open');
			document.body.style.overflow = '';
		});
	});
	
	const menuBackdrop = document.getElementById('menu-backdrop');
	if (menuBackdrop) {
		menuBackdrop.addEventListener('click', () => {
			header.classList.remove('menu-open');
			document.body.style.overflow = '';
		});
	}
	
	const heroFood = document.querySelector('.hero__food-img');
	if (heroFood) {
		window.addEventListener('scroll', () => {
			const scrolled = window.scrollY;
			heroFood.style.transform = `translateY(${scrolled * 0.25}px)`;
		});
	}
	
window.addEventListener('load', () => {
	const preloader = document.getElementById('preloader');
	if (preloader) {
		setTimeout(() => {
			preloader.classList.add('is-hidden');
			document.body.classList.remove('no-scroll');
		}, 300);
	}
});


	if (typeof Lenis !== 'undefined') {
		const lenis = new Lenis({
			duration: 1.2,
			easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), 
			direction: 'vertical',
			gestureDirection: 'vertical',
			smooth: true,
			mouseMultiplier: 1,  
			smoothTouch: false,   
			touchMultiplier: 2,
			infinite: false,
		});

		function raf(time) {
			lenis.raf(time);
			requestAnimationFrame(raf);
		}

		requestAnimationFrame(raf);
	}
});

