const toggleBtn = document.querySelector(".toggle-btn");
const LockIcon = document.querySelector(".icon i");

toggleBtn.addEventListener("click", ()=>{

    toggleBtn.classList.toggle("active");

    if(toggleBtn.classList.contains("active")){
        LockIcon.classList.replace("bxs-lock-open-alt", "bxs-lock-alt");
    }else{
        LockIcon.classList.replace("bxs-lock-alt", "bxs-lock-open-alt");
    }

});
