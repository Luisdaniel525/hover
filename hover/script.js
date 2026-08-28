const items = document.querySelectorAll(".item");

items.forEach((item) => {
    item.clicked = false;

    item.addEventListener("click", () => {

        
        if (item.clicked) {
            gsap.to(item, {
                width: "15vw",
                duration: 1.5,
                ease: "elastic.out(1, 0.6)"
            });

            item.clicked = false;
            return;
        }

        
        items.forEach((it) => {
            it.clicked = false;

            gsap.to(it, {
                width: "15vw",
                duration: 1,
                ease: "power2.out"
            });
        });

        
        item.clicked = true;

        gsap.to(item, {
            width: "45vw",
            duration: 1.5,
            ease: "elastic.out(1, 0.6)"
        });
    });
});