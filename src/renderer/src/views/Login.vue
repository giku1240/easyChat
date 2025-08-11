<template>
  <div class="login-panel">
    <div class="title drag">EasyChat</div>
    <div class="login-form">
      <div class="err-msg">{{ errMsg }}</div>
      <el-form
        :model="formData" ref="formDataRef" label-width="0px" @submit.prevent>
      <!--input输入-->
        <el-form-item prop="email">
          <el-input size="large" clearable placeholder="Enter your email address:" v-model.trim="formData.email" @focus="clearErrMsg">
            <template #prefix>
              <span class="iconfont icon-email"></span>
            </template>
          </el-input>
        </el-form-item>
        <el-form-item prop="nickname" v-if="!isLogin">
          <el-input size="large" clearable placeholder="Enter your nickname:" v-model.trim="formData.nickname" @focus="clearErrMsg">
            <template #prefix>
              <span class="iconfont icon-user-nick"></span>
            </template>
          </el-input>
        </el-form-item>
        <el-form-item prop="pwd" >
          <el-input size="large" show-password clearable placeholder="Enter your password:" v-model.trim="formData.pwd" @focus="clearErrMsg">
            <template #prefix>
              <span class="iconfont icon-password"></span>
            </template>
          </el-input>
        </el-form-item>
        <el-form-item prop="rePwd" v-if="!isLogin">
          <el-input size="large" show-password clearable placeholder="Re-enter your password:" v-model.trim="formData.rePwd" @focus="clearErrMsg">
            <template #prefix>
              <span class="iconfont icon-password"></span>
            </template>
          </el-input>
        </el-form-item>
        <el-form-item prop="checkCode" >
          <el-input size="large" clearable placeholder="Enter verifying code:" v-model.trim="formData.checkCode" @focus="clearErrMsg">
            <template #prefix>
              <span class="iconfont icon-checkcode"></span>
            </template>
          </el-input>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" class="login-btn" @click="submit">{{isLogin?'Login':'Register'}}</el-button>
        </el-form-item>
        <div class="bottom-link">
            <span class="a-link" @click="loginOrRegister">{{isLogin?'No account?':'Already have an account?'}}</span>
        </div>
      </el-form>
    </div>
  </div>
</template>

<script setup>
// import { is } from "@electron-toolkit/utils";
import { ref, reactive, getCurrentInstance, nextTick } from "vue"
const { proxy } = getCurrentInstance();
const formData = ref({});
const formDataRef = ref(); 
// const rules = {
//   email: [{ required: true, message: "enter your email address" }],
//   nickname: [{ required: true, message: "enter your nickname" }],
//   pwd: [{ required: true, message: "enter your password" }],
//   rePwd: [{ required: true, message: "re-enter your password" }],
//   checkCode: [{ required: true, message: "enter check code" }],
// };
const isLogin = ref(true);
const errMsg = ref("");
const submit = ()=>{
  clearErrMsg();
  if(!checkValue("email", formData.value.email, "enter a correct email address")){
    return;
  }
  if(!isLogin.value && !checkValue("nickname", formData.value.nickname, "enter your nickname")){
    return;
  }
  if(!checkValue("pwd", formData.value.pwd, "enter a correct password")){
    return;
  }
  if(!isLogin.value && !checkValue("rePwd", formData.value.rePwd, "re-enter your password correctly")){
    return;
  }
  if(!checkValue("checkCode", formData.value.checkCode, "enter a correct check code")){
    return;
  }
  if(formData.value.pwd !== formData.value.rePwd){
    errMsg.value = "password does not match";
    return;
  }
}

const checkValue = (type, value, msg)=>{
  if(proxy.$utils.isEmpty(value) || !proxy.$utils.verify(type, value)){
    errMsg.value = msg;
    return false;
  }
  return true;
}

const clearErrMsg = ()=>{
  errMsg.value = "";
  console.log(errMsg.value);
}

const loginOrRegister = ()=>{
  isLogin.value = !isLogin.value;
  window.ipcRenderer.send('loginOrRegister',isLogin.value);
  nextTick(()=>{
    formDataRef.value.resetFields();
    console.log(formData.value);
    formData.value = {};
    clearErrMsg();
  })
}
</script>

<style lang="scss" scoped>
.email-select {
  width: 250px;
}  
.loading-panel {
  height: calc(100vh - 32px);
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;
  img {
    width: 300px;
  }
}
.login-panel {
  background: #fff;
  border-radius: 3px;
  border: 1px solid #ffffff;

  .title {
    height: 30px;
    padding: 5px 0px 0px 10px;
  }

  .login-form {
    padding: 0px 15px 29px 15px;
    :deep(.el-input__wrapper) {
      box-shadow: none;
      border-radius: none;
    }

    .el-form-item {
      border-bottom: 1px solid #ddd;
    }

    .email-panel {
      align-items: center;
      width: 100%;
      display: flex;
      .input {
        flex: 1;
      }
      .icon-down {
        margin-left: 3px;
        width: 16px;
        cursor: pointer;
        border: none;
      }
    }

    .err-msg {
      line-height: 30px;
      height: 30px;
      color: #fb7373;
    }

    .check-code-panel {
      display: flex;
      .check-code {
        cursor: pointer;
        width: 120px;
        margin-left: 5px;
      }
    }
    
    .login-btn {
      margin-top: 20px;
      width: 100%;
      background: #07c145d6;
      height: 36px;
      font-size: 16px;
    }
    .bottom-link {
      text-align: right;
    }
  }
}

</style>
