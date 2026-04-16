function modelpage(){
    var jmodel = document.getElementById('cmodel');
    var jclose = document.querySelector('.close');
        jmodel.style.visibility="visible";
    jclose.addEventListener("click",()=>{
        jmodel.removeAttribute("style");
    })
}