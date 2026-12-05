/*
 * Alpha-aware picking for the Myriorama collage.
 *
 * Every artwork is a PNG with large transparent regions, but the browser
 * hit-tests the whole bounding box. A press on a transparent pixel therefore
 * grabbed an invisible layer instead of the image actually under the cursor.
 *
 * This script takes over the press: it samples the real alpha value of each
 * layer at the pointer position (top of the stack first) and hands the press
 * to the first visible artwork, so dragging selects what you can see.
 */
(function () {
	"use strict";

	var ALPHA_MIN = 12; // 0-255; ignore near-invisible antialiasing
	var MAX_MAP_SIDE = 1000; // alpha maps stay small enough to hold in memory
	var maps = typeof WeakMap === "function" ? new WeakMap() : null;
	var fallbackMaps = [];
	var CONTROL_SELECTOR = ".muted, #sound-mute, a, button, input, label";

	function clamp(value, min, max) {
		return value < min ? min : value > max ? max : value;
	}

	function cacheMap(img, map) {
		if (maps) {
			maps.set(img, map);
			return;
		}
		fallbackMaps.push({ img: img, map: map });
	}

	function cachedMap(img) {
		if (maps) return maps.get(img);
		for (var i = 0; i < fallbackMaps.length; i++) {
			if (fallbackMaps[i].img === img) return fallbackMaps[i].map;
		}
		return undefined;
	}

	/** Alpha channel of an image, sampled from a scaled canvas copy. */
	function alphaMap(img) {
		if (!img || !img.complete || !img.naturalWidth) return undefined;
		var known = cachedMap(img);
		if (known !== undefined) return known;

		var scale = Math.min(1, MAX_MAP_SIDE / Math.max(img.naturalWidth, img.naturalHeight));
		var w = Math.max(1, Math.round(img.naturalWidth * scale));
		var h = Math.max(1, Math.round(img.naturalHeight * scale));
		var map = null;

		try {
			var canvas = document.createElement("canvas");
			canvas.width = w;
			canvas.height = h;
			var context = canvas.getContext("2d");
			context.drawImage(img, 0, 0, w, h);
			map = { w: w, h: h, data: context.getImageData(0, 0, w, h).data };
		} catch (error) {
			// Cross-origin or tainted canvas: behave like a plain image.
			map = null;
		}

		cacheMap(img, map);
		return map;
	}

	/** Alpha at viewport coordinates, or null when the point is outside the image. */
	function alphaAt(img, x, y) {
		var rect = img.getBoundingClientRect();
		if (rect.width <= 0 || rect.height <= 0) return null;
		if (x < rect.left || x >= rect.right || y < rect.top || y >= rect.bottom) return null;

		var map = alphaMap(img);
		if (!map) return 255;

		var u = clamp(Math.floor(((x - rect.left) / rect.width) * map.w), 0, map.w - 1);
		var v = clamp(Math.floor(((y - rect.top) / rect.height) * map.h), 0, map.h - 1);
		return map.data[(v * map.w + u) * 4 + 3];
	}

	/** Stack order: raised layers first, then document order. */
	function stackedLayers() {
		var nodes = document.querySelectorAll(".draggable");
		var list = [];
		for (var i = 0; i < nodes.length; i++) {
			var z = parseInt(nodes[i].style.zIndex, 10);
			if (isNaN(z)) z = parseInt(window.getComputedStyle(nodes[i]).zIndex, 10);
			if (isNaN(z)) z = 0;
			list.push({ el: nodes[i], z: z, order: i });
		}
		list.sort(function (a, b) {
			if (a.z !== b.z) return b.z - a.z;
			return b.order - a.order;
		});
		return list;
	}

	/** First visible artwork under the point, walking from the front of the stack. */
	function pick(x, y) {
		var ordered = stackedLayers();
		for (var i = 0; i < ordered.length; i++) {
			var layer = ordered[i].el;
			var images = layer.getElementsByTagName("img");
			for (var j = images.length - 1; j >= 0; j--) {
				var alpha = alphaAt(images[j], x, y);
				if (alpha === null) continue;
				if (alpha > ALPHA_MIN) return { el: layer, img: images[j] };
			}
		}
		return null;
	}

	function parentLayer(node) {
		return node && node.closest ? node.closest(".draggable") : null;
	}

	function forward(event, img) {
		var synthetic = new MouseEvent("mousedown", {
			bubbles: true,
			cancelable: true,
			view: window,
			clientX: event.clientX,
			clientY: event.clientY,
			screenX: event.screenX,
			screenY: event.screenY,
			button: 0,
			buttons: 1,
		});
		try {
			Object.defineProperty(synthetic, "which", { value: 1, configurable: true });
		} catch (error) {
			// Older engines derive "which" from the button themselves.
		}
		img.dispatchEvent(synthetic);
	}

	function onMouseDown(event) {
		if (event.defaultPrevented || event.button !== 0) return;
		var target = event.target;
		if (target && target.closest && target.closest(CONTROL_SELECTOR)) return;

		var pressed = parentLayer(target);
		if (!pressed) return;

		var hit = pick(event.clientX, event.clientY);
		if (hit && hit.el === pressed) return; // The visible surface is already on top.

		// The pressed box is transparent here: cancel its invisible drag and hand
		// the press to the artwork that is actually drawn under the cursor.
		event.stopPropagation();
		event.preventDefault();

		if (!hit) return;
		forward(event, hit.img);
	}

	document.addEventListener("mousedown", onMouseDown, true);

	// Warm the alpha maps once the artwork has loaded so the first press is exact.
	function warm() {
		var images = document.querySelectorAll(".draggable img");
		for (var i = 0; i < images.length; i++) alphaMap(images[i]);
	}
	if (window.requestIdleCallback) {
		window.requestIdleCallback(warm, { timeout: 2000 });
	} else {
		window.setTimeout(warm, 1200);
	}
	if (document.readyState === "complete") {
		warm();
	} else {
		window.addEventListener("load", warm);
	}
})();
