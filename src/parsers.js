import { load } from 'js-yaml'

const parsers = {
  '.json': JSON.parse,
  '.yml': load,
  '.yaml': load,
}

const parse = (content, extension) => {
  const parser = parsers[extension.toLowerCase()]

  if (!parser) {
    throw new Error(`Unsupported file format: ${extension || 'unknown'}`)
  }

  return parser(content)
}

export default parse
