let eyeIcon = document.getElementById('eyeIcon');
let password = document.getElementById('password');

eyeIcon.onclick = function(){
    if(password.type == "password"){
        password.type = "text";
        eyeIcon.src = "https://creazilla-store.fra1.digitaloceanspaces.com/icons/3232938/eye-open-icon-sm.png";
    }else{
        password.type = "password";
        eyeIcon.src = "https://creazilla-store.fra1.digitaloceanspaces.com/icons/3232937/eye-closed-icon-md.png";
    }
}