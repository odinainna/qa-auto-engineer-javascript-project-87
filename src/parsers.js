import path from 'node:path'

const parsers = {
  '.json': JSON.parse,
}

const parse = (content, filepath) => {
  const extension = path.extname(filepath).toLowerCase()
  const parser = parsers[extension]

  if (!parser) {
    throw new Error(`Unsupported file format: ${extension || filepath}`)
  }

  return parser(content)
}

export default parse
