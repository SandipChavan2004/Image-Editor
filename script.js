let filters = {
    Brightness: { value: 100, min: 0, max: 200, unit: "%" },
    Contrast: { value: 100, min: 0, max: 200, unit: "%" },
    Saturation: { value: 100, min: 0, max: 200, unit: "%" },
    Huerotation: { value: 0, min: 0, max: 360, unit: "deg" },
    Blur: { value: 0, min: 0, max: 20, unit: "px" },
    Graysacale: { value: 0, min: 0, max: 100, unit: "%" },
    Sepia: { value: 0, min: 0, max: 100, unit: "%" },
    Opacity: { value: 100, min: 0, max: 100, unit: "%" },
    Invert: { value: 0, min: 0, max: 100, unit: "%" }
};

const imageCanvas = document.querySelector("#image-canvas");
const ctx = imageCanvas.getContext("2d");
const imageInput = document.querySelector("#image-input");
const filterContainer = document.querySelector(".filters");
const resetBtn = document.querySelector("#reset-btn");
const downloadBtn = document.querySelector("#download-btn");
const placeholder = document.querySelector(".placeholder");

let image = null;

/* ---------------- CREATE FILTER SLIDERS ---------------- */
function createFilters() {
    filterContainer.innerHTML = "";
    Object.keys(filters).forEach(name => {
        const div = document.createElement("div");
        div.className = "filter";

        const label = document.createElement("p");
        label.innerText = name;

        const input = document.createElement("input");
        input.type = "range";
        input.min = filters[name].min;
        input.max = filters[name].max;
        input.value = filters[name].value;
        input.id = name;

        input.addEventListener("input", () => {
            filters[name].value = input.value;
            applyFilters();
        });

        div.appendChild(label);
        div.appendChild(input);
        filterContainer.appendChild(div);
    });
}
createFilters();

/* ---------------- LOAD IMAGE ---------------- */
imageInput.addEventListener("change", e => {
    const file = e.target.files[0];
    if (!file) return;

    image = new Image();
    image.src = URL.createObjectURL(file);

    image.onload = () => {
        imageCanvas.width = image.width;
        imageCanvas.height = image.height;
        imageCanvas.style.display = "block";
        placeholder.style.display = "none";
        applyFilters();
    };
});

/* ---------------- APPLY FILTERS ---------------- */
function applyFilters() {
    if (!image) return;

    ctx.filter = `
        brightness(${filters.Brightness.value}%)
        contrast(${filters.Contrast.value}%)
        saturate(${filters.Saturation.value}%)
        hue-rotate(${filters.Huerotation.value}deg)
        blur(${filters.Blur.value}px)
        grayscale(${filters.Graysacale.value}%)
        sepia(${filters.Sepia.value}%)
        opacity(${filters.Opacity.value}%)
        invert(${filters.Invert.value}%)
    `;

    ctx.clearRect(0, 0, imageCanvas.width, imageCanvas.height);
    ctx.drawImage(image, 0, 0);
}

/* ---------------- RESET ---------------- */
resetBtn.addEventListener("click", () => {
    ctx.filter = "none";

    Object.keys(filters).forEach(key => {
        filters[key].value =
            key === "Opacity" ? 100 :
            key === "Brightness" || key === "Contrast" || key === "Saturation"
                ? 100
                : 0;

        const slider = document.getElementById(key);
        if (slider) slider.value = filters[key].value;
    });

    applyFilters();
});

/* ---------------- DOWNLOAD ---------------- */
downloadBtn.addEventListener("click", () => {
    const link = document.createElement("a");
    link.download = "edited-image.png";
    link.href = imageCanvas.toDataURL();
    link.click();
});

/* ---------------- PRESETS ---------------- */
const presets = {
    vintage: {
        Brightness: 110,
        Contrast: 110,
        Saturation: 90,
        Sepia: 30
    },
    cold: {
        Brightness: 105,
        Contrast: 110,
        Saturation: 80,
        Huerotation: 200
    },
    warm: {
        Brightness: 110,
        Contrast: 105,
        Saturation: 130,
        Sepia: 10
    },
    bw: {
        Graysacale: 100,
        Contrast: 120
    },
    sunset: {
        Brightness: 115,
        Contrast: 120,
        Saturation: 140,
        Sepia: 15,
        Huerotation: 10
    },
    softpink: {
        Brightness: 110,
        Contrast: 100,
        Saturation: 120,
        Sepia: 5,
        Huerotation: 330
    },
    moodygreen: {
        Brightness: 95,
        Contrast: 125,
        Saturation: 90,
        Huerotation: 90
    },
    cinematic: {
        Brightness: 105,
        Contrast: 130,
        Saturation: 85,
        Sepia: 10
    },
    darkmatte: {
        Brightness: 90,
        Contrast: 110,
        Saturation: 80
    },
    iceblue: {
        Brightness: 105,
        Contrast: 115,
        Saturation: 75,
        Huerotation: 200
    },
    hdrpop: {
        Brightness: 110,
        Contrast: 140,
        Saturation: 160
    },
    retrofade: {
        Brightness: 100,
        Contrast: 90,
        Saturation: 70,
        Sepia: 20
    }
};

document.querySelectorAll(".presets button").forEach(btn => {
    btn.addEventListener("click", () => {
        const preset = presets[btn.dataset.preset];

        Object.keys(filters).forEach(key => {
            filters[key].value = preset[key] ?? (
                key === "Opacity" ? 100 :
                key === "Brightness" || key === "Contrast" || key === "Saturation"
                    ? 100
                    : 0
            );

            const slider = document.getElementById(key);
            if (slider) slider.value = filters[key].value;
        });

        applyFilters();
    });
});