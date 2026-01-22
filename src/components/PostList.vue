<script setup>
import {ref} from "vue";
import PostItem from "@/components/PostItem.vue";
  const props = defineProps({
    posts: {
      type: Array,
      required: true,
    }
  })

function deletePost() {

}
</script>

<template>
  <div v-if="posts.length > 0">
    <transition-group name="post-list" >
      <div v-for="post in posts" :key="post.id" >
          <post-item :post="post" @deletePost="deletePost" @delete-post="$emit('remove', post)"></post-item>
      </div>
    </transition-group>
  </div>

  <h2 v-else style="color: red">
    Тут пусто
  </h2>

</template>

<style scoped>

.post-list-item{
  display: inline-block;
  margin-right: 10px;
}

.post-list-enter-active, .post-list-leave-active {
  transition: all 0.4s ease;
}

.post-list-enter-from, .post-list-leave-to {
  opacity: 0;
  transform: translateX(130px);
}

.post-list-move {
  transition: transform 0.2s ease;
}
</style>
