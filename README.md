# 🚀 Divide & Conquer Algorithm Visualizer

An interactive, storytelling-driven visualizer for classical Divide & Conquer algorithms. Designed with a unique Neo-Brutalist editorial UI, this tool brings complex concepts to life through step-by-step animations, a mascot storyteller, and real-time time complexity analysis.

## ✨ Key Features
* **Interactive Storytelling:** Features a custom fox mascot that explains each phase of the algorithm (Divide, Conquer, Combine) running parallel to the animations.
* **Dynamic Visualizations:** Includes real-time DOM manipulation for array sorting and HTML5 Canvas rendering for geometric algorithms.
* **Mathematical Rigor:** Seamlessly integrates MathJax to display correctly formatted recurrence relations and time complexities.

## 🧠 Algorithms Implemented
1. Merge Sort
2. Quick Sort
3. Matrix Multiplication (Standard)
4. Strassen's Algorithm
5. Min & Max Finding
6. Largest Subarray Sum
7. Closest Pair of Points
8. Convex Hull (QuickHull)

## 🛠️ Tech Stack
* **HTML5**
* **CSS3** (Custom Neo-Brutalist / Scrapbook UI)
* **JavaScript** (Async/Await Animation Logic, DOM Manipulation, Canvas API)

## ⚙️ Implementation Details & Logic

This visualizer was built entirely from scratch using vanilla web technologies to ensure lightweight and fast execution. 

* **Animation Engine (JavaScript):** The core visualization relies on JavaScript `async/await` and `Promises` (custom sleep functions). This allows the recursive algorithms to pause execution momentarily, creating a step-by-step frame animation without freezing the browser.
* **Array Algorithms (DOM Manipulation):** For Merge Sort, Quick Sort, Min/Max, and Subarray Sum, the UI dynamically manipulates the DOM. Array elements are represented as `div` blocks whose CSS `height` and `background-color` properties are updated in real-time during comparisons and swaps.
* **Matrix Algorithms (CSS Grid):** Strassen's and standard Matrix Multiplication use a dynamically injected CSS Grid layout. The logic simulates the block-partitioning of matrices, highlighting the specific quadrants (sub-matrices) being processed during the Divide and Conquer phases.
* **Geometry Algorithms (HTML5 Canvas):** Algorithms like Convex Hull (QuickHull) and Closest Pair of Points require 2D spatial rendering. These are implemented using the HTML5 `<canvas>` API, where `ctx.lineTo()` and `ctx.arc()` are calculated dynamically to draw coordinate points, dividing lines, and bounding boundaries on the fly.
* **Dynamic Storyboard:** A custom text-overlay system tracks the call stack of the algorithms, updating a UI component to narrate whether the algorithm is currently in the *Divide*, *Conquer*, or *Combine* phase.
---

## 👩‍💻 Developed By

**Sanskruti Yevankar** Reg No: RA2411026011026
