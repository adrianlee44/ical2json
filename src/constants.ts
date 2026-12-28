// Make sure lines are splited correctly
// http://stackoverflow.com/questions/1155678/javascript-string-newline-character
export const NEW_LINE = /\r\n|\n|\r/;
export const COLON = ':';
export const COMMA = ',';
// const DQUOTE = "\"";
export const SEMICOLON = ';';
export const SPACE = ' ';
export const EQUAL = '=';

// A well-formed quoted parameter value (RFC 5545 §3.2): it opens right after
// "=" or "," and closes right before a delimiter. Stray quotes do not match.
export const QUOTED_PARAM_VALUE = /(?<=[=,])"[^"]*"(?=[;:,]|$)/g;

// RFC 5545 §3.1 recommends folding content lines at 75 octets.
// https://datatracker.ietf.org/doc/html/rfc5545#section-3.1
export const CONTENT_LINE_LENGTH_FOLDED = 75;

// Matches unescaped commas (not preceded by backslash) for splitting multi-values.
export const COMMA_SPLIT = /(?<!\\),/;

// RFC 5545 properties that encode multiple values as a comma-separated list
// within a single content line.
export const MULTI_VALUE_PROPERTIES = new Set([
  'CATEGORIES',
  'EXDATE',
  'FREEBUSY',
  'RDATE',
  'RESOURCES',
]);
