import path from 'path';
import test from 'ava';
import filenamify from '.';

test('filnamify()', t => {
	t.is(filenamify('foo/bar'), 'foo!bar');
	t.is(filenamify('foo//bar'), 'foo!bar');
	t.is(filenamify('//foo//bar//'), 'foo!bar');
	t.is(filenamify('foo\\\\\\bar'), 'foo!bar');
	t.is(filenamify('foo/bar', {replacement: '🐴🐴'}), 'foo🐴🐴bar');
	t.is(filenamify('////foo////bar////', {replacement: '(('}), 'foo((bar');
	t.is(filenamify('foo\u0000bar'), 'foo!bar');
	t.is(filenamify('.'), '!');
	t.is(filenamify('..'), '!');
	t.is(filenamify('./'), '!');
	t.is(filenamify('../'), '!');
	t.is(filenamify('foo.bar.'), 'foo.bar');
	t.is(filenamify('foo.bar..'), 'foo.bar');
	t.is(filenamify('foo.bar...'), 'foo.bar');
	t.is(filenamify('con'), 'con!');
	t.is(filenamify('foo/bar/nul'), 'foo!bar!nul');
	t.is(filenamify('con', {replacement: '🐴🐴'}), 'con🐴🐴');
	t.is(filenamify('c/n', {replacement: 'o'}), 'cono');
	t.is(filenamify('c/n', {replacement: 'con'}), 'cconn');
});

test('filenamify.path()', t => {
	t.is(path.basename(filenamify.path(path.join(__dirname, 'foo:bar'))), 'foo!bar');
});

test('filenamify length', t => {
	// Basename length: 152
	const filename = 'this/is/a/very_very_very_very_very_very_very_very_very_very_very_very_very_very_very_very_very_very_very_very_very_very_very_very_very_very_very_long_filename.txt';
	t.is(filenamify(path.basename(filename)), 'very_very_very_very_very_very_very_very_very_very_very_very_very_very_very_very_very_very_very_very_');
	t.is(filenamify(path.basename(filename), {maxLength: 180}), 'very_very_very_very_very_very_very_very_very_very_very_very_very_very_very_very_very_very_very_very_very_very_very_very_very_very_very_long_filename.txt');
});

test('keepExtension option', t => {
	const filename = 'This? This is very long filename that will lose its extension when passed into filenamify, which could cause issues.csv';
	t.is(filenamify(filename), 'This! This is very long filename that will lose its extension when passed into filenamify, which cou');
	t.is(filenamify(filename, {keepExtension: true}), 'This! This is very long filename that will lose its extension when passed into filenamify, which.csv');
	t.is(filenamify(filename, {keepExtension: true}).length, 100);
	t.is(filenamify(filename, {keepExtension: true, maxLength: 10}), 'This! .csv');
	t.is(filenamify(filename, {keepExtension: true, maxLength: 180}), 'This! This is very long filename that will lose its extension when passed into filenamify, which could cause issues.csv');

	// Short enough already
	t.is(filenamify('foo.csv', {keepExtension: true}), 'foo.csv');

	// No extension
	t.is(filenamify('abcdefghij', {keepExtension: true, maxLength: 5}), 'abcde');

	// Only the last extension is kept
	t.is(filenamify('abcdefghij.tar.gz', {keepExtension: true, maxLength: 8}), 'abcde.gz');

	// Extension does not leave room for the name
	t.is(filenamify('ab.cdefghij', {keepExtension: true, maxLength: 5}), 'ab.cd');
	t.is(filenamify('abcdef.ghij', {keepExtension: true, maxLength: 5}), 'abcde');

	// A leading dot is not an extension
	t.is(filenamify('/.abcdefghij', {keepExtension: true, maxLength: 5}), '.abcd');
});
