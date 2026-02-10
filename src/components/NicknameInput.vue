<script setup lang="ts">
import { useNicknameStore } from "../stores/nicknameStore";
const store = useNicknameStore();
</script>

<template>
  <div class="row">
    <input
      class="input"
      :value="store.nickname"
      @input="
        store.setNickname(($event.currentTarget as HTMLInputElement).value)
      "
      maxlength="10"
      placeholder="닉네임(2~10자)"
    />
    <button class="btn" @click="store.save" :disabled="!store.isValidNickname">
      저장
    </button>
  </div>

  <div class="muted">{{ store.isValidNicknameMessage }}</div>
</template>
