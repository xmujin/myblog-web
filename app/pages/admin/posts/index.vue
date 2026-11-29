<template>
    <header>
        <h1>文章列表</h1>
        <form class="search">
            <input type="text" placeholder="搜索文章" name="" id="searchInput">
            <button type="button" class="btn btn--preview">搜索</button>
        </form>
    </header>


    <ul class="post-list">
        <li v-for="post in posts" :key="post.id">
            <div class="post-actions">
                <NuxtLink :to="`/posts/${post.id}`" class="btn btn--preview">预览</NuxtLink>
                <NuxtLink :to="`/posts/${post.id}/edit`" class="btn btn--edit">编辑</NuxtLink>
                <button type="button" class="btn btn--danger" @click="handleDelete(post)">删除</button>
            </div>
            <article class="article-item">
                <h1 class="post-title">{{ post.title }}</h1>
                <p class="post-summary">{{ post.summary }}</p>

                <div class="post-meta">
                    <span class="post-author">作者: {{ post.author }}</span>
                    <span class="post-time">创建时间:
                        <NuxtTime :datetime="post.createdTime" locale="zh-CN" year="numeric" month="long" day="numeric"
                            hour="2-digit" minute="2-digit" second="numeric" />
                    </span>
                    <span class="post-time">更新时间:
                        <NuxtTime :datetime="post.updatedTime" locale="zh-CN" year="numeric" month="long" day="numeric"
                            hour="2-digit" minute="2-digit" second="numeric" />
                    </span>
                </div>

                <div class="post-status">
                    <span class="status-tag status-tag--success">已发布</span>
                    <span class="status-tag status-tag--warning">审核中</span>
                    <span class="status-tag status-tag--danger">已拒绝</span>
                    <span class="status-tag status-tag--info">草稿</span>
                    <span class="status-tag status-tag--neutral">已下线</span>
                </div>
            </article>
        </li>
    </ul>

</template>

<script setup lang="ts">
definePageMeta({
    layout: 'admin',
})

const { data: posts } = await useFetch<PostListItem[]>('/api/posts')





</script>

<style scoped>
.search {
    display: flex;
    flex-direction: row;
    justify-content: flex-end;
}

#searchInput {
    border: 2px solid #c3c0c0;
    border-radius: 5px;
    margin-right: 10px;
    padding: 5px;
}

#searchInput:focus {
    border-color: #949191;
}

.article-item {
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.post-list {
    display: flex;
    flex-direction: column;
    gap: 16px;
    padding: 20px 0px;

}

.post-list li {
    /* font-size: 1rem; */
    background-color: white;
    padding: 10px 15px;
    border-radius: 10px;
}

.post-meta {
    display: flex;
    gap: 10px;
}

.post-status {
    display: flex;
    gap: 10px;
    padding: 10px 0px;
}


.status-tag {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 2px 10px;
    font-size: 12px;
    line-height: 20px;
    border-radius: 999px;
    white-space: nowrap;
    vertical-align: middle;
    font-weight: 500;
}

/* 成功：绿色 */
.status-tag--success {
    color: #15803d;
    background-color: #dcfce7;
}

/* 警告：橙色 */
.status-tag--warning {
    color: #b45309;
    background-color: #fef3c7;
}

/* 危险：红色 */
.status-tag--danger {
    color: #b91c1c;
    background-color: #fee2e2;
}

/* 信息：蓝色 */
.status-tag--info {
    color: #1d4ed8;
    background-color: #dbeafe;
}

/* 中性：灰色 */
.status-tag--neutral {
    color: #4b5563;
    background-color: #f3f4f6;
}

.post-actions {
    display: flex;
    justify-content: flex-start;
    gap: 8px;
    padding: 5px;
}

</style>
