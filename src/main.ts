import { createApp } from "vue";
import { createPinia } from "pinia";
import "./style.css";
import { useNicknameStore } from "./stores/nicknameStore";
import App from "./App.vue";

const app = createApp(App);
const pinia = createPinia();

app.use(pinia);

const store = useNicknameStore();
const KEY = "nickname-mini:v1";

store.hydrate();

store.$subscribe((_mutation, state) => {
  localStorage.setItem(
    KEY,
    JSON.stringify({
      nickname: state.nickname,
      savedNickname: state.savedNickname,
    }),
  );
});
app.mount("#app");
