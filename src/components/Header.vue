<template>
  <header class="header">
    <h1>开发者在线工具</h1>
    <nav>
      <router-link to="/">首页</router-link>
      <router-link to="/json-formatter">JSON 格式化</router-link>
      <router-link to="/timestamp-converter">时间戳转换</router-link>
      <router-link to="/sql-formatter">SQL 格式化</router-link>
      <router-link to="/base64-tool">Base64 编解码</router-link>
    </nav>
  </header>
</template>

<script>
export default { name: 'Header' }
</script>

<style scoped>
.header {
  background-color: #007ACC;
  color: #fff;
  padding: 15px 20px;
  text-align: center;
}
.header h1 {
  margin: 0;
  font-size: 24px;
}
nav {
  margin-top: 10px;
}
nav a {
  margin: 0 10px;
  color: #fff;
  font-weight: 500;
  text-decoration: none;
}
nav a.router-link-active {
  border-bottom: 2px solid #fff;
  padding-bottom: 2px;
}
@media (max-width: 600px) {
  nav { display: flex; flex-wrap: wrap; justify-content: center; }
  nav a { margin: 5px; }
}
</style>
