'use strict';
const trimRepeated = require('trim-repeated');
const filenameReservedRegex = require('filename-reserved-regex');
const stripOuter = require('strip-outer');

// Doesn't make sense to have longer filenames
const MAX_FILENAME_LENGTH = 100;

const reControlChars = /[\u0000-\u001f\u0080-\u009f]/g; // eslint-disable-line no-control-regex
const reRelativePath = /^\.+/;
const reTrailingPeriods = /\.+$/;

const truncate = (string, maxLength, keepExtension) => {
	if (string.length <= maxLength) {
		return string;
	}

	if (keepExtension) {
		// The extension starts at the last period, as long as that period is not the first character.
		const extensionIndex = string.lastIndexOf('.');
		const extension = extensionIndex > 0 ? string.slice(extensionIndex) : '';

		// Keep at least one character of the base name; otherwise fall back to plain truncation.
		if (extension.length > 0 && extension.length < maxLength) {
			return string.slice(0, maxLength - extension.length) + extension;
		}
	}

	return string.slice(0, maxLength);
};

const filenamify = (string, options = {}) => {
	if (typeof string !== 'string') {
		throw new TypeError('Expected a string');
	}

	const replacement = options.replacement === undefined ? '!' : options.replacement;

	if (filenameReservedRegex().test(replacement) && reControlChars.test(replacement)) {
		throw new Error('Replacement string cannot contain reserved filename characters');
	}

	string = string.replace(filenameReservedRegex(), replacement);
	string = string.replace(reControlChars, replacement);
	string = string.replace(reRelativePath, replacement);
	string = string.replace(reTrailingPeriods, '');

	if (replacement.length > 0) {
		string = trimRepeated(string, replacement);
		string = string.length > 1 ? stripOuter(string, replacement) : string;
	}

	string = filenameReservedRegex.windowsNames().test(string) ? string + replacement : string;
	string = truncate(string, typeof options.maxLength === 'number' ? options.maxLength : MAX_FILENAME_LENGTH, options.keepExtension);

	return string;
};

module.exports = filenamify;
