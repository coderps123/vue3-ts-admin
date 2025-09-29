import { ref, unref, computed } from 'vue'
import { userStore } from '@/stores/user'

export default function (buttonParams: any, key: string | number) {
  const auth = ref<any>(buttonParams[key] || { label: '', key: '', roleCodes: [] })

  const user: any = userStore()

  const hasAuth = computed(() => {
    const roleCodes = auth.value.roleCodes || []
    const userRoleCodes = user.detail?.roleCodes || []

    return roleCodes.some(roleCodeItem => userRoleCodes.includes(roleCodeItem))
  })

  return {
    ...unref(auth),
    hasAuth: unref(hasAuth)
  }
}
