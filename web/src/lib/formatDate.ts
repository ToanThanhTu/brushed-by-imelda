/** "2027-06-12" (a date input value) -> "12/06/2027", for an Australian reader. */
export function formatIsoDateAu(isoDate: string): string {
  const [year, month, day] = isoDate.split('-')
  return year && month && day ? `${day}/${month}/${year}` : isoDate
}

/** Today's date as "YYYY-MM-DD" in the visitor's own time zone. */
export function todayIso(): string {
  const now = new Date()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${now.getFullYear()}-${month}-${day}`
}
