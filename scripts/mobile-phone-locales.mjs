/*
 * Writes src/helpers/mobile-phone-locales.ts, the table that tells
 * isMobilePhone which locales to try first. Run it with
 * `pnpm run phone-locales` after an update of @browsery/validator.
 *
 * The library does not export its patterns, so they are taken from the calls
 * it makes. For each pattern the script works out which calling codes, and
 * which first digit and length, it can match.
 */
import fs from 'node:fs';
import validatorJS from '@browsery/validator';

const TARGET = new URL(
  '../src/helpers/mobile-phone-locales.ts',
  import.meta.url,
);
const DIGITS = [...'0123456789'];
/** Stands for any character. `x` is one that no phone number has. */
const ANY = [...DIGITS, ...'+-() ./x'];
const MIN_LENGTH = 5;
const MAX_LENGTH = 18;

/** Returns the pattern the library tests for a locale. */
function patternOf(locale) {
  const original = RegExp.prototype.test;
  let pattern;
  RegExp.prototype.test = function (input) {
    pattern = this;
    return original.call(this, input);
  };
  try {
    validatorJS.isMobilePhone('0', locale);
  } finally {
    RegExp.prototype.test = original;
  }
  if (!pattern || pattern.flags)
    throw new Error(`Can not read the pattern of ${locale}`);
  return pattern.source;
}

/** Parses the part of the regular expression syntax the patterns use. */
function parse(source) {
  let i = 0;
  const alternatives = () => {
    const list = [[]];
    while (i < source.length && source[i] !== ')') {
      if (source[i] === '|') {
        i++;
        list.push([]);
      } else list.at(-1).push(quantified());
    }
    return list;
  };
  const quantified = () => {
    const node = atom();
    const m = /^(?:([?*+])|\{(\d+)(,?)(\d*)\})\??/.exec(source.slice(i));
    if (!m) return node;
    i += m[0].length;
    let [min, max] = { '?': [0, 1], '*': [0, 99], '+': [1, 99] }[m[1]] ?? [];
    if (!m[1]) {
      min = +m[2];
      max = m[3] ? +(m[4] || 99) : min;
    }
    return { min, max, node };
  };
  const atom = () => {
    const c = source[i];
    if (c === '^' || c === '$') {
      i++;
      return { anchor: c };
    }
    if (c === '(') {
      const m = /^\((\?:|\?=|\?!)?/.exec(source.slice(i));
      i += m[0].length;
      const group = alternatives();
      i++;
      // A lookahead only narrows the match, so leaving it out is safe.
      return { group: m[1] === '?=' || m[1] === '?!' ? [[]] : group };
    }
    const m = /^(?:\[(?:\\.|[^\]\\])*\]|\\.|[^\\])/.exec(source.slice(i));
    i += m[0].length;
    const one = new RegExp(`^${m[0]}$`);
    return { chars: new Set(ANY.filter(x => one.test(x))) };
  };
  const result = alternatives();
  if (i !== source.length) throw new Error(`Can not parse ${source}`);
  return result;
}

/** Returns the positions of `input` a match can end at. */
function walk(node, positions, input) {
  if (node.anchor) {
    const at = node.anchor === '^' ? 0 : input.length;
    return new Set(positions.has(at) ? [at] : []);
  }
  if (node.chars) {
    const out = new Set();
    for (const p of positions)
      if (p < input.length && input[p].some(c => node.chars.has(c)))
        out.add(p + 1);
    return out;
  }
  if (node.group) {
    const out = new Set();
    for (const items of node.group) {
      let current = positions;
      for (const item of items) current = walk(item, current, input);
      for (const p of current) out.add(p);
    }
    return out;
  }
  const out = new Set(node.min ? [] : positions);
  let current = positions;
  for (let n = 1; n <= node.max && current.size; n++) {
    current = walk(node.node, current, input);
    if (n >= node.min) for (const p of current) out.add(p);
  }
  return out;
}

/** Whether a pattern can match a text of this length that starts so. */
function canMatch(group, start, length) {
  const input = Array.from({ length }, (_, i) =>
    i < start.length ? [start[i]] : ANY,
  );
  const positions = new Set(Array.from({ length: length + 1 }, (_, i) => i));
  return walk({ group }, positions, input).size > 0;
}

const LENGTHS = Array.from(
  { length: MAX_LENGTH - MIN_LENGTH + 1 },
  (_, i) => i + MIN_LENGTH,
);

/** The shortest digits after `+` that all lead to a possible match. */
function codesOf(group) {
  const possible = code => LENGTHS.some(n => canMatch(group, '+' + code, n));
  const expand = code => {
    if (!possible(code)) return [];
    if (code.length === 3) return [code];
    const codes = DIGITS.flatMap(d => expand(code + d));
    return codes.length === 10 && codes.every(c => c.length === code.length + 1)
      ? [code]
      : codes;
  };
  return DIGITS.flatMap(expand);
}

/** Pairs of first digit and length (base 36) of a number without `+`. */
function shapesOf(group) {
  return DIGITS.flatMap(d =>
    LENGTHS.filter(n => canMatch(group, d, n)).map(n => d + n.toString(36)),
  );
}

const rows = validatorJS.isMobilePhoneLocales.map(locale => {
  const group = parse(patternOf(locale));
  const entry = `${codesOf(group).join(' ')}|${shapesOf(group).join('')}`;
  return `  '${locale}': '${entry}',`;
});

fs.writeFileSync(
  TARGET,
  `// Written by scripts/mobile-phone-locales.mjs. Do not edit it by hand.

/**
 * The numbers each locale can accept: the first digits after \`+\`, then, after
 * the \`|\`, pairs of first digit and length (base 36) for a number without \`+\`.
 */
export const MOBILE_PHONE_LOCALES: Record<string, string> = {
${rows.join('\n')}
};
`,
);
