<template>
  <div class="home-container">
    <h1 class="home-title">CRM 表单系统</h1>
    <p class="home-subtitle">请选择要访问的部门：</p>
    
    <div class="home-links">
      <router-link to="/vehicle" class="home-link">
        <div class="link-card">
          <h2>汽车部 CRM</h2>
          <p>管理汽车租售相关业务</p>
        </div>
      </router-link>
      
      <router-link to="/tax" class="home-link">
        <div class="link-card">
          <h2>财税部 CRM</h2>
          <p>管理财税服务相关业务</p>
        </div>
      </router-link>
      
      <router-link to="/license" class="home-link">
        <div class="link-card">
          <h2>证照部 CRM</h2>
          <p>管理证照办理相关业务</p>
        </div>
      </router-link>
    </div>
  </div>
</template>

<script setup lang="ts">
// 无需额外逻辑
</script>

<style scoped>
.home-container {
  text-align: center;
  padding: 40px 20px;
}

.home-title {
  font-size: 2.5rem;
  font-weight: bold;
  color: #2c3e50;
  margin-bottom: 16px;
}

.home-subtitle {
  font-size: 1.2rem;
  color: #7f8c8d;
  margin-bottom: 40px;
}

.home-links {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 24px;
  max-width: 1000px;
  margin: 0 auto;
}

.home-link {
  text-decoration: none;
  color: inherit;
  transition: transform 0.2s ease;
}

.home-link:hover {
  transform: translateY(-4px);
}

.link-card {
  background: #fff;
  border: 1px solid #e1e8ed;
  border-radius: 12px;
  padding: 32px 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: all 0.2s ease;
}

.home-link:hover .link-card {
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
  border-color: #409eff;
}

.link-card h2 {
  font-size: 1.5rem;
  font-weight: 600;
  color: #409eff;
  margin-bottom: 12px;
}

.link-card p {
  font-size: 1rem;
  color: #7f8c8d;
  line-height: 1.5;
}
</style>