const contentTypeMap = {
  xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  doc: 'application/msword',
  xls: 'application/vnd.ms-excel',
  rtf: 'application/x-rtf'
}

export const downloadFile = (data: any, name, type) => {
  // 用返回二进制数据创建一个Blob实例
  const blob = new Blob([data], {
    type: contentTypeMap[type]
  })
  // 通过URL.createObjectURL生成文件路径
  const url = window.URL.createObjectURL(blob)
  // 创建a标签
  const link = document.createElement('a')
  link.style.display = 'none'
  // 设置href属性为文件路径，download属性可以设置文件名称
  link.href = url
  link.download = name
  // 将a标签添加到页面并模拟点击
  document.body.appendChild(link)
  link.click()
  // 移除a标签
  link.remove()
  window.URL.revokeObjectURL(link.href)
}
