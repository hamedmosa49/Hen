document.addEventListener("DOMContentLoaded", () => {

    const loadingScreen = document.querySelector(".loading-screen");

    // مدة ظهور شاشة الـLoading
    const loadingTime = 3800;

    setTimeout(() => {

        // خروج ناعم
        loadingScreen.classList.add("hide");

        // الانتقال للصفحة الرئيسية
        setTimeout(() => {
            window.location.href = "home.html";
        }, 700);

    }, loadingTime);

});