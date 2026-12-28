import { expect } from 'expect';
import { isArray, isBoolean, isInteger, isString, vg } from 'valgen';

describe('isArray', () => {
  it('should validate value is an array', () => {
    expect(isArray([true])).toStrictEqual([true]);
    expect(isArray([1])).toStrictEqual([1]);
    expect(() => isArray(undefined)).toThrow('Value must be an array');
    expect(() => isArray(null)).toThrow('Value must be an array');
    expect(() => isArray(5 as any)).toThrow('Value must be an array');
    expect(() => isArray(NaN as any)).toThrow('Value must be an array');
  });

  it('should validate items according to item rule', () => {
    expect(vg.isArray(isInteger)([1, 2])).toStrictEqual([1, 2]);
    expect(() => vg.isArray(isInteger)(['1', '2'])).toThrow(
      'Item at index [0] is not valid. Value must be a valid integer value',
    );
  });

  it('should append the index to an already-set parent location', () => {
    const codec = vg.isObject({ items: vg.isArray(isInteger) });
    try {
      codec({ items: ['1'] } as any);
      throw new Error('should have thrown');
    } catch (e: any) {
      expect(e.issues[0].location).toStrictEqual('items[0]');
    }
  });

  it('should coerce a non-array value into a single-item array', () => {
    expect(vg.isArray(isString)('a' as any, { coerce: true })).toStrictEqual([
      'a',
    ]);
  });

  it('should coerce value to array', () => {
    expect(vg.isArray(isBoolean)([1], { coerce: true })).toStrictEqual([true]);
    expect(vg.isArray(isString)([false, '1'], { coerce: true })).toStrictEqual([
      'false',
      '1',
    ]);
  });

  describe('onFail', () => {
    const messages = (r: any) => r.errors?.map((e: any) => e.message);

    it('should be called for an item failure, keeping the index prefix', () => {
      const seen: string[] = [];
      const r = vg.isArray(isInteger).silent([1, 'x'] as any, {
        onFail: issue => {
          seen.push(`${issue.location}: ${issue.message}`);
          return 'custom';
        },
      });
      expect(seen).toStrictEqual([
        '<Array>[1]: Value must be a valid integer value',
      ]);
      expect(messages(r)).toStrictEqual([
        'Item at index [1] is not valid. custom',
      ]);
    });

    it('should discard an item failure when it returns a falsy value', () => {
      const r = vg
        .isArray(isInteger)
        .silent(['x'] as any, { onFail: () => '' });
      expect(r.errors).toStrictEqual(undefined);
    });

    it('should merge an object it returns', () => {
      const r = vg.isArray(isInteger).silent(['x', 'y'] as any, {
        onFail: issue =>
          (issue.index ? { code: 1 } : { code: 0, message: 'custom' }) as any,
      });
      expect(r.errors?.map(e => [e.code, e.message])).toStrictEqual([
        [0, 'Item at index [0] is not valid. custom'],
        [
          1,
          'Item at index [1] is not valid. Value must be a valid integer value',
        ],
      ]);
    });

    it('should be called once, with one prefix, for nested arrays', () => {
      let calls = 0;
      const rule = vg.isArray(vg.isObject({ a: vg.isArray(isInteger) }));
      const input: any = [{ a: [] }, { a: [1, 2, 'x'] }];
      const r = rule.silent(input, {
        onFail: () => {
          calls++;
          return 'custom';
        },
      });
      expect(calls).toStrictEqual(1);
      expect(messages(r)).toStrictEqual([
        'Item at index [2] is not valid. custom',
      ]);
      expect(messages(rule.silent(input))).toStrictEqual([
        'Item at index [2] is not valid. Value must be a valid integer value',
      ]);
    });

    it('should let the onFail of the item rule replace the message', () => {
      const r = vg
        .isArray(vg.isInteger({ onFail: () => 'own' }))
        .silent(['x'] as any, { onFail: () => 'custom' });
      expect(messages(r)).toStrictEqual(['own']);
    });
  });
});
