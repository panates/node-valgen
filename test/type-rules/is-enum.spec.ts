import { expect } from 'expect';
import { vg } from 'valgen';

describe('isEnum', () => {
  it('should validate value', () => {
    expect(vg.isEnum('a')('a')).toStrictEqual('a');
    expect(vg.isEnum(['a', 'b'])('a')).toStrictEqual('a');
    expect(vg.isEnum(['a', 'b'])('b')).toStrictEqual('b');
    expect(() => vg.isEnum(['a', 'b'])('c')).toThrow('must be one of');
    expect(() => vg.isEnum(['a', 'b'])(undefined as any)).toThrow(
      'must be one of',
    );
    expect(() => vg.isEnum(['a', 'b'])(null as any)).toThrow('must be one of');
  });

  it('should validate value using TypeScript enums', () => {
    enum Enum1 {
      a = 0,
      b = 1,
    }
    enum Enum2 {
      a = 'a',
      b = 'b',
    }
    expect(vg.isEnum(Enum1)(0)).toStrictEqual(0);
    expect(vg.isEnum(Enum2)('a')).toStrictEqual('a');
  });

  it('should include the enum name in the error message when given', () => {
    expect(() => vg.isEnum(['a', 'b'], { enumName: 'Suit' })('c')).toThrow(
      'must be one of enumeration member (Suit)',
    );
  });

  it('should validate case-insensitively when caseInSensitive is true', () => {
    const fn = vg.isEnum(['A', 'B'], { caseInSensitive: true });
    expect(fn('a')).toStrictEqual('a');
    expect(fn('b')).toStrictEqual('b');
    expect(() => fn('c')).toThrow('must be one of');
  });

  it('should match values strictly, not by their string form', () => {
    expect(() => vg.isEnum([1, 2])('1')).toThrow('must be one of');
    expect(() => vg.isEnum(['true'])(true)).toThrow('must be one of');
    expect(vg.isEnum([1, 2])(2)).toStrictEqual(2);
  });

  it('should not accept Object.prototype member names', () => {
    const fn = vg.isEnum(['a']);
    expect(() => fn('toString')).toThrow('must be one of');
    expect(() => fn('constructor')).toThrow('must be one of');
    expect(() => fn('__proto__')).toThrow('must be one of');
  });
});
