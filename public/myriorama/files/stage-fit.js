/*
 * Stage fitting for the Myriorama collage.
 *
 * The artwork was composed on a wide 1440 x 900 canvas with percentage
 * positions. On a tall phone or a very large display that composition either
 * collapsed into the top of the screen or shrank into a corner.
 *
 * This script keeps the original arrangement — each layer keeps its relative
 * position and proportion — but scales and spreads it to the current viewport:
 *  - every layer is scaled by the geometric mean of the width and height ratios,
 *    so the collage grows on big screens and stays legible on small ones;
 *  - on portrait screens the columns of artwork are spread over the full height
 *    and kept inside the screen, so nothing floats in a black band;
 *  - on landscape screens the composition is simply enlarged from its centre,
 *    overflow included, exactly as the original design bled off the edges.
 */
(function () {
	"use strict";

	var DESIGN = { width: 1440, height: 900 };
	var layers = null;
	var scheduled = false;

	/** Read each layer's rectangle on the original 1440 x 900 canvas. */
	function measureDesign() {
		var container = document.querySelector(".container");
		if (!container) return [];

		var nodes = [].slice.call(container.querySelectorAll(".draggable"));
		nodes.forEach(function (el) {
			el.style.width = "";
			el.style.left = "";
			el.style.top = "";
			el.style.right = "";
			el.style.bottom = "";
		});

		var saved = {
			width: container.style.width,
			height: container.style.height,
			position: container.style.position,
		};
		container.style.position = "relative";
		container.style.width = DESIGN.width + "px";
		container.style.height = DESIGN.height + "px";

		var rects = nodes.map(function (el) {
			return { el: el, x: el.offsetLeft, y: el.offsetTop, w: el.offsetWidth, h: el.offsetHeight };
		});

		container.style.width = saved.width;
		container.style.height = saved.height;
		container.style.position = saved.position;
		return rects;
	}

	/** Keep small layers fully on screen; centre layers that are larger than it. */
	function fitAxis(value, size, limit) {
		if (size >= limit) return (limit - size) / 2;
		return Math.min(Math.max(value, 0), limit - size);
	}

	function apply() {
		if (!layers) layers = measureDesign();
		if (!layers.length) return;

		var vw = window.innerWidth;
		var vh = window.innerHeight;
		var portrait = vh / vw > DESIGN.height / DESIGN.width;
		var scale = Math.sqrt((vw / DESIGN.width) * (vh / DESIGN.height));

		var centers = layers.map(function (item) {
			return (item.y + (item.h || 1) / 2) / DESIGN.height;
		});
		var minCenter = Math.min.apply(null, centers);
		var maxCenter = Math.max.apply(null, centers);
		var span = Math.max(maxCenter - minCenter, 0.0001);

		layers.forEach(function (item, index) {
			var el = item.el;
			var centerX = (item.x + item.w / 2) / DESIGN.width;
			var centerY = portrait ? (centers[index] - minCenter) / span : centers[index];
			// Portrait screens cap the width so type stays readable; wide screens
			// keep the original bleed.
			var width = portrait ? Math.min(item.w * scale, vw) : item.w * scale;

			el.style.width = Math.round(width) + "px";
			el.style.right = "auto";
			el.style.bottom = "auto";

			var height = el.offsetHeight || item.h * (width / item.w || 1);
			var left = centerX * vw - width / 2;
			var top = centerY * vh - height / 2;

			if (portrait) {
				left = fitAxis(left, width, vw);
				top = fitAxis(top, height, vh);
			}

			el.style.left = Math.round(left) + "px";
			el.style.top = Math.round(top) + "px";
		});
	}

	function schedule() {
		if (scheduled) return;
		scheduled = true;
		window.requestAnimationFrame(function () {
			scheduled = false;
			apply();
		});
	}

	function remeasure() {
		layers = measureDesign();
		apply();
	}

	function boot() {
		apply();

		// Layer heights depend on the artwork, so refine the layout once the
		// images have decoded.
		var pending = 0;
		var images = document.querySelectorAll(".draggable img");
		for (var i = 0; i < images.length; i++) {
			if (!images[i].complete) {
				pending += 1;
				images[i].addEventListener("load", function () {
					pending -= 1;
					if (pending <= 0) remeasure();
					else schedule();
				});
			}
		}
		if (pending === 0) remeasure();

		window.addEventListener("resize", schedule);
		window.addEventListener("orientationchange", schedule);
	}

	if (document.readyState === "loading") {
		document.addEventListener("DOMContentLoaded", boot);
	} else {
		boot();
	}
})();
