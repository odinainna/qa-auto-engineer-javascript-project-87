import { readFileSync } from 'node:fs'
import path from 'node:path'
import _ from 'lodash'
import parse from './parsers.js'

const getFullPath = (filepath) => path.resolve(process.cwd(), filepath)

const readData = (filepath) => {
  const fullPath = getFullPath(filepath)
  return parse(readFileSync(fullPath, 'utf8'), fullPath)
}

const buildLines = (data1, data2) => {
  const keys = _.sortBy(_.union(Object.keys(data1), Object.keys(data2)))

  return keys.flatMap((key) => {
    const inFirst = Object.hasOwn(data1, key)
    const inSecond = Object.hasOwn(data2, key)

    if (!inSecond) {
      return [`  - ${key}: ${data1[key]}`]
    }
    if (!inFirst) {
      return [`  + ${key}: ${data2[key]}`]
    }
    if (data1[key] === data2[key]) {
      return [`    ${key}: ${data1[key]}`]
    }
    return [`  - ${key}: ${data1[key]}`, `  + ${key}: ${data2[key]}`]
  })
}

const genDiff = (filepath1, filepath2) => {
  const data1 = readData(filepath1)
  const data2 = readData(filepath2)

  return ['{', ...buildLines(data1, data2), '}'].join('\n')
}

export default genDiff
