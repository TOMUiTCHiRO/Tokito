function goPage(){
    document.body.classList.add("fade-out");

    setTimeout(function(){
        window.location.href = "blank.html";
    },500);
}