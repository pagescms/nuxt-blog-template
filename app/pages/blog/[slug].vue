<script setup>
const route = useRoute()
const { data: post } = await useAsyncData(route.path, () =>
  queryCollection('posts').path(route.path).first()
)
if (!post.value) throw createError({ statusCode: 404, statusMessage: 'Post not found' })
useSeoMeta({ title: post.value.title, description: post.value.description })
</script>

<template>
  <article v-if="post">
    <h1>{{ post.title }}</h1>
    <p>{{ post.date }}<span v-if="post.author"> · {{ post.author }}</span></p>
    <img v-if="post.cover" :src="post.cover" alt="">
    <ContentRenderer :value="post" />
  </article>
</template>
