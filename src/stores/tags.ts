import { ref } from 'vue'
import { defineStore } from 'pinia'
import type { ITag } from '@/layout/components/tags/types'
import { tabCount } from '@/config'

export const tagStore = defineStore('tag', () => {
  const tags = ref<ITag[]>([])

  function addTag(tag: ITag) {
    const index = tags.value.findIndex(item => item.path === tag.path)
    if (index !== -1) return
    if (tags.value.length >= tabCount) {
      tags.value.shift()
      tags.value.push(tag)
    } else {
      tags.value.push(tag)
    }
  }

  function removeTag(path: string) {
    const index = tags.value.findIndex(item => item.path === path)
    tags.value.splice(index, 1)
  }

  return { tags, addTag, removeTag }
})
