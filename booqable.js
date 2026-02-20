(function() {
	window._fpEvent = window._fpEvent || [];
	
	function loadFigPii() {
		!function(w,d,u){var n=d.createElement('script');n.crossOrigin='anonymous',n.async='async',n.src=u,d.head.append(n),w._fpEvent=w._fpEvent||[]}(window,document,'https://tracking-cdn.figpii.com/6b9cd1d26d136031ed68ecbd8e94dd0c.js');
	}

	// if hostname is the mainsite do not load FigPii if customer cookie exists, otherwise always load FigPii
	const hostname = window.location.hostname;
	if (hostname === 'booqable.com') {
		const isCustomer = document.cookie.split('; ').find(row => row.startsWith('customer='));
		if (isCustomer === undefined) {
			loadFigPii();
		}
	} else {
		loadFigPii();
	}
})();