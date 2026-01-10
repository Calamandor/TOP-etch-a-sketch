function makeGrid(size){
    const container = document.querySelector(".container")
    container.innerHTML = '';
    
    for (let i = 0; i < size; i++){
        const col = document.createElement("div");
        col.setAttribute("class", "column")
        for (let j = 0; j < size; j++){
            const cell = document.createElement("div")
            cell.setAttribute("class","cell");
            col.appendChild(cell);
        }
        container.appendChild(col);
    }
    
}

const btn = document.querySelector("#gridSize");

btn.addEventListener("click", ()=>{
    let size = parseInt(prompt("Enter a number for grid size", 16));
    makeGrid(size);
    const cells = document.querySelectorAll(".cell");
    cells.forEach(cell =>{
        cell.addEventListener("mouseenter", (e) => {
            e.target.style.backgroundColor = "black";
        })
    })
});