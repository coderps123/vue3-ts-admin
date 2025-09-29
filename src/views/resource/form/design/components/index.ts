const module = import.meta.glob('./items/*.vue', { import: 'default', eager: true })
function getModuleMap(): any {
  const result = Object.values(module).reduce((obj: any, item: any) => {
    obj[item.__name] = item
    return obj
  }, {})

  return result
}

export default getModuleMap()
