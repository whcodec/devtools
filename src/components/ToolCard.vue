<template>
  <router-link :to="path" class="tool-card">
    <h2>{{ title }}</h2>
    <p>{{ desc }}</p>
  </router-link>
</template>

<script>
export default {
  name: 'ToolCard',
  props: ['title', 'desc', 'path']
}
</script>

<style scoped>
.tool-card {
  display: block;
  background-color: #fff;
  border-radius: 10px;
  padding: 20px;
  box-shadow: 0 6px 15px rgba(0,0,0,0.1);
  color: #333;
  text-align: center;
  transition: transform 0.2s, box-shadow 0.2s;
  text-decoration: none;
}
.tool-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 25px rgba(0,0,0,0.15);
}
.tool-card h2 {
  margin: 0 0 10px 0;
  font-size: 20px;
  color: #007ACC;
}
.tool-card p {
  margin: 0;
  color: #666;
  font-size: 14px;
}
</style>
