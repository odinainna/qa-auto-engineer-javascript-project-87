const formatValue = (value) => (typeof value === 'string' ? `'${value}'` : String(value))

const plain = (diff) => diff
  .flatMap((node) => {
    switch (node.type) {
      case 'removed':
        return [`Property '${node.key}' was removed`]
      case 'added':
        return [`Property '${node.key}' was added with value: ${formatValue(node.value)}`]
      case 'changed':
        return [
          `Property '${node.key}' was updated. From ${formatValue(node.oldValue)} to ${formatValue(node.newValue)}`,
        ]
      default:
        return []
    }
  })
  .join('\n')

export default plain
