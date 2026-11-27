<template>
    <header>
        <h1>文章列表</h1>
        <form class="search">
            <input type="text" placeholder="搜索文章" name="" id="searchInput">
            <button type="button">搜索</button>
        </form>
    </header>


    <ul class="post-list">
        <li v-for="post in posts">
            <article class="article-item">
                <h2 class="post-title"></h2>


            </article>


        </li>




    </ul>

</template>

<script setup lang="ts">
definePageMeta({
  layout: 'admin',
})

const posts = []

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
    outline: none;
}

</style>