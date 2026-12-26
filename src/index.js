import fs from 'node:fs'
import path from 'node:path'
import parse from './parsers.js'
import buildDiff from './buildDiff.js'
import format from './formatters/index.js'

const readData = (filepath) => {
  const absolutePath = path.resolve(process.cwd(), filepath)
  const content = fs.readFileSync(absolutePath, 'utf-8')
  return parse(content, path.extname(absolutePath))
}

const genDiff = (filepath1, filepath2, formatName = 'stylish') => {
  const data1 = readData(filepath1)
  const data2 = readData(filepath2)
  return format(buildDiff(data1, data2), formatName)
}

export default genDiff
