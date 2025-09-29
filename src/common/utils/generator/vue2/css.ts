import useBuildExport from '../css'

const styles = {
  'el-rate': '.el-rate{display: inline-block; vertical-align: text-top;}',
  'el-upload': '.el-upload__tip{line-height: 1.2;}'
}

export function makeUpCss(formData) {
  return useBuildExport(formData, styles)
}
