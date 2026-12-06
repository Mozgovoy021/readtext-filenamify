declare namespace filenamify {
	interface Options {
		/**
		String to use as replacement for reserved filename characters.

		Cannot contain: `<` `>` `:` `"` `/` `\` `|` `?` `*`

		@default '!'
		*/
		readonly replacement?: string;

		/**
		Truncate the filename to the given length.

		Systems generally allow up to 255 characters, but we default to 100 for usability reasons.

		@default 100
		*/
		readonly maxLength?: number;

		/**
		Keep the file extension when the filename is truncated by `maxLength`.

		Only the part before the extension is shortened, so the result still fits in `maxLength`. If the filename has no extension, or the extension alone would not leave room for at least one character of the name, the filename is truncated as usual.

		@default false

		@example
		```
		import filenamify = require('filenamify');

		filenamify('very_long_filename.txt', {maxLength: 10, keepExtension: true});
		//=> 'very_l.txt'
		```
		*/
		readonly keepExtension?: boolean;
	}
}

/**
Convert a string to a valid filename.

@example
```
import filenamify = require('filenamify');

filenamify('<foo/bar>');
//=> 'foo!bar'

filenamify('foo:"bar"', {replacement: '🐴'});
//=> 'foo🐴bar'
```
*/
declare const filenamify: (string: string, options?: filenamify.Options) => string;

export = filenamify;
