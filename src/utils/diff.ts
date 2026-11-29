export interface DiffItem {
  path: string
  type: 'added' | 'removed' | 'changed'
  oldValue?: any
  newValue?: any
}

export interface JsonDiffResult {
  isValid: boolean
  differences: DiffItem[]
  addedCount: number
  removedCount: number
  changedCount: number
  error?: string
}

function deepCompare(
  obj1: any,
  obj2: any,
  currentPath = '',
  diffs: DiffItem[] = []
): DiffItem[] {
  // If identical values or same references
  if (obj1 === obj2) {
    return diffs
  }

  // Type mismatch or primitive change
  if (
    typeof obj1 !== typeof obj2 ||
    obj1 === null ||
    obj2 === null ||
    typeof obj1 !== 'object'
  ) {
    diffs.push({
      path: currentPath || 'root',
      type: 'changed',
      oldValue: obj1,
      newValue: obj2,
    })
    return diffs
  }

  const keys1 = Object.keys(obj1)
  const keys2 = Object.keys(obj2)
  const allKeys = new Set([...keys1, ...keys2])

  for (const key of allKeys) {
    const nextPath = currentPath ? `${currentPath}.${key}` : key

    if (!(key in obj2)) {
      diffs.push({
        path: nextPath,
        type: 'removed',
        oldValue: obj1[key],
      })
    } else if (!(key in obj1)) {
      diffs.push({
        path: nextPath,
        type: 'added',
        newValue: obj2[key],
      })
    } else {
      deepCompare(obj1[key], obj2[key], nextPath, diffs)
    }
  }

  return diffs
}

export function compareJson(leftJson: string, rightJson: string): JsonDiffResult {
  if (!leftJson.trim() || !rightJson.trim()) {
    return {
      isValid: false,
      differences: [],
      addedCount: 0,
      removedCount: 0,
      changedCount: 0,
      error: 'Both JSON documents must be non-empty',
    }
  }

  let obj1: any
  let obj2: any

  try {
    obj1 = JSON.parse(leftJson)
  } catch (err: any) {
    return {
      isValid: false,
      differences: [],
      addedCount: 0,
      removedCount: 0,
      changedCount: 0,
      error: 'Left document is not valid JSON: ' + err.message,
    }
  }

  try {
    obj2 = JSON.parse(rightJson)
  } catch (err: any) {
    return {
      isValid: false,
      differences: [],
      addedCount: 0,
      removedCount: 0,
      changedCount: 0,
      error: 'Right document is not valid JSON: ' + err.message,
    }
  }

  const differences = deepCompare(obj1, obj2)
  const addedCount = differences.filter((d) => d.type === 'added').length
  const removedCount = differences.filter((d) => d.type === 'removed').length
  const changedCount = differences.filter((d) => d.type === 'changed').length

  return {
    isValid: true,
    differences,
    addedCount,
    removedCount,
    changedCount,
  }
}
