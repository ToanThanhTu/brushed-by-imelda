const NUMERALS: [number, string][] = [
  [10, 'X'],
  [9, 'IX'],
  [5, 'V'],
  [4, 'IV'],
  [1, 'I'],
]

/** 1 -> "I", 4 -> "IV". Used for the numbered steps, which never exceed a handful. */
export function toRoman(value: number): string {
  let remaining = value
  let result = ''
  for (const [amount, numeral] of NUMERALS) {
    while (remaining >= amount) {
      result += numeral
      remaining -= amount
    }
  }
  return result
}
