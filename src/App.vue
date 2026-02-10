<script setup lang="ts">
import { useNicknameStore } from "./stores/nicknameStore";
import NicknameInput from "./components/NicknameInput.vue";
import PreviewCard from "./components/PreviewCard.vue";

const store = useNicknameStore();
</script>

<template>
  <div class="app">
    <h1>Nickname Mini</h1>

    <div class="card stack">
      <NicknameInput />
      <PreviewCard />
      <div class="muted">저장됨 : {{ store.savedNickname }}</div>
    </div>
  </div>
</template>
