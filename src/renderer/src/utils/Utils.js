const isEmpty = (value) => {
  return value === undefined || value === null || value === ''
}

const regs = {
  email: /^[a-zA-Z0-9_-]+@[a-zA-Z0-9_-]+(\.[a-zA-Z0-9_-]+)+$/,
  nickname: /^[a-zA-Z0-9_-]{4,16}$/,
  pwd: /^[a-zA-Z0-9_-]{6,16}$/,
  rePwd: /^[a-zA-Z0-9_-]{6,16}$/,
  checkCode: /^[a-zA-Z0-9]{4}$/,
}

const verify = (type, value)=>{
    return regs[type].test(value);
}

export default{ 
    isEmpty,
    verify
}