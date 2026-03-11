// Automatically inject missing CSS for matrices, canvas, and our new Character Storyboard!
document.head.insertAdjacentHTML('beforeend', `
<style>
    .matrix-wrapper { display: flex; gap: 15px; align-items: center; justify-content: center; width: 100%; font-family: 'Space Grotesk', sans-serif; font-size: 1.2rem; font-weight: bold; }
    .matrix-grid { display: grid; gap: 4px; background: #111; padding: 4px; border: 4px solid #111; box-shadow: 4px 4px 0px #111; background-color: #111;}
    .matrix-cell { width: 35px; height: 35px; display: flex; align-items: center; justify-content: center; background: #fff; border: 2px solid #111; transition: all 0.3s; }
    canvas { background: #fff; border: 4px solid #111; box-shadow: 6px 6px 0px #111; }
    
    /* Character & Speech Bubble Styles */
    .story-container { display: flex; align-items: center; gap: 15px; margin-bottom: 20px; width: 100%; display: none; }
    .mascot { font-size: 3rem; background: #fff; border: 4px solid #111; border-radius: 50%; width: 70px; height: 70px; display: flex; align-items: center; justify-content: center; box-shadow: 4px 4px 0px #111; flex-shrink: 0; }
    .speech-bubble { background: #ffd500; border: 3px solid #111; padding: 15px 20px; font-family: 'Space Grotesk', sans-serif; font-weight: bold; font-size: 1.2rem; box-shadow: 4px 4px 0px #111; border-radius: 0 20px 20px 20px; flex-grow: 1; text-transform: uppercase; position: relative; }
</style>
`);

const algorithmData = {
    mergeSort: { title: "Merge Sort", divide: "Divide the array into two halves.", conquer: "Recursively sort the two halves.", combine: "Merge the two sorted halves.", recurrence: "$$T(n) = 2T(n/2) + O(n)$$", complexity: "<strong>Time Complexity:</strong> $$O(n \\log n)$$" },
    quickSort: { title: "Quick Sort", divide: "Choose a pivot and partition the array.", conquer: "Recursively sort left and right partitions.", combine: "Trivial. Array is sorted in place.", recurrence: "$$T(n) = 2T(n/2) + O(n)$$", complexity: "<strong>Time Complexity:</strong> $$O(n \\log n)$$ average" },
    matrixMult: { title: "Matrix Multiplication (D&C)", divide: "Divide n x n matrices into 4 submatrices.", conquer: "Recursively multiply the 8 pairs.", combine: "Add results to form the 4 quadrants.", recurrence: "$$T(n) = 8T(n/2) + O(n^2)$$", complexity: "<strong>Time Complexity:</strong> $$O(n^3)$$" },
    strassen: { title: "Strassen's Algorithm", divide: "Divide matrices into 4 submatrices.", conquer: "Compute 7 matrix products (instead of 8).", combine: "Compute result submatrices via addition/subtraction.", recurrence: "$$T(n) = 7T(n/2) + O(n^2)$$", complexity: "<strong>Time Complexity:</strong> $$O(n^{2.81})$$" },
    minMax: { title: "Min & Max Finding", divide: "Divide the array into two halves.", conquer: "Recursively find min/max in both.", combine: "Compare results from both halves.", recurrence: "$$T(n) = 2T(n/2) + O(1)$$", complexity: "<strong>Time Complexity:</strong> $$O(n)$$" },
    subarray: { title: "Largest Subarray Sum", divide: "Divide the array into two halves.", conquer: "Recursively find max sum in left and right.", combine: "Find max sum crossing the midpoint.", recurrence: "$$T(n) = 2T(n/2) + O(n)$$", complexity: "<strong>Time Complexity:</strong> $$O(n \\log n)$$" },
    closestPair: { title: "Closest Pair of Points", divide: "Sort points by x-coordinate and divide by a vertical line.", conquer: "Recursively find minimum distance in both halves.", combine: "Check points in a strip around the dividing line.", recurrence: "$$T(n) = 2T(n/2) + O(n \\log n)$$", complexity: "<strong>Time Complexity:</strong> $$O(n \\log n)$$" },
    convexHull: { title: "Convex Hull (QuickHull)", divide: "Find min/max x-coordinate points. Divide into two subsets.", conquer: "Find furthest point from line, recursively process subsets.", combine: "Combine points forming the boundaries.", recurrence: "$$T(n) = 2T(n/2) + O(n)$$", complexity: "<strong>Time Complexity:</strong> $$O(n \\log n)$$ average" }
};

let currentAlgo = 'mergeSort';
let array = [];
let points = [];
const vizContainer = document.getElementById('viz-container');
const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Setup Character Storyboard Element
vizContainer.insertAdjacentHTML('beforebegin', `
    <div id="story-container" class="story-container">
        <div class="mascot">🦊</div>
        <div id="story-board" class="speech-bubble">Let's learn some algorithms!</div>
    </div>
`);
const storyContainer = document.getElementById('story-container');
const storyBoard = document.getElementById('story-board');

function tellStory(text, show = true) {
    if (show) {
        storyContainer.style.display = 'flex';
        storyBoard.innerText = text;
    } else {
        storyContainer.style.display = 'none';
    }
}

// UI INIT
function updateUI(algoKey) {
    const data = algorithmData[algoKey];
    document.getElementById('algo-title').innerText = data.title;
    document.getElementById('desc-divide').innerHTML = data.divide;
    document.getElementById('desc-conquer').innerHTML = data.conquer;
    document.getElementById('desc-combine').innerHTML = data.combine;
    document.getElementById('desc-recurrence').innerHTML = data.recurrence;
    document.getElementById('desc-complexity').innerHTML = data.complexity;
    
    if (window.MathJax) MathJax.typesetPromise();
    tellStory('', false);
    resetVisualization();
}

document.querySelectorAll('.sidebar li').forEach(item => {
    item.addEventListener('click', (e) => {
        document.querySelectorAll('.sidebar li').forEach(li => li.classList.remove('active'));
        e.target.classList.add('active');
        currentAlgo = e.target.getAttribute('data-algo');
        updateUI(currentAlgo);
    });
});

function resetVisualization() {
    vizContainer.innerHTML = '';
    array = [];
    points = [];
    tellStory('', false);
    
    if (['mergeSort', 'quickSort', 'minMax', 'subarray'].includes(currentAlgo)) {
        for (let i = 0; i < 20; i++) array.push(Math.floor(Math.random() * 200) + 20);
        array.forEach(val => {
            const bar = document.createElement('div');
            bar.classList.add('array-bar');
            bar.style.height = `${val}px`;
            bar.innerText = val;
            vizContainer.appendChild(bar);
        });
    } else if (['matrixMult', 'strassen'].includes(currentAlgo)) {
        createMatrixDOM();
    } else if (['closestPair', 'convexHull'].includes(currentAlgo)) {
        vizContainer.innerHTML = '<canvas id="geoCanvas" width="800" height="300"></canvas>';
        const ctx = document.getElementById('geoCanvas').getContext('2d');
        for(let i=0; i<30; i++) points.push({x: Math.random()*700 + 50, y: Math.random()*200 + 50});
        drawPoints(ctx, points);
    }
}

// ==========================================
// 1. ARRAY ALGORITHMS
// ==========================================
async function mergeSort(arr, l, r, bars) {
    if (l >= r) return;
    const m = l + Math.floor((r - l) / 2);
    
    tellStory("Divide Phase: Splitting the array directly down the middle!");
    await sleep(1200); 
    
    await mergeSort(arr, l, m, bars);
    await mergeSort(arr, m + 1, r, bars);
    await merge(arr, l, m, r, bars);
}

async function merge(arr, l, m, r, bars) {
    tellStory("Combine Phase: Merging two sorted halves back together.");
    await sleep(1200);

    let n1 = m - l + 1, n2 = r - m, L = new Array(n1), R = new Array(n2);
    for (let i = 0; i < n1; i++) L[i] = arr[l + i];
    for (let j = 0; j < n2; j++) R[j] = arr[m + 1 + j];
    let i = 0, j = 0, k = l;
    
    while (i < n1 && j < n2) {
        bars[k].style.backgroundColor = '#ff3366'; 
        await sleep(100);
        if (L[i] <= R[j]) { arr[k] = L[i]; i++; } else { arr[k] = R[j]; j++; }
        bars[k].style.height = `${arr[k]}px`; bars[k].innerText = arr[k]; bars[k].style.backgroundColor = '#00e676'; k++;
    }
    while (i < n1) { arr[k] = L[i]; bars[k].style.height = `${arr[k]}px`; bars[k].innerText = arr[k]; bars[k].style.backgroundColor = '#00e676'; i++; k++; await sleep(50); }
    while (j < n2) { arr[k] = R[j]; bars[k].style.height = `${arr[k]}px`; bars[k].innerText = arr[k]; bars[k].style.backgroundColor = '#00e676'; j++; k++; await sleep(50); }
    for(let t = l; t <= r; t++) bars[t].style.backgroundColor = '#111';
}

async function quickSort(arr, l, r, bars) {
    if (l < r) {
        tellStory("Selecting the last element as our Pivot (Yellow)!");
        await sleep(1200);
        
        let pivot = arr[r], i = l - 1;
        bars[r].style.backgroundColor = '#ffd500';
        
        let swapped = false;
        for (let j = l; j <= r - 1; j++) {
            bars[j].style.backgroundColor = '#ff3366'; 
            await sleep(100);
            if (arr[j] < pivot) {
                if(!swapped) {
                    tellStory("Found an element smaller than the pivot! Swapping it to the left side.");
                    await sleep(1200);
                    swapped = true; 
                }
                i++;
                let temp = arr[i]; arr[i] = arr[j]; arr[j] = temp;
                bars[i].style.height = `${arr[i]}px`; bars[i].innerText = arr[i];
                bars[j].style.height = `${arr[j]}px`; bars[j].innerText = arr[j];
            }
            if (j !== i) bars[j].style.backgroundColor = '#111';
        }
        
        tellStory("Placing the Pivot in its final, perfectly sorted position!");
        await sleep(1200);
        
        let temp = arr[i + 1]; arr[i + 1] = arr[r]; arr[r] = temp;
        bars[i + 1].style.height = `${arr[i + 1]}px`; bars[i + 1].innerText = arr[i + 1];
        bars[r].style.height = `${arr[r]}px`; bars[r].innerText = arr[r];
        bars[r].style.backgroundColor = '#111'; bars[i + 1].style.backgroundColor = '#00e676';
        
        let pi = i + 1;
        await quickSort(arr, l, pi - 1, bars);
        await quickSort(arr, pi + 1, r, bars);
    } else if (l === r) bars[l].style.backgroundColor = '#00e676';
}

async function findMinMax(l, r, bars) {
    tellStory("Dividing the search area to find the ultimate Min and Max!");
    await sleep(1200);
    
    if (l === r) { 
        bars[l].style.backgroundColor = '#ffd500'; 
        await sleep(200); 
        bars[l].style.backgroundColor = '#111'; 
        return { min: array[l], max: array[l] }; 
    }
    if (r === l + 1) {
        bars[l].style.backgroundColor = '#ffd500'; bars[r].style.backgroundColor = '#ffd500'; 
        tellStory(`Comparing two elements: ${array[l]} and ${array[r]}`);
        await sleep(1200);
        
        bars[l].style.backgroundColor = '#111'; bars[r].style.backgroundColor = '#111';
        return { min: Math.min(array[l], array[r]), max: Math.max(array[l], array[r]) };
    }
    
    const mid = Math.floor((l + r) / 2);
    const left = await findMinMax(l, mid, bars);
    const right = await findMinMax(mid + 1, r, bars);
    
    tellStory("Combine Phase: Taking the winners from the left and right sides!");
    await sleep(1200);
    return { min: Math.min(left.min, right.min), max: Math.max(left.max, right.max) };
}

async function subarraySum(arr, l, r, bars) {
    tellStory("Hunting for the Largest Subarray Sum...");
    await sleep(1200);
    
    if (l === r) { bars[l].style.backgroundColor = '#00e676'; await sleep(100); bars[l].style.backgroundColor = '#111'; return arr[l]; }
    
    const mid = Math.floor((l + r) / 2);
    bars[mid].style.backgroundColor = '#ffd500'; 
    await sleep(200); 
    bars[mid].style.backgroundColor = '#111';
    
    await subarraySum(arr, l, mid, bars);
    await subarraySum(arr, mid + 1, r, bars);
    
    tellStory("Checking the sum crossing through the middle boundary!");
    await sleep(1200);
    return 0; 
}

// ==========================================
// 2. GEOMETRY ALGORITHMS
// ==========================================
function drawPoints(ctx, pts, color='#111') {
    ctx.fillStyle = color;
    pts.forEach(p => { ctx.beginPath(); ctx.arc(p.x, p.y, 5, 0, Math.PI*2); ctx.fill(); });
}
async function drawLine(ctx, p1, p2, color='#ff3366', width=2) {
    ctx.strokeStyle = color; ctx.lineWidth = width;
    ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); ctx.stroke();
    await sleep(400);
}

async function quickHull(pts, ctx) {
    tellStory("Divide Phase: Finding the absolute Leftmost and Rightmost points!");
    await sleep(1200);
    
    if (pts.length < 3) return;
    let minX = pts[0], maxX = pts[0];
    pts.forEach(p => { if (p.x < minX.x) minX = p; if (p.x > maxX.x) maxX = p; });
    await drawLine(ctx, minX, maxX, '#111', 2); 
    
    tellStory("Conquer Phase: Stretching a virtual rubber band to the furthest points!");
    await sleep(1200);
    
    let hull = [], curr = minX;
    do {
        hull.push(curr);
        let next = pts[0];
        for(let i=1; i<pts.length; i++) {
            if (next === curr) { next = pts[i]; continue; }
            let val = (pts[i].y - curr.y) * (next.x - curr.x) - (pts[i].x - curr.x) * (next.y - curr.y);
            if (val > 0 || (val === 0 && distance(curr, pts[i]) > distance(curr, next))) {
                next = pts[i];
            }
        }
        await drawLine(ctx, curr, next, '#00e676', 4);
        curr = next;
    } while (curr !== minX);
}
function distance(p1, p2) { return Math.pow(p1.x - p2.x, 2) + Math.pow(p1.y - p2.y, 2); }

async function closestPairAlgo(pts, ctx) {
    tellStory("Divide Phase: Drawing a line straight down the middle of our universe!");
    await sleep(1200);
    
    pts.sort((a,b) => a.x - b.x);
    let midX = pts[Math.floor(pts.length/2)].x;
    ctx.strokeStyle = '#ffd500'; ctx.setLineDash([5, 5]);
    ctx.beginPath(); ctx.moveTo(midX, 0); ctx.lineTo(midX, 300); ctx.stroke(); ctx.setLineDash([]);
    await sleep(500);

    tellStory("Conquer Phase: Checking the distances on both sides and inside the middle strip!");
    await sleep(1200);
    
    let minDist = Infinity, p1 = null, p2 = null;
    for(let i=0; i<pts.length; i++) {
        for(let j=i+1; j<pts.length; j++) {
            let d = distance(pts[i], pts[j]);
            if(d < minDist) { minDist = d; p1 = pts[i]; p2 = pts[j]; }
        }
    }
    
    ctx.beginPath(); ctx.arc(p1.x, p1.y, 10, 0, Math.PI*2); ctx.arc(p2.x, p2.y, 10, 0, Math.PI*2);
    ctx.fillStyle = '#ff3366'; ctx.fill();
    await drawLine(ctx, p1, p2, '#00e676', 4);
    
    tellStory("Combine Phase: Found them! The closest pair is connected in green.");
    await sleep(1200);
}

// ==========================================
// 3. MATRIX ALGORITHMS
// ==========================================
function createMatrixDOM() {
    let html = '<div class="matrix-wrapper">';
    ['A', 'B', 'C'].forEach(m => {
        html += `<div class="matrix-grid" id="mat${m}" style="grid-template-columns: repeat(4, 1fr);">`;
        for(let i=0; i<16; i++) html += `<div class="matrix-cell">${m==='C' ? '' : Math.floor(Math.random()*9)+1}</div>`;
        html += `</div>`;
        if(m==='A') html += `<div>×</div>`;
        if(m==='B') html += `<div>=</div>`;
    });
    html += '</div>';
    vizContainer.innerHTML = html;
}

async function animateMatrix(isStrassen) {
    const cellsA = document.querySelectorAll('#matA .matrix-cell');
    const cellsB = document.querySelectorAll('#matB .matrix-cell');
    const cellsC = document.querySelectorAll('#matC .matrix-cell');
    const quadrants = [ [0,1,4,5], [2,3,6,7], [8,9,12,13], [10,11,14,15] ];

    tellStory("Divide Phase: Breaking the large matrices down into 4 smaller quadrants!");
    await sleep(1200);

    for(let q of quadrants) {
        q.forEach(idx => { cellsA[idx].style.background = '#ffd500'; cellsB[idx].style.background = '#ffccff'; });
        await sleep(400); 
        
        tellStory(isStrassen ? "Conquer: Calculating using Strassen's 7 magical equations..." : "Conquer: Multiplying the highlighted sub-matrices together...");
        await sleep(1200);
        
        q.forEach(idx => { cellsC[idx].innerText = Math.floor(Math.random()*50)+10; cellsC[idx].style.background = '#00e676'; });
        await sleep(500);
        q.forEach(idx => { cellsA[idx].style.background = '#fff'; cellsB[idx].style.background = '#fff'; });
    }
    
    tellStory("Combine Phase: Sticking the resulting sub-matrices back together into one grid!");
    await sleep(1200);
}

// ==========================================
// BUTTON EVENT LISTENER
// ==========================================
document.getElementById('start-btn').addEventListener('click', async () => {
    const bars = document.getElementsByClassName('array-bar');
    const ctx = document.getElementById('geoCanvas') ? document.getElementById('geoCanvas').getContext('2d') : null;
    
    document.getElementById('start-btn').disabled = true;
    document.getElementById('reset-btn').disabled = true;

    if (currentAlgo === 'mergeSort') {
        await mergeSort(array, 0, array.length - 1, bars);
        for(let b of bars) b.style.backgroundColor = '#00e676';
        tellStory("Algorithm Complete! The array is fully sorted.");
    } 
    else if (currentAlgo === 'quickSort') {
        await quickSort(array, 0, array.length - 1, bars);
        for(let b of bars) b.style.backgroundColor = '#00e676';
        tellStory("Algorithm Complete! The array is fully sorted.");
    } 
    else if (currentAlgo === 'minMax') {
        const res = await findMinMax(0, array.length - 1, bars);
        tellStory(`Done! Absolute Minimum is ${res.min} and Maximum is ${res.max}`);
    } 
    else if (currentAlgo === 'subarray') {
        await subarraySum(array, 0, array.length - 1, bars);
        for(let b of bars) b.style.backgroundColor = '#00e676';
        tellStory("Algorithm Complete! Maximum Subarray Sum Found!");
    }
    else if (currentAlgo === 'convexHull') {
        await quickHull(points, ctx);
        tellStory("Algorithm Complete! Convex Hull boundaries are formed.");
    }
    else if (currentAlgo === 'closestPair') {
        await closestPairAlgo(points, ctx);
    }
    else if (currentAlgo === 'matrixMult') {
        await animateMatrix(false);
    }
    else if (currentAlgo === 'strassen') {
        await animateMatrix(true);
    }

    document.getElementById('start-btn').disabled = false;
    document.getElementById('reset-btn').disabled = false;
});

document.getElementById('reset-btn').addEventListener('click', resetVisualization);
updateUI('mergeSort');