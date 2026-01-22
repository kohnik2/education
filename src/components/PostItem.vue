<script setup lang="ts">
defineProps({
  post: {
    type: Object,
    required: true
  }
})

function deletePost() {

}
</script>

<template>
<div class="post">
  <div><strong>Название:</strong>{{post.title}}</div>
  <div><strong>Описание:</strong>{{post.body}}</div>
  <div><strong>id:</strong>{{post.id}}</div>
  <my-button @click="$emit('deletePost', post.id)">Удалить элемент</my-button>
  <router-link :to="`/posts/${post.id}`">
    <my-button>Открыть</my-button>
  </router-link>

</div>
</template>

<style scoped>
.post {
  border: 2px solid teal;
  padding: 10px;
  margin-top: 15px;
  width: 100%;
}
</style>
