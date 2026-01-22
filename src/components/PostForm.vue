<script setup>
import {ref, watch} from "vue";

const emit = defineEmits(["postForm"]);

const post = ref({
  title: '',
  body: '',
  id: Date.now(),
})

function createPost() {
  const newPost = {
    ...post.value
  }
  emit('postForm', newPost)
  post.value.title = ''
  post.value.body = ''
}

// watch(post, (newValue, oldValue) => {
//   console.log(newValue, oldValue)
// }, { deep: true })


// watch(
//     () => [post.value.title],
//     ([newTitle, newBody]) => {
//       console.log(newTitle, newBody)
//     }
// )
</script>

<template>
  <form @submit.prevent="createPost">
    <my-input
        v-model="post.title"
        type="text"
        placeholder="Название"/>
    <my-input
        v-model="post.body"
        type="text"
        placeholder="Описание" />
    <my-button class="btn">Создать</my-button>
  </form>
</template>

<style scoped>
  form {
    display: flex;
    flex-direction: column;
    width: 100%;
  }
  .btn {
    margin-top: 12px;
    margin-left: auto;
  }
</style>
