<template>
  <div class="tool-page">
    <nav class="breadcrumb">
      <router-link to="/">首页</router-link> &gt; JSON 格式化
    </nav>

    <div class="tool-page-container">
      <div class="tool-left card">
        <h2>输入 JSON</h2>
        <textarea v-model="input" placeholder="在这里粘贴 JSON"></textarea>
        <div class="button-group">
          <button @click="formatJson">格式化</button>
          <button @click="validateJson">校验</button>
          <button @click="clearInput">清空</button>
        </div>
        <p v-if="error" class="error">{{ error }}</p>

        <div class="example card">
          <h3>示例 JSON</h3>
          <pre @click="loadExample">{{ exampleJson }}</pre>
        </div>

        <div class="usage card">
          <h3>使用说明</h3>
          <p>左侧输入 JSON，点击格式化或校验，右侧显示结果。</p>
        </div>

        <div class="faq card">
          <h3>FAQ</h3>
          <ul>
            <li>格式化后为空？输入不是有效 JSON。</li>
            <li>校验无效？请检查括号和引号。</li>
            <li>大文件支持？建议 <1MB。</li>
          </ul>
        </div>
      </div>

      <div class="tool-right card">
        <h2>结果</h2>
        <pre>{{ output }}</pre>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      input: '',
      output: '',
      error: '',
      exampleJson: `{
  "name": "张三",
  "age": 28,
  "skills": ["Java", "Vue", "SQL"]
}`
    }
  },
  methods: {
    formatJson() {
      try { this.output = JSON.stringify(JSON.parse(this.input), null, 2); this.error = '' }
      catch { this.error = '无效的 JSON'; this.output = '' }
    },
    validateJson() {
      try { JSON.parse(this.input); this.error = '✅ JSON 有效' }
      catch { this.error = '❌ JSON 无效' }
    },
    clearInput() { this.input=''; this.output=''; this.error='' },
    loadExample() { this.input=this.exampleJson; this.output=''; this.error='' }
  }
}
</script>
