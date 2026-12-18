const canvas = document.querySelector(".canvas");
const editBtn = document.querySelector(".editBtn");
const eraserBtn = document.querySelector(".eraserBtn");
const colorBtn = document.querySelector(".colorBtn");
const buttons = document.querySelectorAll(".btn")
const colorInput = document.querySelector("#colorPicker");
const underline = document.querySelector(".underline")
const slider = document.querySelector("#resolutionRange");
const gridBtn = document.querySelector("#gridCheckbox")

let tool = "edit";
let isMouseDown = false;
let rows = 20;
let columns = rows;
let userColor = colorInput.value;
let down_x = 0;
let down_y = 0;

//Toolbar Logic
buttons.forEach((button) => {
    button.addEventListener("mouseover", () => {
        button.classList.add("scale");
    });
    button.addEventListener("mouseout", () => {
        button.classList.remove("scale");
    });
});

editBtn.addEventListener("click", () => {
    editBtn.classList.add("underline");
    eraserBtn.classList.remove("underline");
    tool = "edit";
});

eraserBtn.addEventListener("click", () => {
    eraserBtn.classList.add("underline");
    editBtn.classList.remove("underline")
    tool = "eraser";
})

colorBtn.addEventListener("click", () => {
    colorInput.click();
});

colorInput.addEventListener("input", updateFirst);

gridBtn.addEventListener("change", (event) => {
    let tempCell = document.querySelectorAll(".cell")
    tempCell.forEach((cell) => {
            if (event.target.checked) {
        cell.style.borderStyle = "solid";
    } else {
        cell.style.borderStyle = "none";
    }
    })


});

function updateFirst(event) {
    document.documentElement.style.setProperty('--user-color', event.target.value);
    userColor = event.target.value;
}

slider.addEventListener("input", () => {
    const currentValue = Number(slider.value);
    rows = currentValue;
    columns = currentValue;
    createCanvas();
});

document.addEventListener("mouseup", (event) => {
    isMouseDown = false;
});

//Painting logic
function createCanvas() {
    canvas.replaceChildren();
    gridBtn.checked = true;
    for (let i = 0; i < rows; i++) {
        const canvasRow = document.createElement("div");

        canvasRow.classList.add("canvasRow");
        canvas.appendChild(canvasRow);

        for (let j = 0; j < columns; j++) {
            const cell = document.createElement("div");
            cell.classList.add("cell");
            canvasRow.appendChild(cell);
            cell.addEventListener("mouseover", (event) => {
                if (isMouseDown) {
                    if (event.ctrlKey || event.metaKey) {
                        cell.style.backgroundColor = "";
                    }
                    else if (tool === "edit") {
                        cell.style.backgroundColor = userColor;
                    } else {
                        cell.style.backgroundColor = "";
                    }

                }

            })
            cell.addEventListener("mousedown", (event) => {
                isMouseDown = true;

                if (event.ctrlKey || event.metaKey) {
                    cell.style.backgroundColor = "";
                }
                else if (tool === "edit") {
                    cell.style.backgroundColor = userColor;
                } else {
                    cell.style.backgroundColor = "";
                }
            })
        }
    }
}

createCanvas();