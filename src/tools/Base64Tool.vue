<template>
  <div class="tool-page">
    <nav class="breadcrumb">
      <router-link to="/">首页</router-link> &gt; Base64 编解码
    </nav>

    <div class="tool-page-container">
      <div class="tool-left card">
        <h2>输入文本</h2>
        <textarea v-model="input" placeholder="在这里输入文本或 Base64"></textarea>
        <div class="button-group">
          <button @click="encodeBase64">编码</button>
          <button @click="decodeBase64">解码</button>
          <button @click="clearInput">清空</button>
        </div>
        <p v-if="error" class="error">{{ error }}</p>

        <div class="example card">
          <h3>示例文本</h3>
          <pre @click="loadExample">{{ exampleText }}</pre>
        </div>

        <div class="usage card">
          <h3>使用说明</h3>
          <p>输入文本点击“编码”得到 Base64，输入 Base64 点击“解码”得到原文。</p>
        </div>

        <div class="faq card">
          <h3>FAQ</h3>
          <ul>
            <li>解码失败？请检查 Base64 是否有效。</li>
            <li>支持中文 UTF-8 编码。</li>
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
      exampleText: 'Hello World'
    }
  },
  methods: {
    encodeBase64() {
      try { this.output = btoa(unescape(encodeURIComponent(this.input))); this.error='' }
      catch { this.error='编码失败'; this.output='' }
    },
    decodeBase64() {
      try { this.output = decodeURIComponent(escape(atob(this.input))); this.error='' }
      catch { this.error='解码失败'; this.output='' }
    },
    clearInput() { this.input=''; this.output=''; this.error='' },
    loadExample() { this.input=this.exampleText; this.output=''; this.error='' }
  }
}
</script>
