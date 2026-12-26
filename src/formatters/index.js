import stylish from './stylish.js'

const formatters = {
  stylish,
}

const format = (diff, name) => {
  const formatter = formatters[name]

  if (!formatter) {
    throw new Error(`Unknown format: ${name}`)
  }

  return formatter(diff)
}

export default format
