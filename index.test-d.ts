import {expectType} from 'tsd';
import filenamify = require('.');

expectType<string>(filenamify('<foo/bar>'));
expectType<string>(filenamify('foo:"bar"', {replacement: '🐴'}));
expectType<string>(filenamify('foo.txt', {maxLength: 5, keepExtension: true}));
expectType<string>(filenamify.path('/some/!path'));
expectType<string>(filenamify.path('/some/!path.txt', {keepExtension: true}));
