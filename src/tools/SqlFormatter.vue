<template>
  <div class="tool-page">
    <nav class="breadcrumb">
      <router-link to="/">首页</router-link> &gt; SQL 格式化
    </nav>

    <div class="tool-page-container">
      <div class="tool-left card">
        <h2>输入 SQL</h2>
        <textarea v-model="input" placeholder="粘贴你的 SQL"></textarea>
        <div class="button-group">
          <button @click="formatSql">格式化</button>
          <button @click="clearInput">清空</button>
        </div>
        <p v-if="error" class="error">{{ error }}</p>

        <div class="example card">
          <h3>示例 SQL</h3>
          <pre @click="loadExample">{{ exampleSql }}</pre>
        </div>

        <div class="usage card">
          <h3>使用说明</h3>
          <p>左侧输入 SQL，点击“格式化”，右侧显示美化后的 SQL。</p>
        </div>

        <div class="faq card">
          <h3>FAQ</h3>
          <ul>
            <li>只做简单换行缩进，不支持复杂存储过程。</li>
            <li>支持常见 MySQL / PostgreSQL 基础 SQL。</li>
          </ul>
        </div>
      </div>

      <div class="tool-right card">
        <h2>格式化结果</h2>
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
      exampleSql: 'select * from user where id=1;'
    }
  },
  methods: {
    formatSql() {
      if (!this.input.trim()) { this.error='请输入 SQL'; this.output=''; return }
      try {
        const keywords = ["SELECT","FROM","WHERE","AND","OR","ORDER BY","GROUP BY","INSERT","INTO","VALUES","UPDATE","SET","DELETE"];
        let formatted = this.input.toUpperCase();
        keywords.forEach(k => {
          const regex = new RegExp("\\b"+k+"\\b","gi");
          formatted = formatted.replace(regex, "\n" + k);
        });
        this.output = formatted.replace(/\n+/g,"\n").trim();
        this.error=''
      } catch {
        this.error='格式化失败'; this.output=''
      }
    },
    clearInput() { this.input=''; this.output=''; this.error='' },
    loadExample() { this.input=this.exampleSql; this.output=''; this.error='' }
  }
}
</script>
