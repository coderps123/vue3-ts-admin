import { ref } from 'vue'

export default function () {
  const basicTable = ref(null)

  const methods: string[] = ['clearSelection', 'getSelectionRows', 'toggleRowSelection', 'toggleAllSelection', 'toggleRowExpansion', 'setCurrentRow', 'clearSort', 'clearFilter', 'doLayout', 'sort', 'scrollTo', 'setScrollTop', 'setScrollLeft']

  const methodMap: any = {}

  methods.forEach(mothod => {
    methodMap[mothod] = function () {
      // eslint-disable-next-line prefer-rest-params
      basicTable.value && (basicTable.value[mothod] as Function)(...arguments)
    }
  })

  return {
    ...methodMap,
    basicTable
  }
}
