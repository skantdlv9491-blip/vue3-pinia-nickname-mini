import { defineStore } from "pinia";

const KEY = "nickname-mini:v1";

export const useNicknameStore = defineStore("nickname", {
  state: () => ({ nickname: "", savedNickname: "" }),

  getters: {
    isValidNickname: (state) => {
      const len = state.nickname.trim().length;
      return len > 1 && len < 11;
    },
    isValidNicknameMessage: (state) => {
      const len = state.nickname.trim().length;
      return len > 1 && len < 11 ? "✅ 사용 가능" : "❌ 2~10자";
    },
  },

  actions: {
    setNickname(raw: string) {
      const next = raw.trimStart().slice(0, 10);
      const curSaved = this.savedNickname.trim();

      this.nickname = next;

      if (curSaved !== "" && next.trim() !== curSaved) {
        this.savedNickname = "";
      }
    },
    hydrate() {
      const raw = localStorage.getItem(KEY);
      if (!raw) return;

      try {
        const parsed = JSON.parse(raw);
        if (
          typeof parsed === "object" &&
          parsed !== null &&
          typeof parsed.nickname === "string" &&
          typeof parsed.savedNickname === "string"
        ) {
          this.nickname = parsed.nickname;
          this.savedNickname = parsed.savedNickname;
        }
      } catch {}
    },
    save() {
      if (!this.isValidNickname) {
        return;
      }
      this.savedNickname = this.nickname.trim();
    },
  },
});
