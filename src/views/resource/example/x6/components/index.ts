import toolsMap from './tools'
import customNodeMap from './custom-node'

export default {
  ...toolsMap,
  ...customNodeMap
}

function unique(arr, newArr) {
  const result = [...newArr]
  for (const item of arr) {
    if (!newArr.includes(item)) {
      result.push(item)
    }
  }
  return result
}

const oldArr = [1, 2, 3, 4, 5]
const newArr = [7, 9, 10]

unique(oldArr, newArr)
