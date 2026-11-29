export interface TimestampInfo {
  seconds: number
  milliseconds: number
  iso: string
  utcString: string
  localString: string
  relative: string
  dayOfWeek: string
  timezone: string
}

export function parseTimestamp(input: number | string): TimestampInfo | null {
  let num: number

  if (typeof input === 'string') {
    const trimmed = input.trim()
    if (!trimmed) return null

    // Check if numeric timestamp
    if (/^-?\d+$/.test(trimmed)) {
      num = parseInt(trimmed, 10)
      // If 10 digits or less, assume seconds
      if (Math.abs(num) < 100000000000) {
        num = num * 1000
      }
    } else {
      // Try parsing date string e.g. ISO
      const parsedDate = new Date(trimmed)
      if (isNaN(parsedDate.getTime())) {
        return null
      }
      num = parsedDate.getTime()
    }
  } else {
    num = input
    if (Math.abs(num) < 100000000000) {
      num = num * 1000
    }
  }

  const date = new Date(num)
  if (isNaN(date.getTime())) {
    return null
  }

  const seconds = Math.floor(date.getTime() / 1000)
  const milliseconds = date.getTime()
  const iso = date.toISOString()
  const utcString = date.toUTCString()
  const localString = date.toLocaleString()
  const dayOfWeek = [
    'Sunday',
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
  ][date.getDay()]
  const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone

  return {
    seconds,
    milliseconds,
    iso,
    utcString,
    localString,
    relative: getRelativeTimeString(date),
    dayOfWeek,
    timezone,
  }
}

export function getRelativeTimeString(date: Date): string {
  const now = Date.now()
  const diffSec = Math.floor((date.getTime() - now) / 1000)
  const absDiff = Math.abs(diffSec)
  const isPast = diffSec < 0

  let str = ''
  if (absDiff < 5) {
    return 'just now'
  } else if (absDiff < 60) {
    str = `${absDiff} seconds`
  } else if (absDiff < 3600) {
    const min = Math.floor(absDiff / 60)
    str = `${min} minute${min > 1 ? 's' : ''}`
  } else if (absDiff < 86400) {
    const hours = Math.floor(absDiff / 3600)
    str = `${hours} hour${hours > 1 ? 's' : ''}`
  } else {
    const days = Math.floor(absDiff / 86400)
    str = `${days} day${days > 1 ? 's' : ''}`
  }

  return isPast ? `${str} ago` : `in ${str}`
}
