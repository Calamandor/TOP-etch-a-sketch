const GRIDSIZE = 600;
let sqauresPerSide = 16;


const container = document.querySelector(".container");
container.style.width = container.style.height = `${GRIDSIZE}px`;


function makeGrid(sqauresPerSide){
    const numberOfCells = (sqauresPerSide * sqauresPerSide);
    const cellSize = `${(GRIDSIZE / sqauresPerSide) - 2}px`;
    
    for (let i = 0; i < numberOfCells; i++){
        const cell = document.createElement("div");       
        cell.style.width = cell.style.height = cellSize;
        cell.classList.add("cell");

        container.appendChild(cell);
        
        cell.addEventListener("mouseenter", (e) => {
            e.target.style.backgroundColor = "black";
        });
    }
    
}

function removeCells() {
    while (container.firstChild) {
        container.removeChild(container.firstChild);
    }
}

const btn = document.querySelector("#gridSize");

btn.addEventListener("click", ()=>{
    let size = parseInt(prompt("Enter a number for grid size", 16));
    removeCells();
    makeGrid(size);
    
});