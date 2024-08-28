<template>
  <div class="login-form">
    <form @submit.prevent="handleSubmit">
      <div class="form-group">
        <label for="login" class="label">Login:</label>
        <input
          type="text"
          id="login"
          v-model.trim="login"
          required
          placeholder="Enter your login"
          class="input"
        />
      </div>

      <div class="form-group">
        <label for="password" class="label">Password:</label>
        <input
          type="password"
          id="password"
          v-model.trim="password"
          required
          placeholder="Enter your password"
          class="input"
        />
      </div>

      <button type="submit" class="btn">Submit</button>
    </form>
    <ModalApp
      :isOpen="isModalOpened"
      @modal-close="closeModal"
      name="first-modal"
    >
      <template #content
        ><h2 class="modal-title">{{ modalText }}</h2></template
      >
    </ModalApp>
  </div>
</template>
  
<script setup>
import { ref, onUnmounted } from "vue";
import ModalApp from "../components/ModalApp.vue";
import { useAuthStore } from "../stores/auth";
import { TEXT_INCORRECT_DATA_WATER } from "../constants";

const emit = defineEmits(["goToNextPage"]);

const store = useAuthStore();

const isModalOpened = ref(false);
const modalText = ref("");

const openModal = () => {
  isModalOpened.value = true;
};
const closeModal = () => {
  isModalOpened.value = false;
};

const password = ref("");
const login = ref("");

const clearForm = () => {
  login.value = "";
  password.value = "";
};

const handleSubmit = () => {
  store.updateUserData("password", password.value.toLowerCase());
  store.updateUserData("login", login.value.toLowerCase());

  if (store.isLogin) return emit("goToNextPage");

  modalText.value = TEXT_INCORRECT_DATA_WATER;
  isModalOpened.value = !store.isLogin;
  clearForm();
};

onUnmounted(() => clearForm());
</script>
  
  <style scoped lang="scss">
.login-form {
  padding: 20px;
  background: #fff;
  border-radius: 15px;
  max-width: 400px;
  width: 90%;
  margin: 0 auto;
}

.form-group {
  margin-bottom: 20px;
}

.label {
  display: block;
  margin-bottom: 5px;
  font-size: 12px;
  font-weight: 500;
}

.input {
  width: 100%;
  padding: 8px;
  border-radius: 4px;
  box-sizing: border-box;
  margin-bottom: 10px;
  border: 0;
  outline: 1px solid rgb(93, 93, 93);
  &.error {
    outline: 1px solid red;
    color: red;
    -webkit-box-shadow: 0px 0px 22px 0px rgba(255, 0, 0, 0.2);
    -moz-box-shadow: 0px 0px 22px 0px rgba(255, 0, 0, 0.2);
    box-shadow: 0px 0px 22px 0px rgba(255, 0, 0, 0.2);
  }
}

.btn {
  display: block;
  margin: 0 auto;
}
.modal-title {
  font-size: 20px;
  font-weight: 700;
}
</style>
  