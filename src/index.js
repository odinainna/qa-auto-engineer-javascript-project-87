import { readFileSync } from 'node:fs'
import path from 'node:path'
import parse from './parsers.js'

const getFullPath = (filepath) => path.resolve(process.cwd(), filepath)

const readData = (filepath) => {
  const fullPath = getFullPath(filepath)
  return parse(readFileSync(fullPath, 'utf8'), fullPath)
}

const genDiff = (filepath1, filepath2, format = 'stylish') => {
  const data1 = readData(filepath1)
  const data2 = readData(filepath2)

  return JSON.stringify({ data1, data2, format }, null, 2)
}

export default genDiff
