<template>
  <div class="admin-layout">
    <!-- 侧边栏：使用 aside 表示与主内容相关的附属信息 -->
    <aside class="sidebar">
      <!-- 侧边栏头部：使用 header -->
      <header class="brand-logo">
        <h2>博客后台管理</h2>
      </header>
      
      <!-- 导航区：使用 nav 标签 -->
      <nav class="sidebar-nav">
        <NuxtLink 
          v-for="item in menuItems" 
          :key="item.path" 
          :to="item.path"
          class="nav-item"
          :class="{ active: route.path === item.path }"
        >
          <span class="icon">{{ item.icon }}</span>
          {{ item.name }}
        </NuxtLink>
      </nav>

      <!-- 侧边栏底部也可以作为一个 footer -->
      <footer class="sidebar-footer">
        <NuxtLink to="/" target="_blank" class="nav-item view-site">
          🏠 返回首页预览
        </NuxtLink>
      </footer>
    </aside>

    <!-- 右侧主体区域 -->
    <div class="main-wrapper">
      <!-- 顶栏：使用 header -->
      <header class="top-bar">
        <!-- 面包屑/路径提示也可以包在 nav 中 -->
        <nav class="breadcrumb" aria-label="面包屑导航">
          当前位置: <strong>{{ route.path }}</strong>
        </nav>
        
        <div class="user-profile">
          <span>👤 管理员</span>
        </div>
      </header>
      
      <!-- 主内容区：使用 main 标签。注意：一个页面应该只有一个 main -->
      <main class="page-content">
        <!-- 这里是你具体的页面内容（如文章列表、设置表单） -->
        <slot />
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
const menuItems = [
  { name: '仪表盘', path: '/admin', icon: '📊' },
  { name: '文章列表', path: '/admin/posts', icon: '📝' },
  { name: '新建文章', path: '/admin/posts/create', icon: '✍️' },
  { name: '分类管理', path: '/admin/categories', icon: '📁' },
  { name: '评论管理', path: '/admin/comments', icon: '💬' },
  { name: '系统设置', path: '/admin/settings', icon: '⚙️' },
]

const route = useRoute()
</script>


<style scoped>
/* 基础布局 */
.admin-layout {
  display: flex;
  height: 100vh;
  background-color: #f4f6f8; /* 更柔和的背景色 */
}

/* 侧边栏：aside */
.sidebar {
  width: 240px;
  background-color: #1e293b;
  color: #94a3b8;
  display: flex;
  flex-direction: column;
}

.brand-logo {
  padding: 20px;
  border-bottom: 1px solid #334155;
  color: #ffffff;
  text-align: center;
}

.brand-logo h2 {
  margin: 0;
  font-size: 1.25rem;
  font-weight: 600;
}

/* 导航区：nav */
.sidebar-nav {
  flex: 1;
  padding: 16px 12px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.nav-item {
  display: flex;
  align-items: center;
  padding: 12px 16px;
  color: #cbd5e1;
  text-decoration: none;
  border-radius: 6px;
  transition: all 0.2s ease;
  font-size: 0.95rem;
}

.nav-item:hover {
  background-color: #334155;
  color: #ffffff;
}

.nav-item.active {
  background-color: #3b82f6;
  color: #ffffff;
  font-weight: 500;
}

.icon {
  margin-right: 12px;
}

.sidebar-footer {
  padding: 16px 12px;
  border-top: 1px solid #334155;
}

/* 右侧主体 */
.main-wrapper {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

/* 顶栏：header */
.top-bar {
  height: 64px;
  background-color: #ffffff;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 24px;
  box-shadow: 0 1px 3px 0 rgb(0 0 0 / 0.1);
  z-index: 10;
}

.breadcrumb {
  font-size: 0.9rem;
  color: #64748b;
}

.user-profile {
  font-weight: 500;
  color: #334155;
}

/* 主内容：main */
.page-content {
  flex: 1;
  padding: 24px;
  overflow-y: auto;
}
</style>