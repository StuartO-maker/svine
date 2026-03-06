document.addEventListener("DOMContentLoaded", () => {
	const menu = document.querySelector(".dropdown-menu");
	if (!menu) {
		return;
	}

	const button = menu.querySelector(".menu-button");
	const list = menu.querySelector(".menu-list");

	if (!button || !list) {
		return;
	}

	const closeMenu = () => {
		menu.classList.remove("is-open");
		button.setAttribute("aria-expanded", "false");
		document.body.classList.remove("menu-open");
	};

	button.addEventListener("click", (event) => {
		event.stopPropagation();
		const isOpen = menu.classList.toggle("is-open");
		button.setAttribute("aria-expanded", isOpen ? "true" : "false");
		document.body.classList.toggle("menu-open", isOpen);
	});

	document.addEventListener("click", (event) => {
		if (!menu.contains(event.target)) {
			closeMenu();
		}
	});

	list.addEventListener("click", (event) => {
		const link = event.target.closest("a");
		if (!link) {
			return;
		}
		event.preventDefault();
		const href = link.getAttribute("href");
		closeMenu();
		setTimeout(() => {
			if (href) {
				window.location.href = href;
			}
		}, 550);
	});

	document.addEventListener("keydown", (event) => {
		if (event.key === "Escape") {
			closeMenu();
		}
	});

	const footer = document.querySelector(".footer-bar");
	if (footer) {
		const updateFooter = () => {
			const doc = document.documentElement;
			const maxScroll = doc.scrollHeight - window.innerHeight;
			const scrollY = window.scrollY || doc.scrollTop;
			const rawProgress = maxScroll > 0 ? scrollY / maxScroll : 0;
			const progress = Math.min(1, Math.max(0, (rawProgress - 0.1) / 0.6));
			footer.style.setProperty("--footer-progress", progress.toFixed(3));
			footer.classList.toggle("is-visible", progress > 0.05);
		};

		let ticking = false;
		const onScroll = () => {
			if (!ticking) {
				ticking = true;
				requestAnimationFrame(() => {
					updateFooter();
					ticking = false;
				});
			}
		};

		updateFooter();
		window.addEventListener("scroll", onScroll, { passive: true });
		window.addEventListener("resize", updateFooter);
	}
});