<template>
  <div class="login-wrapper background" :style="{ backgroundImage: 'url(' + getAssetsImage('/login/bg.png') + ')' }">
    <el-form ref="ruleFormRef" :model="ruleForm" :rules="rules" label-width="80px" class="login-ruleForm" status-icon>
      <el-form-item label="用户名：" prop="username">
        <el-input v-model="ruleForm.username" />
      </el-form-item>
      <el-form-item label="密码：" prop="password">
        <el-input v-model="ruleForm.password" type="password" autocomplete="new-password" show-password />
      </el-form-item>
      <el-form-item>
        <el-checkbox v-model="isRemember" label="记住用户名密码" />
        <!-- <el-button type="primary" @click="submitForm(ruleFormRef, 'register')"> 注册 </el-button> -->
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="submitForm(ruleFormRef, 'login')"> 登录 </el-button>
      </el-form-item>
    </el-form>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import type { FormInstance } from 'element-plus'
import { login, register } from '@/services/login'
import { setAccessToken, setRefreshToken, encrypto, decrypto, getAssetsImage } from '@/common/utils'

const ACCOUNT = 'account'

const router = useRouter()

const { username = '', password = '' } = JSON.parse(window.localStorage.getItem(ACCOUNT) || '{}') || {}
const ruleForm = reactive({
  username,
  password: password ? decrypto(password) : ''
})

// 只有在登录成功之后才能记住账号密码
const isRemember = ref(username ? true : false)

const validatePass = (rule: any, value: any, callback: any) => {
  if (value === '') {
    callback(new Error('Please input the password'))
  } else {
    callback()
  }
}

const rules = reactive({
  username: [{ validator: validatePass, trigger: 'blur' }],
  password: [{ validator: validatePass, trigger: 'blur' }]
})

const ruleFormRef = ref(undefined)
function submitForm(formRef: FormInstance | undefined, type: 'login' | 'register') {
  if (!formRef) return
  formRef
    .validate()
    .then(async () => {
      const http = type === 'login' ? login : register
      const { username, password } = ruleForm
      const params = {
        username,
        password: encrypto(password)
      }
      const res = await http(params)
      if (res.success && res.data.accessToken) {
        setAccessToken(res.data.accessToken)
        setRefreshToken(res.data.refreshToken)
        isRemember.value ? window.localStorage.setItem(ACCOUNT, JSON.stringify(params)) : window.localStorage.removeItem(ACCOUNT)
        router.replace({ path: '/' })
      }
    })
    .catch(() => {
      console.log('error submit!')
    })
}
</script>

<style scoped lang="scss">
.login-wrapper {
  width: 100%;
  height: 100%;
  position: relative;
  .login-ruleForm {
    position: absolute;
    top: 50%;
    right: 200px;
    transform: translateY(-50%);
    width: 450px;
    padding: 30px 20px 0;
    background-color: rgba(255, 255, 255, 1);
    border-radius: 6px;
    color: #fff;
  }
}
.background {
  background-repeat: no-repeat;
  background-size: cover;
}
</style>
