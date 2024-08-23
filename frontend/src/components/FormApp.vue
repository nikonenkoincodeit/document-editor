<template>
  <div class="login-form">
    <form @submit.prevent="handleSubmit">
      <div class="form-group">
        <label for="login" class="label">Login:</label>
        <input
          type="text"
          id="login"
          v-model="email"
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
          v-model="password"
          required
          placeholder="Enter your password"
          class="input"
        />
      </div>

      <button type="submit" class="btn">Submit</button>
    </form>
  </div>
</template>
  
  <script>
import { ref } from "vue";

export default {
  name: "LoginForm",
  setup() {
    const email = ref("");
    const password = ref("");

    const handleSubmit = () => {
      // Обработка отправки формы
      console.log("Email:", email.value);
      console.log("Password:", password.value);

      // Здесь можно добавить логику отправки данных на сервер или валидацию
    };

    return {
      email,
      password,
      handleSubmit,
    };
  },
};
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
</style>
  