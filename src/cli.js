import { readFileSync } from 'node:fs'
import { parseArgs } from 'node:util'

const helpText = `Usage: gendiff [options]

Compares two configuration files and shows a difference.

Options:
  -V, --version        output the version number
  -h, --help           display help for command`

const getVersion = () => {
  const packageUrl = new URL('../package.json', import.meta.url)
  return JSON.parse(readFileSync(packageUrl, 'utf8')).version
}

const run = (args = process.argv.slice(2)) => {
  const { values } = parseArgs({
    args,
    allowPositionals: true,
    options: {
      help: { type: 'boolean', short: 'h' },
      version: { type: 'boolean', short: 'V' },
    },
  })

  if (values.help) {
    console.log(helpText)
    return
  }

  if (values.version) {
    console.log(getVersion())
  }
}

export default run
