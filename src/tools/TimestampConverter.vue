<template>
  <div class="tool-page">
    <nav class="breadcrumb">
      <router-link to="/">首页</router-link> &gt; 时间戳转换
    </nav>

    <div class="tool-page-container">
      <div class="tool-left card">
        <h2>输入时间戳</h2>
        <textarea v-model="input" placeholder="输入秒级或毫秒级时间戳"></textarea>
        <div class="button-group">
          <button @click="convertTimestamp">转换</button>
          <button @click="clearInput">清空</button>
        </div>
        <p v-if="error" class="error">{{ error }}</p>

        <div class="example card">
          <h3>示例时间戳</h3>
          <pre @click="loadExample">{{ exampleTs }}</pre>
        </div>

        <div class="usage card">
          <h3>使用说明</h3>
          <p>输入秒级或毫秒级时间戳，点击“转换”，右侧显示对应的日期时间。</p>
        </div>

        <div class="faq card">
          <h3>FAQ</h3>
          <ul>
            <li>秒级/毫秒级？13位毫秒，10位秒。</li>
            <li>输出时间区？为本地时区。</li>
          </ul>
        </div>
      </div>

      <div class="tool-right card">
        <h2>转换结果</h2>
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
      exampleTs: '1680000000'
    }
  },
  methods: {
    convertTimestamp() {
      const ts = this.input.trim()
      if (!ts) { this.error='请输入时间戳'; this.output=''; return }
      let num = Number(ts)
      if (isNaN(num)) { this.error='无效时间戳'; this.output=''; return }
      if (ts.length === 10) num *= 1000
      const date = new Date(num)
      this.output = date.toLocaleString()
      this.error = ''
    },
    clearInput() { this.input=''; this.output=''; this.error='' },
    loadExample() { this.input=this.exampleTs; this.output=''; this.error='' }
  }
}
</script>
