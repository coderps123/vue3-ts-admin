export interface Route {
  title: string
  icon?: string | null
  visible: boolean
  sort?: number
  path: string
  name?: string
  redirect?: string
  remark?: string
  component?: string
  children?: Route[]
  id: number
  params?: string
  buttons?: string
}
