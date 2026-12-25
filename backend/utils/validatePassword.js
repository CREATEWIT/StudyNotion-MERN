const validatePassword = (password)=>{
    if(!password || password.length<8){
        return false;
    }
    return true;

};

module.exports = validatePassword;