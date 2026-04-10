import { defineStore } from 'pinia'
import { ref } from 'vue'

// 定义一个叫 user 的全局仓库
export const useUserStore = defineStore('user', () => {
  // 全局 token
  const token = ref('')
  // 全局用户名
  const username = ref('')

  // 登录后保存信息
  const login = (newToken, name) => {
    token.value = newToken
    username.value = name
  }

  // 退出登录
  const logout = () => {
    token.value = ''
    username.value = ''
  }

  return {
    token,
    username,
    login,
    logout
  }
})
// Pinia 就是一个公共小柜子，里面可以放置全局状态，
// defineStore你把 token、用户名 放进去
// 任何页面都能拿、能改