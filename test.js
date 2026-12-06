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

test('filenamify length with keepExtension', t => {
	const unsafeName = 'This? This is very long filename that will lose its extension when passed into filenamify, which could cause issues.csv';
	const safeName = filenamify(unsafeName, {keepExtension: true});
	t.is(safeName, 'This! This is very long filename that will lose its extension when passed into filenamify, which.csv');
	t.is(safeName.length, 100);

	// Off by default, for backwards compatibility
	t.is(filenamify(unsafeName), 'This! This is very long filename that will lose its extension when passed into filenamify, which cou');

	t.is(filenamify('very_long_filename.txt', {maxLength: 10, keepExtension: true}), 'very_l.txt');
	t.is(filenamify('archive.tar.gz', {maxLength: 10, keepExtension: true}), 'archive.gz');

	// Not truncated
	t.is(filenamify('foo.txt', {maxLength: 7, keepExtension: true}), 'foo.txt');

	// No extension
	t.is(filenamify('very_long_filename', {maxLength: 10, keepExtension: true}), 'very_long_');

	// Extension leaves no room for the name
	t.is(filenamify('foo.txt', {maxLength: 4, keepExtension: true}), 'foo.');
	t.is(filenamify('foo.verylongextension', {maxLength: 10, keepExtension: true}), 'foo.verylo');

	t.is(path.basename(filenamify.path(path.join(__dirname, 'very_long:filename.txt'), {maxLength: 10, keepExtension: true})), 'very_l.txt');
});
