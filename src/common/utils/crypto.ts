import CryptoJS from 'crypto-js'

const KEY = CryptoJS.enc.Utf8.parse(decryptByBase64('dnVlMy10ZW1wbGF0ZS0hIQ==')) // 必须是16的整数倍
const IV = CryptoJS.enc.Utf8.parse(decryptByBase64('dnVlMy10ZW1wbGF0ZS0hIQ=='))
const options = {
  iv: IV,
  mode: CryptoJS.mode.CBC,
  padding: CryptoJS.pad.Pkcs7
}

// 加密
export function encrypto(word: any, key = KEY) {
  const src = CryptoJS.enc.Utf8.parse(word)
  return CryptoJS.AES.encrypt(src, key, options).toString()
}

// 解密
export function decrypto(word: any, key = KEY) {
  return CryptoJS.AES.decrypt(word, key, options).toString(CryptoJS.enc.Utf8)
}

// base64 解码
export function decryptByBase64(word: string) {
  const base64string = CryptoJS.enc.Base64.parse(word)
  return CryptoJS.enc.Utf8.stringify(base64string)
}

// base64 编码
export function encryptByBase64(word: string) {
  const src = CryptoJS.enc.Utf8.parse(word)
  return CryptoJS.enc.Base64.stringify(src)
}
