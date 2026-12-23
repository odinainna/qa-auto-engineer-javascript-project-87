import { readFileSync } from 'node:fs'
import { parseArgs } from 'node:util'
import genDiff from './index.js'

const helpText = `Usage: gendiff [options] <filepath1> <filepath2>

Compares two configuration files and shows a difference.

Options:
  -V, --version        output the version number
  -h, --help           display help for command
  -f, --format <type>  output format`

const getVersion = () => {
  const packageUrl = new URL('../package.json', import.meta.url)
  return JSON.parse(readFileSync(packageUrl, 'utf8')).version
}

const run = (args = process.argv.slice(2)) => {
  const { values, positionals } = parseArgs({
    args,
    allowPositionals: true,
    options: {
      help: { type: 'boolean', short: 'h' },
      version: { type: 'boolean', short: 'V' },
      format: { type: 'string', short: 'f', default: 'stylish' },
    },
  })

  if (values.help) {
    console.log(helpText)
    return
  }

  if (values.version) {
    console.log(getVersion())
    return
  }

  const [filepath1, filepath2] = positionals
  console.log(genDiff(filepath1, filepath2, values.format))
}

export default run
