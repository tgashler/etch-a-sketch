const canvas = document.querySelector(".canvas");

let rows = 16;
let columns = 16;

for (let i = 0; i < rows; i++) {
    const canvasRow = document.createElement("div");

    canvasRow.classList.add("canvasRow");
    canvas.appendChild(canvasRow);

    for (let j = 0; j < columns; j++) {
        const cell = document.createElement("div");
        cell.classList.add("cell");
        canvasRow.appendChild(cell);

        cell.addEventListener("mouseenter", () => {
            cell.classList.add("color");
        })
    }


}
