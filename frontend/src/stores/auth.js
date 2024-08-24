import { computed, ref, reactive } from "vue";
import { defineStore } from "pinia";
import { PASSWORD, LOGIN } from "../constants";

export const useAuthStore = defineStore("auth", () => {
  const userData = reactive({ password: "", login: "" });

  const isLogin = computed(
    () => PASSWORD === userData.password && LOGIN === userData.login
  );

  function updateUserData(key, value) {
    userData[key] = value;
  }

  return { isLogin, userData, updateUserData };
});
