<script setup lang="ts">
import avatar from './assets/avatar.png'
import { profile } from './profile'
import './style.css'
</script>

<template>
  <main class="profile">
    <h1 lang="en">{{ profile.greeting }} <span>{{ profile.name }}.</span></h1>
    <div class="portrait">
      <img :src="avatar" :alt="`${profile.name} 的头像`" width="460" height="460" />
    </div>
    <div class="about">
      <p>{{ profile.intro }}</p>
      <h2 lang="en">{{ profile.hobbiesHeading }}</h2>
      <ul>
        <li v-for="hobby in profile.hobbies" :key="hobby.label">
          <img :src="hobby.icon" alt="" width="36" height="36" />
          {{ hobby.label }}
        </li>
      </ul>
    </div>
    <footer lang="en">
      <h2>{{ profile.contactHeading }}</h2>
      <a :href="profile.github">
        <img src="./assets/github.svg" alt="" width="28" height="28" />
        GitHub
      </a>
      <a :href="profile.email">
        <img src="./assets/email.svg" alt="" width="28" height="28" />
        Email
      </a>
    </footer>
  </main>
</template>
