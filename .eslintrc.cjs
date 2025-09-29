/* eslint-env node */
require('@rushstack/eslint-patch/modern-module-resolution')

module.exports = {
  root: true,
  extends: ['plugin:vue/vue3-essential', '@vue/eslint-config-typescript', 'eslint:recommended', '@vue/eslint-config-prettier'],
  parserOptions: {
    ecmaVersion: 'latest'
  },
  env: {
    node: true
  },
  globals: {
    Atomics: 'readonly',
    SharedArrayBuffer: 'readonly',
    process: true
  },
  rules: {
    // 0，1，2分别表示off, warning, error三个错误级别.
    // 指定数组的元素之间要以空格隔开(,后面)， never参数：[ 之前和 ] 之后不能带空格，always参数：[ 之前和 ] 之后必须带空格
    'array-bracket-spacing': [2, 'never'],
    // 在块级作用域外访问块内定义的变量是否报错提示
    'block-scoped-var': 0,
    // 数组和对象键值对最后一个逗号， never参数：不能带末尾的逗号, always参数：必须带末尾的逗号，
    // always-multiline：多行模式必须带逗号，单行模式不能带逗号
    'comma-dangle': [2, 'never'],
    // 控制逗号前后的空格
    'comma-spacing': [2, { before: false, after: true }],
    // 使用 === 替代 ==
    eqeqeq: 2, //必须使用全等
    quotes: [1, 'single'], //引号类型 `` "" ''
    'vue/multi-word-component-names': 'off',
    'arrow-parens': ['error', 'as-needed'],
    // 子组件不能修改父组件传值，关闭
    'vue/no-mutating-props': 0,
    'array-bracket-newline': ['error', { multiline: true }],
    'no-unexpected-multiline': 'off', // 禁止校验首行未加分号的形式。
    'no-case-declarations': [0]
  }
}
