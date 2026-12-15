<script setup>
const { data: posts } = await useAsyncData('posts', () =>
  queryCollection('posts').order('date', 'DESC').all()
)
useHead({ title: 'Field notes' })
</script>

<template>
  <h1>Latest stories</h1>
  <div class="posts">
    <article v-for="post in posts" :key="post.path">
      <img v-if="post.cover" :src="post.cover" alt="">
      <h2><NuxtLink :to="post.path">{{ post.title }}</NuxtLink></h2>
      <p>{{ post.description }}</p>
    </article>
  </div>
</template>
