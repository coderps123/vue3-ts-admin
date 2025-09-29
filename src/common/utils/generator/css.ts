function addCss(el, cssList, styles) {
  const css = styles[el.tag]
  css && cssList.indexOf(css) === -1 && cssList.push(css)
  if (el.children) {
    el.children.forEach(el2 => addCss(el2, cssList, styles))
  }
}

export default function useBuildExport(formData, styles) {
  const { fields = [] } = formData
  const cssList: string[] = []
  fields.forEach(el => addCss(el, cssList, styles))
  return cssList.join('')
}
