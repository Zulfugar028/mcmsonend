function toggleMenu() {
    const navList = document.querySelector(".nav_list");
    const openBtn = document.querySelector(".openMenu");
    const exitBtn = document.querySelector(".exit");

    navList.classList.toggle("active");
    openBtn.classList.toggle("hide");
    exitBtn.classList.toggle("show");

    if (navList.classList.contains("active")) {
        document.body.style.overflow = "hidden"; // fon skrollanmasın
    } else {
        document.body.style.overflow = "auto";
    }
}

// Alt menyuları mobil üçün kliklə açmaq
document.querySelectorAll('.nav_item > a').forEach(link => {
    link.addEventListener('click', function (e) {
        const subMenu = this.nextElementSibling;
        if (subMenu && subMenu.classList.contains('menu_down')) {
            e.preventDefault();
            subMenu.classList.toggle('open');
        }
    });
});

setTimeout(() => {
    contentModal.style.display = "Flex"
}, "30000");

const modalExit = document.querySelector(".modalExit")
const contentModal = document.querySelector(".contentModal")

modalExit.addEventListener("click", function () {
    contentModal.style.display = "none"
})

document.addEventListener("DOMContentLoaded", function () {
    const helpItems = document.querySelectorAll(".help_item");

    // Ekran eni 1024px-dən kiçikdirsə (mobil/tablet)
    if (window.innerWidth <= 1024) {
        helpItems.forEach(item => {
            item.addEventListener("click", function (e) {
                // Başqa açıq olanı bağlamaq (opsional)
                helpItems.forEach(i => {
                    if (i !== item) {
                        i.classList.remove("active");
                    }
                });

                // Kliklənən elementin açılıb-bağlanmasını dəyiş
                item.classList.toggle("active");
            });
        });
    }
});
