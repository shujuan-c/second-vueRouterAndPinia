<template>
    <div class="login">
      <h1>登录</h1>
      <el-input v-model="name" placeholder="用户名" class="mb-2" />
      <el-input v-model="pwd" placeholder="密码" type="password" class="mb-2" />
      <el-button type="primary" @click="toLogin">登录</el-button>
    </div>
  </template>
  
  <script setup>
  import { ref } from 'vue'
  import { useRouter } from 'vue-router'
  import { useUserStore } from '../stores/user'
  
  const router = useRouter()
  const userStore = useUserStore()
  
  const name = ref('')
  const pwd = ref('')
  
  const toLogin = () => {
    // 模拟登录
    userStore.login('fake-token-123', name.value)
    router.push('/')
  }
  </script>
  
  <style>
  .login { padding: 40px; max-width: 400px; margin: 40px auto; }
  </style>