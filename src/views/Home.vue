<template>
  <head>
    <title>开发者在线工具 - 免费在线工具集合</title>
    <meta name="description" content="开发者在线工具网站，提供 JSON 格式化、SQL 格式化、时间戳转换、Base64 编解码等免费在线工具" />
  </head>
  <div class="home">
    <section class="hero">
      <h1>开发者在线工具</h1>
      <p>免费在线工具集合：JSON 格式化、SQL 格式化、时间戳转换、Base64 编解码</p>
      <input type="text" v-model="search" placeholder="搜索工具..." class="search-input" />
    </section>

    <section class="tool-cards">
      <ToolCard
          v-for="tool in filteredTools"
          :key="tool.title"
          :title="tool.title"
          :desc="tool.desc"
          :path="tool.path"
      />
    </section>
  </div>
</template>

<script>
import ToolCard from '../components/ToolCard.vue'

export default {
  components: { ToolCard },
  data() {
    return {
      search: '',
      tools: [
        { title: 'JSON 格式化', desc: '格式化和校验 JSON', path: '/json-formatter' },
        { title: '时间戳转换', desc: '秒级/毫秒级时间戳转日期', path: '/timestamp-converter' },
        { title: 'SQL 格式化', desc: '美化 SQL 语句', path: '/sql-formatter' },
        { title: 'Base64 编解码', desc: '文本 Base64 编码与解码', path: '/base64-tool' }
      ]
    }
  },
  computed: {
    filteredTools() {
      if (!this.search) return this.tools
      return this.tools.filter(tool =>
          tool.title.includes(this.search) || tool.desc.includes(this.search)
      )
    }
  }
}
</script>
