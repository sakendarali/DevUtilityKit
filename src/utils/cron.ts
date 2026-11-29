export interface CronFieldInfo {
  name: string
  value: string
  description: string
  allowedRange: string
}

export interface ParsedCron {
  isValid: boolean
  description: string
  fields: CronFieldInfo[]
  nextRuns: Date[]
  error?: string
}

export function parseCronExpression(expression: string): ParsedCron {
  const parts = expression.trim().split(/\s+/)
  if (parts.length !== 5) {
    return {
      isValid: false,
      description: 'Invalid expression',
      fields: [],
      nextRuns: [],
      error: `Standard cron expressions require exactly 5 fields (minute, hour, day-of-month, month, day-of-week). Provided: ${parts.length}`,
    }
  }

  const [min, hour, dom, month, dow] = parts

  const fieldList: CronFieldInfo[] = [
    {
      name: 'Minute',
      value: min,
      description: describeField(min, 'minute', 0, 59),
      allowedRange: '0 - 59',
    },
    {
      name: 'Hour',
      value: hour,
      description: describeField(hour, 'hour', 0, 23),
      allowedRange: '0 - 23',
    },
    {
      name: 'Day of Month',
      value: dom,
      description: describeField(dom, 'day of month', 1, 31),
      allowedRange: '1 - 31',
    },
    {
      name: 'Month',
      value: month,
      description: describeField(month, 'month', 1, 12),
      allowedRange: '1 - 12 (or JAN-DEC)',
    },
    {
      name: 'Day of Week',
      value: dow,
      description: describeField(dow, 'day of week', 0, 6),
      allowedRange: '0 - 6 (0=Sun, 6=Sat)',
    },
  ]

  const description = buildHumanDescription(min, hour, dom, month, dow)
  const nextRuns = calculateNextRuns(min, hour, dom, month, dow, 5)

  return {
    isValid: true,
    description,
    fields: fieldList,
    nextRuns,
  }
}

function describeField(val: string, type: string, min: number, max: number): string {
  if (val === '*') return `Every ${type}`
  if (val.startsWith('*/')) return `Every ${val.slice(2)} ${type}s`
  if (val.includes(',')) return `At ${type}s ${val}`
  if (val.includes('-')) return `From ${type} ${val.split('-')[0]} to ${val.split('-')[1]}`
  return `At ${type} ${val}`
}

function buildHumanDescription(min: string, hour: string, dom: string, month: string, dow: string): string {
  if (min === '*' && hour === '*' && dom === '*' && month === '*' && dow === '*') {
    return 'Runs every minute of every day'
  }
  if (min.startsWith('*/') && hour === '*' && dom === '*' && month === '*' && dow === '*') {
    return `Runs every ${min.slice(2)} minutes`
  }
  if (min === '0' && hour === '*' && dom === '*' && month === '*' && dow === '*') {
    return 'Runs at the beginning of every hour'
  }
  if (min === '0' && hour === '0' && dom === '*' && month === '*' && dow === '*') {
    return 'Runs every day at midnight (00:00)'
  }
  if (min === '0' && hour === '12' && dom === '*' && month === '*' && dow === '*') {
    return 'Runs every day at noon (12:00)'
  }
  if (dow === '1-5' && min === '0' && hour !== '*') {
    return `Runs at ${hour.padStart(2, '0')}:00 on Monday through Friday`
  }

  return `At minute ${min}, hour ${hour}, on day ${dom} of month ${month}, weekday ${dow}`
}

function calculateNextRuns(min: string, hour: string, dom: string, month: string, dow: string, count = 5): Date[] {
  const dates: Date[] = []
  const now = new Date()
  let current = new Date(now.getTime() + 60000)
  current.setSeconds(0, 0)

  let iterations = 0
  while (dates.length < count && iterations < 100000) {
    iterations++
    const m = current.getMinutes()
    const h = current.getHours()
    const d = current.getDate()
    const mon = current.getMonth() + 1
    const w = current.getDay()

    const matchMin = matchCronField(min, m, 0, 59)
    const matchHour = matchCronField(hour, h, 0, 23)
    const matchDom = matchCronField(dom, d, 1, 31)
    const matchMonth = matchCronField(month, mon, 1, 12)
    const matchDow = matchCronField(dow, w, 0, 6)

    if (matchMin && matchHour && matchDom && matchMonth && matchDow) {
      dates.push(new Date(current.getTime()))
    }

    current = new Date(current.getTime() + 60000)
  }

  return dates
}

function matchCronField(field: string, val: number, min: number, max: number): boolean {
  if (field === '*') return true
  if (field.startsWith('*/')) {
    const step = parseInt(field.slice(2), 10)
    return val % step === 0
  }
  if (field.includes(',')) {
    return field.split(',').map((n) => parseInt(n, 10)).includes(val)
  }
  if (field.includes('-')) {
    const [start, end] = field.split('-').map((n) => parseInt(n, 10))
    return val >= start && val <= end
  }
  return parseInt(field, 10) === val
}
