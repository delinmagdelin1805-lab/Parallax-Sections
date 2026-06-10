/* Parallax Sections */

window.addEventListener("scroll", () => {

    const scrollValue =
        window.scrollY;

    document.querySelector(".hero .content")
        .style.transform =
        `translateY(${scrollValue * 0.2}px)`;

});