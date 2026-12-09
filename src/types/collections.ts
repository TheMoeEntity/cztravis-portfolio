/** Items that fall in one calendar month, for "November 2026" groupings. */
export interface MonthGroup<T> {
  /** "2026-11": stable, sortable, used as the React key. */
  key: string;
  /** "November 2026". */
  label: string;
  items: T[];
}
