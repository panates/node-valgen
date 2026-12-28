interface Entry {
  rule: unknown;
  output: object;
  /** `true` until the rule is done with the input. */
  active: boolean;
  /** The entry an earlier rule made for the same input. */
  previous?: Entry;
}

/**
 * The objects `isObject` has converted, or is converting, in one validation
 * run with `detectCircular` on.
 */
export class CircularMap {
  private _entries = new Map<object, Entry>();
  /** The inputs in the order they were added, so `rollback()` can undo them. */
  private _log: object[] = [];

  /**
   * Finds the output already made for an input.
   *
   * An input that is still being converted is a cycle, whichever rule meets
   * it. It must match by input alone: a `forwardRef()` may build a new rule on
   * every call, which would never match and recurse forever. An input that is
   * done is only a match for the rule that converted it; another rule has to
   * validate it itself.
   * @param input - The input object.
   * @param rule - The rule that is about to convert it.
   * @returns The output, or `undefined` when the rule must convert the input.
   */
  find(input: object, rule: unknown): object | undefined {
    let entry = this._entries.get(input);
    while (entry) {
      if (entry.active || entry.rule === rule) return entry.output;
      entry = entry.previous;
    }
  }

  /**
   * Records that a rule starts to convert an input.
   * @param input - The input object.
   * @param rule - The rule that converts it.
   * @param output - The object the result is written to.
   * @returns The entry; set its `active` to `false` when the rule is done.
   */
  add(input: object, rule: unknown, output: object): { active: boolean } {
    const previous = this._entries.get(input);
    const entry: Entry = { rule, output, active: true, previous };
    this._entries.set(input, entry);
    this._log.push(input);
    return entry;
  }

  /** The number of entries, to pass to `rollback()` later. */
  get size(): number {
    return this._log.length;
  }

  /**
   * Removes the entries added after a point, for a rule whose result is
   * thrown away.
   * @param size - The `size` at that point.
   */
  rollback(size: number): void {
    while (this._log.length > size) {
      const input = this._log.pop()!;
      const previous = this._entries.get(input)!.previous;
      if (previous) this._entries.set(input, previous);
      else this._entries.delete(input);
    }
  }
}
