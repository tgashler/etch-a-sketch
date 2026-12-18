const canvas = document.querySelector(".canvas");
const editBtn = document.querySelector(".editBtn");
const eraserBtn = document.querySelector(".eraserBtn");
const colorBtn = document.querySelector(".colorBtn");
const buttons = document.querySelectorAll(".btn")
const colorInput = document.querySelector("#colorPicker");
const underline = document.querySelector(".underline")

let tool = "edit";
let isMouseDown = false;
let rows = 16;
let columns = 16;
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

function updateFirst(event) {
    document.documentElement.style.setProperty('--user-color', event.target.value);
    userColor = event.target.value;
}



//Painting logic


for (let i = 0; i < rows; i++) {
    const canvasRow = document.createElement("div");

    canvasRow.classList.add("canvasRow");
    canvas.appendChild(canvasRow);

    for (let j = 0; j < columns; j++) {
        const cell = document.createElement("div");
        cell.classList.add("cell");
        cell.id = `div_${i}_${j}`;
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
            else if (event.shiftKey) {
                let pos = getCoordinatesFromId(event.target.id);
            }
            else if (tool === "edit") {
                cell.style.backgroundColor = userColor;
            } else {
                cell.style.backgroundColor = "";
            }
        })
    }
}

    document.addEventListener("mouseup", (event) => {
        isMouseDown = false;
        if (isShiftDown) {
            let pos = getCoordinatesFromId(event.target.id);
            pos.x
        }
    });

    function getCoordinatesFromId(c) {
        let first_underscore = c.indexOf('_', 0);
        if (first_underscore < 0)
            throw new Error('No first underscore');
        let second_underscore = c.indexOf('_', first_underscore + 1);
        if (second_underscore < 0)
            throw new Error('No second underscore');
        let x = Number(c.substring(first_underscore + 1, second_underscore));
        let y = Number(c.substring(second_underscore + 1));
        return {
            x: x,
            y: y,
        }
    }

    function fill_pixel(x, y){
        let pixel = document.querySelector(`#div_${x}_${y}`)
        pixel.style.backgroundColor = userColor;
    }

    function calculateLine(a, b) {
        let width = Math.abs(b.x - a.x);
        let height = Math.abs(b.y - a.y);

        if (width > height) {
            let slope = height / width;
            if (b.x > a.x) {
                for (let x = a.x; x <= b.x; x++){
                    y = (x - a.x) * slope + a.y;
                    fill_pixel(x, y);
                }
            } else {
                for (let x = a.x; x <= b.x; x--){
                    y = (x - a.x) * slope + a.y;
                    fill_pixel(x, y);
                }
            }
        } else {
            let invslope = width / height;
            if (b.y > a.y) {
                for (let y = a.y; y < b.y; y++) {
                    x = (y - a.y) * invslope + a.x;
                    fill_pixel(x, y);
                }
            } else {
                for (let y = a.y; y < b.y; y--) {
                    x = (y - a.y) * invslope + a.x;
                    fill_pixel(x, y);
                }
            }
        }
    }
