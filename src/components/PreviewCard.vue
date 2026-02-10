<script setup lang="ts">
import { useNicknameStore } from "../stores/nicknameStore";
const store = useNicknameStore();
</script>
<template>
  <div class="muted">미리보기 : {{ store.nickname }}</div>
</template>
