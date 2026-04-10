<template>
    <div class="home">
      <h1>欢迎回来，{{ userStore.username }}</h1>
      <el-button @click="userStore.logout">退出登录</el-button>
      <br />
      <el-link @click="$router.push('/login')">去登录页</el-link>
    </div>
  </template>
  
  <script setup>
  import { useUserStore } from '../stores/user'
  const userStore = useUserStore()
  </script>