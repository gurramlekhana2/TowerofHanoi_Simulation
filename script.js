let pegs = [[], [], []];
let moveCount = 0;
let solving = false;

function addMove(text) {
    moveCount++;
    document.getElementById('moveCount').textContent = moveCount;
    const log = document.getElementById('moveLog');
    log.innerHTML += `<div>${text}</div>`;
    log.scrollTop = log.scrollHeight;
}

function createDisk(size) {
    const disk = document.createElement('div');
    disk.className = 'disk';
    disk.style.width = (80 + size * 20) + 'px';
    disk.style.height = (20 + size * 2) + 'px';
    disk.style.left = (50 - (40 + size * 10)) + 'px';
    disk.style.bottom = '0px';
    disk.setAttribute('data-size', size);
    return {element: disk, size: size};
}

function initGame() {
    pegs = [[], [], []];
    moveCount = 0;
    solving = false;
    
    document.getElementById('moveCount').textContent = '0';
    document.getElementById('moveLog').innerHTML = '';
    
    // Clear pegs
    document.querySelectorAll('.peg').forEach(peg => {
        peg.innerHTML = '<div class="base"></div>';
    });
    
    const numDisks = parseInt(document.getElementById('disks').value);
    
    // Add disks to peg 0
    for(let i = numDisks; i >= 1; i--) {
        const disk = createDisk(i);
        pegs[0].push(disk);
        document.getElementById('peg0').appendChild(disk.element);
    }
    
    addMove(`New game started with ${numDisks} disks`);
}

function moveDisk(from, to) {
    if(pegs[from].length === 0) return false;
    
    const disk = pegs[from].pop();
    const targetPeg = document.getElementById(`peg${to}`);
    
    // Check valid move
    if(pegs[to].length > 0 && pegs[to][pegs[to].length-1].size < disk.size) {
        pegs[from].push(disk);
        return false;
    }
    
    // Animate move
    const fromPeg = document.getElementById(`peg${from}`);
    disk.element.style.transition = 'none';
    disk.element.style.bottom = '320px';
    disk.element.style.left = 'calc(50% - 15px)';
    
    setTimeout(() => {
        targetPeg.appendChild(disk.element);
        pegs[to].push(disk);
        
        // Position disks
        const disks = targetPeg.querySelectorAll('.disk');
        for(let i = 0; i < disks.length; i++) {
            disks[i].style.bottom = (i * 24) + 'px';
        }
        
        disk.element.style.transition = 'all 0.3s ease';
        addMove(`Move disk ${disk.size} from peg ${from+1} to peg ${to+1}`);
    }, 300);
    
    return true;
}

function solveGame() {
    if(solving) return;
    solving = true;
    
    const numDisks = pegs[0].length;
    solveHanoi(numDisks, 0, 2, 1);
}

function solveHanoi(n, source, dest, aux) {
    if(n === 1) {
        setTimeout(() => {
            moveDisk(source, dest);
            if(n === 1 && pegs[2].length === pegs[0].length) {
                solving = false;
                addMove('Puzzle solved!');
            }
        }, 500);
        return;
    }
    
    setTimeout(() => solveHanoi(n-1, source, aux, dest), 500);
    setTimeout(() => moveDisk(source, dest), 1000);
    setTimeout(() => solveHanoi(n-1, aux, dest, source), 1500);
}

function resetGame() {
    initGame();
}

// Drag & drop (bonus feature)
let draggedDisk = null;

document.querySelectorAll('.peg').forEach(peg => {
    peg.addEventListener('dragover', e => e.preventDataTransfered(e));
    peg.addEventListener('drop', e => {
        e.preventDefault();
        if(draggedDisk && !solving) {
            // Simple drag-drop logic here
        }
    });
});

document.getElementById('peg0').addEventListener('dragstart', e => {
    if(e.target.classList.contains('disk') && !solving) {
        draggedDisk = e.target;
    }
});
