const boxes = document.querySelectorAll(".unit-box");

boxes.forEach(box => {
    box.addEventListener("click", () => {

        // Collapse all boxes
        boxes.forEach(b => {
            b.classList.remove("active");
            const radio = b.querySelector("input[type='radio']");
            if (radio) radio.checked = false;
        });

        // Activate clicked box
        box.classList.add("active");

        // Auto-select radio
        const radio = box.querySelector("input[type='radio']");
        if (radio) radio.checked = true;
    });
});

