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

		The name is shortened instead, so the result still fits within `maxLength`. If the extension alone is as long as `maxLength` or longer, the filename is truncated as usual.

		@default false

		@example
		```
		import filenamify = require('filenamify');

		filenamify('a-very-long-filename.csv', {maxLength: 10});
		//=> 'a-very-lon'

		filenamify('a-very-long-filename.csv', {maxLength: 10, keepExtension: true});
		//=> 'a-very.csv'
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
