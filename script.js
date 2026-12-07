let filters = {

    Brightness: {
        value: 100,
        min: 0,
        max: 200,
        unit: "%"
    },
    Contrast: {
        value: 100,
        min: 0,
        max: 200,
        unit: "%"
    },
    Saturation: {
        value: 100,
        min: 0,
        max: 200,
        unit: "%"
    },
    HueRotation: {
        value: 0,
        min: 0,
        max: 360,
        unit: "deg"
    },
    Blur: {
        value: 0,
        min: 0,
        max: 20,
        unit: "px"
    },
    Grayscale: {
        value: 0,
        min: 0,
        max: 100,
        unit: "%"
    },
    Sepia: {
        value: 0,
        min: 0,
        max: 100,
        unit: "%"
    },
    Opacity: {
        value: 100,
        min: 0,
        max: 100,
        unit: "%"
    },
    Invert: {
        value: 0,
        min: 0,
        max: 100,
        unit: "%"
    }
}

const filtersContainer = document.querySelector(".filters");

const imageCanvas = document.querySelector("#image-canvas");

const imgInput = document.querySelector("#image-input");

const canvasCtx = imageCanvas.getContext("2d");

const resetBtn = document.querySelector("#reset-btn");

const downloadBtn = document.querySelector("#download-btn");

const presetContainer = document.querySelector(".presets");

let file = null;

let image = null;

function createFilterElement(name, unit = "%", value, min, max) {

    const div = document.createElement("div");
    div.classList.add("filter");

    const input = document.createElement("input");
    input.type = "range";
    input.min = min;
    input.max = max;
    input.value = value;
    input.id = name;

    const p = document.createElement("p");
    p.innerText = name

    div.appendChild(p);
    div.appendChild(input);

    input.addEventListener("input", event => {

        filters[name].value = input.value;
        applyFilters()
    });

    return div;
}

function createFilters(){

    Object.keys(filters).forEach(key => {

    const filterElement = createFilterElement(key,
        filters[key].unit,
        filters[key].value,
        filters[key].min,
        filters[key].max
    )

    filtersContainer.appendChild(filterElement);
});

}

createFilters();


imgInput.addEventListener("change", (event) => {

    imageCanvas.style.display = "block";


    file = event.target.files[0];

    const imagePlaceholder = document.querySelector(".placeholder")
    imagePlaceholder.style.display = "none";

    const img = new Image();
    img.src = URL.createObjectURL(file);

    img.onload = () => {
        image = img;
        imageCanvas.width = img.width;
        imageCanvas.height = img.height;
        canvasCtx.drawImage(img, 0, 0);

    }
})

function applyFilters() {

    canvasCtx.clearRect(0, 0, imageCanvas.width, imageCanvas.height)

    canvasCtx.filter =
        `
    brightness(${filters.Brightness.value}${filters.Brightness.unit})
    contrast(${filters.Contrast.value}${filters.Contrast.unit})
    saturate(${filters.Saturation.value}${filters.Saturation.unit})
    hue-rotate(${filters.HueRotation.value}${filters.HueRotation.unit})
    blur(${filters.Blur.value}${filters.Blur.unit})
    grayscale(${filters.Grayscale.value}${filters.Grayscale.unit})
    sepia(${filters.Sepia.value}${filters.Sepia.unit})
    opacity(${filters.Opacity.value}${filters.Opacity.unit})
    invert(${filters.Invert.value}${filters.Invert.unit})
    `

    canvasCtx.drawImage(image, 0, 0);

};


resetBtn.addEventListener("click", () => {

    filters = {

        Brightness: {
            value: 100,
            min: 0,
            max: 200,
            unit: "%"
        },
        Contrast: {
            value: 100,
            min: 0,
            max: 200,
            unit: "%"
        },
        Saturation: {
            value: 100,
            min: 0,
            max: 200,
            unit: "%"
        },
        HueRotation: {
            value: 0,
            min: 0,
            max: 360,
            unit: "deg"
        },
        Blur: {
            value: 0,
            min: 0,
            max: 20,
            unit: "px"
        },
        Grayscale: {
            value: 0,
            min: 0,
            max: 100,
            unit: "%"
        },
        Sepia: {
            value: 0,
            min: 0,
            max: 100,
            unit: "%"
        },
        Opacity: {
            value: 100,
            min: 0,
            max: 100,
            unit: "%"
        },
        Invert: {
            value: 0,
            min: 0,
            max: 100,
            unit: "%"
        }
    }


    applyFilters();
    filtersContainer.innerHTML="";
    createFilters();

})

downloadBtn.addEventListener("click",()=>{

    const link = document.createElement("a");
    link.download = "edited-image.png";
    link.href = imageCanvas.toDataURL();
    link.click();

})

const presets = {
    Normal: {
        Brightness: 100,
        Contrast: 100,
        Saturation: 100,
        HueRotation: 0,
        Blur: 0,
        Grayscale: 0,
        Sepia: 0,
        Opacity: 100,
        Invert: 0
    },

    Drama: {
        Brightness: 90,
        Contrast: 150,
        Saturation: 130,
        HueRotation: 0,
        Blur: 0,
        Grayscale: 0,
        Sepia: 5,
        Opacity: 100,
        Invert: 0
    },

    Vintage: {
        Brightness: 105,
        Contrast: 90,
        Saturation: 75,
        HueRotation: 350,
        Blur: 0.5,
        Grayscale: 10,
        Sepia: 35,
        Opacity: 100,
        Invert: 0
    },

    OldSchool: {
        Brightness: 110,
        Contrast: 85,
        Saturation: 65,
        HueRotation: 0,
        Blur: 0,
        Grayscale: 30,
        Sepia: 45,
        Opacity: 100,
        Invert: 0
    },

    BlackAndWhite: {
        Brightness: 105,
        Contrast: 125,
        Saturation: 0,
        HueRotation: 0,
        Blur: 0,
        Grayscale: 100,
        Sepia: 0,
        Opacity: 100,
        Invert: 0
    },

    Warm: {
        Brightness: 110,
        Contrast: 105,
        Saturation: 120,
        HueRotation: 340,
        Blur: 0,
        Grayscale: 0,
        Sepia: 20,
        Opacity: 100,
        Invert: 0
    },

    Cool: {
        Brightness: 105,
        Contrast: 110,
        Saturation: 110,
        HueRotation: 190,
        Blur: 0,
        Grayscale: 0,
        Sepia: 0,
        Opacity: 100,
        Invert: 0
    },

    Cinematic: {
        Brightness: 90,
        Contrast: 140,
        Saturation: 85,
        HueRotation: 10,
        Blur: 0,
        Grayscale: 10,
        Sepia: 15,
        Opacity: 100,
        Invert: 0
    },

    Retro: {
        Brightness: 115,
        Contrast: 85,
        Saturation: 130,
        HueRotation: 330,
        Blur: 0.5,
        Grayscale: 0,
        Sepia: 25,
        Opacity: 100,
        Invert: 0
    },

    Fade: {
        Brightness: 115,
        Contrast: 75,
        Saturation: 80,
        HueRotation: 0,
        Blur: 0,
        Grayscale: 5,
        Sepia: 10,
        Opacity: 100,
        Invert: 0
    },

    Moody: {
        Brightness: 75,
        Contrast: 145,
        Saturation: 70,
        HueRotation: 210,
        Blur: 0,
        Grayscale: 15,
        Sepia: 10,
        Opacity: 100,
        Invert: 0
    },

    Dreamy: {
        Brightness: 120,
        Contrast: 85,
        Saturation: 115,
        HueRotation: 15,
        Blur: 2,
        Grayscale: 5,
        Sepia: 15,
        Opacity: 100,
        Invert: 0
    }, Noir: {
        Brightness: 85,
        Contrast: 160,
        Saturation: 0,
        HueRotation: 0,
        Blur: 0,
        Grayscale: 100,
        Sepia: 0,
        Opacity: 100,
        Invert: 0
    }
};


Object.keys(presets).forEach(presetName=>{

    const presetButton = document.createElement("button");
    presetButton.classList.add("btn");
    presetButton.innerText = presetName;
    presetContainer.appendChild(presetButton)

    presetButton.addEventListener("click",()=>{

       const preset = presets[presetName];

       Object.keys(preset).forEach((filterName)=>{

        filters[filterName].value = preset[filterName];

       })
    
       applyFilters()

       filtersContainer.innerHTML=""

       createFilters();
    })
})
