import { DateTime } from "luxon";
import katex from "katex";

export default function(eleventyConfig) {
	eleventyConfig.addFilter("readableDate", (dateObj, format, zone) => {
		// Formatting tokens for Luxon: https://moment.github.io/luxon/#/formatting?id=table-of-tokens
		return DateTime.fromJSDate(dateObj, { zone: zone || "utc" }).toFormat(format || "d LLLL yyyy");
	});

	eleventyConfig.addFilter("htmlDateString", (dateObj) => {
		// dateObj input: https://html.spec.whatwg.org/multipage/common-microsyntaxes.html#valid-date-string
		return DateTime.fromJSDate(dateObj, { zone: "utc" }).toFormat('yyyy-LL-dd');
	});

	eleventyConfig.addFilter("latex", (content) => {
		return content
			.replace(/\$\$([\s\S]+?)\$\$/g, (_, equation) => {
				const cleanEquation = equation
					.replace(/<br\s*\/?>/gi, "\n")
					.replace(/&lt;/g, "<")
					.replace(/&gt;/g, ">")
					.replace(/&amp;/g, "&");
				return katex.renderToString(cleanEquation, { throwOnError: false, displayMode: true });
			})
			.replace(/\$([\s\S]+?)\$/g, (_, equation) => {
				const cleanEquation = equation
					.replace(/<br\s*\/?>/gi, " ")
					.replace(/&lt;/g, "<")
					.replace(/&gt;/g, ">")
					.replace(/&amp;/g, "&");
				return katex.renderToString(cleanEquation, { throwOnError: false, displayMode: false });
			});
	});

	// Get the first `n` elements of a collection.
	eleventyConfig.addFilter("head", (array, n) => {
		if(!Array.isArray(array) || array.length === 0) {
			return [];
		}
		if( n < 0 ) {
			return array.slice(n);
		}

		return array.slice(0, n);
	});

	// Return the smallest number argument
	eleventyConfig.addFilter("min", (...numbers) => {
		return Math.min.apply(null, numbers);
	});

	// Return the keys used in an object
	eleventyConfig.addFilter("getKeys", target => {
		return Object.keys(target);
	});

	eleventyConfig.addFilter("filterTagList", function filterTagList(tags) {
		const list = typeof tags === "string" ? [tags] : (tags || []);
		return list.filter(tag => ["all", "posts", "bjjLog"].indexOf(tag) === -1);
	});

	eleventyConfig.addFilter("filterRoutableTags", function filterRoutableTags(tags, collections) {
		return (tags || []).filter(tag =>
			(collections?.[tag] || []).some(item => Boolean(item.url))
		);
	});

	eleventyConfig.addFilter("sortAlphabetically", strings =>
		(strings || []).sort((b, a) => b.localeCompare(a))
	);
};
