<script setup>
import {computed, onMounted, ref, watch} from 'vue'
import PostList from "@/components/PostList.vue";
import PostForm from "@/components/PostForm.vue";
import axios from "axios";

const posts = ref([])
const dialogVisible = ref(false)
const modelTest = ref('')
const isPostLoading = ref(false)
const selectedSort = ref('')
const searchQuery = ref('')
const sortOptions = ref([
  { value: "title", name: "По названию" },
  { value: "body", name: "По содержанию" },
])

const page = ref(1)
const limit = ref(10)
const totalPage = ref(1)
const observerEl = ref(null)

function createPost($event) {
  console.log($event)
  posts.value.push($event)
  dialogVisible.value = false
}

function removePost(post) {
  posts.value = posts.value.filter((el) => el.id !== post.id)
}

async function fetchPosts($event) {
  try {
    isPostLoading.value = true;
    const response = await axios.get('https://jsonplaceholder.typicode.com/posts', {
      params: {
        _limit: limit.value,
        _page: page.value,
      }
    })

    totalPage.value = Math.ceil(response.headers['x-total-count'] / limit.value)
    posts.value = response.data
  }
  catch (error) {
    console.log(error)
  }
  finally {
    isPostLoading.value  = false;
  }
}

async function loadMorePosts($event) {
  page.value += 1
  try {
    const response = await axios.get('https://jsonplaceholder.typicode.com/posts', {
      params: {
        _limit: limit.value,
        _page: page.value,
      }
    })

    totalPage.value = Math.ceil(response.headers['x-total-count'] / limit.value)
    posts.value = [...posts.value, ...response.data];
  }
  catch (error) {
    console.log(error)
  }
  finally {

  }
}

onMounted(() => {
  fetchPosts()
})

const sortedPosts = computed(() => {
  return [...posts.value].sort((post1, post2) => {
    return post1[selectedSort.value]?.localeCompare(post2[selectedSort.value])
  })
})

const sortedAndSearchedPosts = computed(() => {
  return sortedPosts.value.filter(post => post.title?.toLowerCase().includes(searchQuery.value.toLowerCase()))
})

// watch(selectedSort, (newValue, oldValue) => {
//   console.log(selectedSort)
//   posts.value.sort((post1, post2) => {
//     return post1[selectedSort.value].localeCompare(post2[selectedSort.value])
//   })
// })

// function changePage(pageNumber) {
//   page.value = pageNumber
//   fetchPosts()
// }

</script>

<template>
  <div class="app">
    <h1>Страница с постами</h1>
    <my-input v-model="searchQuery"></my-input>
    <div class="app__btns">
      <my-button  @click="dialogVisible = true">Создать пост</my-button>
      <my-select
          v-model="selectedSort"
          :options="sortOptions"
      ></my-select>
    </div>
    <!--    <my-button @click="fetchPosts">загрузить</my-button>-->
    <my-dialog v-model:show="dialogVisible">
      <post-form @postForm="createPost"></post-form>
    </my-dialog>

    <post-list :posts="sortedAndSearchedPosts" @remove="removePost" v-if="!isPostLoading"></post-list>
    <div v-else>Идет загрузка</div>
    <div v-intersection ="loadMorePosts" class="observer"></div>

    <!--    <div class="page__wrapper">-->
    <!--      <div-->
    <!--          @click="changePage(pageNumber)"-->
    <!--          v-for="pageNumber in totalPage"-->
    <!--          :key="pageNumber"-->
    <!--          class="page"-->
    <!--          :class="{'current-page': page === pageNumber,}">-->
    <!--        {{pageNumber}}-->
    <!--      </div>-->
    <!--    </div>-->
  </div>
</template>

<style>

.app__btns {
  display: flex;
  justify-content: space-between;
}

.page__wrapper {
  display: flex;
  margin-top: 15px;
}

.page {
  border: 1px solid teal;
  padding: 10px;
  margin-left: 4px;
  cursor: pointer;
}

.current-page {
  background-color: teal;
}

.observer {
  height: 30px;
  background-color: green;
}
</style>
