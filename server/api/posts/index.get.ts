export default defineEventHandler((event) => {
  const result: PostListItem[] = [
    { id: 1, title: '我的第一篇博客', summary: '你好 这是我的第一篇博客', author: 'xun', createdTime: '2024-06-01T10:00:00Z', updatedTime: '2024-06-01T10:00:00Z' },
    { id: 2, title: '文章2', summary: '摘要2', author: 'xun', createdTime: '2024-06-01T10:00:00Z', updatedTime: '2024-06-01T10:00:00Z' }
  ]
  return result
})