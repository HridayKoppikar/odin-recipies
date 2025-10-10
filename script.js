let useRGB = false
let shade = 1.0;

window.onload = () => {
    const container = document.querySelector('.container');
    const gridSize = 16;
    const totalCells = gridSize * gridSize;
    for (let i = 0; i < totalCells; i++) {
        const cell = document.createElement('div');
        cell.classList.add('grid-cell');
        cell.className = "box";
        cell.addEventListener('mouseover', () => {onCellHover(cell)});
        container.appendChild(cell);
    }

    if (isTouchDevice()) {
        container.addEventListener('touchmove', function(event) {
            event.preventDefault();
            const touch = event.changedTouches[0];
            if (!touch) return;
            const targetElement = document.elementFromPoint(touch.clientX, touch.clientY);
            if (targetElement && targetElement.classList.contains('box')) {
                onCellHover(targetElement);
            }
        });
    }
};

function changeGridSize() {
    let newSize = prompt("Enter new grid size (max 99):");
    if (newSize === null) return;
    newSize = parseInt(newSize);
    if (isNaN(newSize) || newSize < 1 || newSize > 99) {
        alert("Invalid size. Please enter a number between 1 and 99.");
        return;
    }
    const container = document.querySelector('.container');
    container.innerHTML = '';
    const totalCells = newSize * newSize;
    for (let i = 0; i < totalCells; i++) {
        const cell = document.createElement('div');
        cell.classList.add('grid-cell');
        cell.className = "box";
        cell.addEventListener('mouseover', () => {onCellHover(cell)});
        container.appendChild(cell);
    }
    document.documentElement.style.setProperty('--grid-size', newSize);
}

function toggleRGBMode() {
    useRGB = !useRGB;
    const button = document.getElementById('toggleRGBBtn');
    const darkOverlay = 'linear-gradient(to right, rgba(0,0,0,0.3), rgba(0,0,0,0.3))';
    const rainbow = 'linear-gradient(to right, red, orange, yellow, green, blue, indigo, violet)';
    button.style.background = useRGB ? `${darkOverlay}, ${rainbow}` : 'darkslateblue';
}

function toggleShadeMode() {
    shade < 1.0 ? shade = 1.0 : shade = 0.0;
    console.log(shade);
    const button = document.getElementById('toggleShadeBtn');
    button.style.background = shade == 0.0 ? '#CEA2FD' : 'darkslateblue';
}

function clearGrid() {
    const cells = document.querySelectorAll('.box');
    cells.forEach(cell => {
        cell.classList.remove('painted');
        cell.style.backgroundColor = 'linen';
    });
}

function onCellHover(cell) {
    if (cell.classList.contains("painted")) return;
    cell.classList.add("painted");
    if (useRGB) {
        const r = Math.floor(Math.random() * 256);
        const g = Math.floor(Math.random() * 256);
        const b = Math.floor(Math.random() * 256);
        cell.style.backgroundColor = `rgba(${r}, ${g}, ${b}, ${shade})`;
    } else {
        cell.style.backgroundColor = `rgba(0, 0, 0, ${shade})`;
    }
    shade < 1.0 ? shade += 0.1 : shade = 1.0;
    console.log(shade);
    const button = document.getElementById('toggleShadeBtn')
    button.style.background = shade < 1.0 ? `linear-gradient(to right, darkslateblue ${shade*100}%, #CEA2FD)` : 'darkslateblue';
}

document.addEventListener('keydown', function(event) {
  if (event.key === 's') {
    toggleShadeMode();
  }

  if (event.key === 'r') {
    toggleRGBMode();
  }

  if (event.key === 'g') {
    changeGridSize();
  }
});

function isTouchDevice() {
  return 'ontouchstart' in window;
}
