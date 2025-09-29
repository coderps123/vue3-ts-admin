import { ref } from 'vue'
import { defineStore } from 'pinia'
import { getDetail as getDetailInfo } from '@/services/system'

export const userStore = defineStore('user', () => {
  // 当前用户的详情信息
  const detail = ref<any>({})

  async function getDetail() {
    const res = await getDetailInfo()
    if (res.success) {
      detail.value = res.data || {}
      detail.value.roleCodes = (res.data?.roles || []).map(item => item.code) || []
    }
  }

  function resetDetail() {
    detail.value = {}
  }

  return { detail, getDetail, resetDetail }
})
