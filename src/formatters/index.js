import stylish from './stylish.js'
import plain from './plain.js'

const formatters = {
  stylish,
  plain,
}

const format = (diff, name) => {
  const formatter = formatters[name]

  if (!formatter) {
    throw new Error(`Unknown format: ${name}`)
  }

  return formatter(diff)
}

export default format
