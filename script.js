const GRIDSIZE = 600;
let rows = 16;
let cols = 16;


const container = document.querySelector(".container");
container.style.width = `${GRIDSIZE}px`;
container.style.height = `${GRIDSIZE}px`;


function makeGrid(size){
    container.innerHTML = '';
    
    for (let i = 0; i < (size * size); i++){
        const cell = document.createElement("div")
        cell.setAttribute("class","cell");        
        cell.style.width = `${(GRIDSIZE / cols) - 2}px`;
        cell.style.height = `${(GRIDSIZE / rows) - 2}px`;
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