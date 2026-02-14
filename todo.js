// PRACTICAL ASSESSMENT: CLASSES, SCOPE & BLOCKS
// 13/01/2026 12h15 -14h15

// ==========================================
// PART B: GLOBAL SCOPE - Enhanced Version
// ==========================================

// Global variable (accessible anywhere in this file)
let todoListName = "My Daily Tasks";

// Another global variable to demonstrate var vs let
var globalVarExample = "I'm declared with var (function-scoped globally)";
const GLOBAL_CONST = "I'm a global constant";

// ==========================================
// PART A: CLASS - Enhanced with More Features
// ==========================================
class Todo {
    constructor() {
        // Instance property
        this.tasks = [];
        
        // Demonstrate accessing multiple global variables
        console.log(`Initializing Todo for list: "${todoListName}"`);
        console.log(`Global constant: ${GLOBAL_CONST}`);
    }

    // Method to add a task
    addTask(task) {
        this.tasks.push(task);
        console.log(`Task "${task}" added to "${todoListName}"`); 
        // Accessing GLOBAL variable inside a class method
    }

    // Method to display all tasks
    showTasks() {
        console.log(`\n=== Tasks in "${todoListName}" ===`);
        if (this.tasks.length === 0) {
            console.log("No tasks yet!");
        } else {
            this.tasks.forEach((task, index) => {
                console.log(`${index + 1}. ${task}`);
            });
        }
    }
    
    // Additional method to demonstrate block scope inside class
    completeTask(taskIndex) {
        if (taskIndex >= 0 && taskIndex < this.tasks.length) {
            // BLOCK SCOPE inside class method
            let completedTask = this.tasks[taskIndex]; // Block-scoped to this method
            console.log(`✅ Completed: "${completedTask}"`);
            this.tasks.splice(taskIndex, 1);
            
            // Can still access global variable
            console.log(`Remaining tasks in "${todoListName}": ${this.tasks.length}`);
        } else {
            console.log("Invalid task index!");
        }
    }
}

// ==========================================
// PART C: FUNCTION SCOPE - Enhanced with Different Types
// ==========================================
function demoFunctionScope() {
    // Function-scoped variables (all 3 types)
    var functionVarVar = "I'm a var (function-scoped)";
    let functionVarLet = "I'm a let (block-scoped, but at function level)";
    const functionVarConst = "I'm a const (function-scoped constant)";
    
    console.log("\n=== Inside demoFunctionScope() ===");
    console.log("1.", functionVarVar);
    console.log("2.", functionVarLet);
    console.log("3.", functionVarConst);
    
    // Nested function demonstrating closure
    function innerFunction() {
        // Can access parent function's variables
        console.log("\n=== Inside innerFunction() ===");
        console.log("Can access parent's let variable:", functionVarLet);
        console.log("Can access global variable:", todoListName);
    }
    
    innerFunction();
}

// Call the function
demoFunctionScope();

// ==========================================
// PART D: BLOCK SCOPE - Enhanced Examples
// ==========================================
console.log("\n" + "=".repeat(50));
console.log("DEMONSTRATING BLOCK SCOPE");
console.log("=".repeat(50));

// Example 1: if block
if (true) {
    let blockVarLet = "I'm let inside if block";
    const blockVarConst = "I'm const inside if block";
    var blockVarVar = "I'm var inside if block (escapes!)";
    
    console.log("\n=== Inside if block ===");
    console.log("blockVarLet:", blockVarLet);
    console.log("blockVarConst:", blockVarConst);
    console.log("blockVarVar:", blockVarVar);
}

// After the if block
console.log("\n=== Outside if block ===");
// console.log(blockVarLet); // ❌ ReferenceError
// console.log(blockVarConst); // ❌ ReferenceError
console.log("blockVarVar (escaped):", blockVarVar); // ✅ var escapes the block!

// Example 2: for loop block scope
console.log("\n=== For Loop Block Scope ===");
for (let i = 0; i < 3; i++) {
    let loopVar = `Iteration ${i}`;
    console.log(`Inside loop ${i}:`, loopVar);
}
// console.log(i); // ❌ ReferenceError
// console.log(loopVar); // ❌ ReferenceError

// Example 3: switch block
console.log("\n=== Switch Statement Block Scope ===");
let day = "Monday";
switch(day) {
    case "Monday": {
        // Using {} in case creates a block
        let caseVar = "Monday case block";
        console.log("Inside Monday case:", caseVar);
        break;
    }
    case "Tuesday": {
        let caseVar = "Tuesday case block"; // Different scope!
        console.log("Inside Tuesday case:", caseVar);
        break;
    }
}
// console.log(caseVar); // ❌ ReferenceError

// ==========================================
// PART E: COMBINED TASK - Complete Application
// ==========================================
console.log("\n" + "=".repeat(50));
console.log("COMBINED TO-DO APPLICATION");
console.log("=".repeat(50));

// Create instance of Todo class
let myTodo = new Todo();

// Function with parameters (local scope)
function addTaskWithPriority(task, priority = "normal") {
    // Parameters are function-scoped
    let formattedTask = `[${priority.toUpperCase()}] ${task}`;
    myTodo.addTask(formattedTask);
    
    // Block inside function
    if (priority === "high") {
        let urgentNote = " ⚠️ URGENT!"; // Block-scoped
        console.log(`High priority task added${urgentNote}`);
    }
}

// Add tasks with different priorities
addTaskWithPriority("Finish JavaScript assignment", "high");
addTaskWithPriority("Review MySQL notes");
addTaskWithPriority("Prepare presentation", "medium");

// Show all tasks
myTodo.showTasks();

// Complete a task (demonstrates block scope in class method)
console.log("\n=== Completing a task ===");
myTodo.completeTask(0); // Complete first task

// Show updated tasks
myTodo.showTasks();

// Demonstrate closure with global variable
function createCounter() {
    let count = 0; // Function-scoped but preserved via closure
    
    return {
        increment: function() {
            count++;
            console.log(`Counter: ${count} (List: "${todoListName}")`);
            return count;
        },
        getCount: function() {
            return count;
        }
    };
}

console.log("\n=== Counter with Closure ===");
const counter = createCounter();
counter.increment();
counter.increment();

// Final demonstration of all scopes
console.log("\n" + "=".repeat(50));
console.log("SCOPE ACCESS DEMONSTRATION");
console.log("=".repeat(50));

console.log("Can access from top level:");
console.log("- Global let:", todoListName); // ✅
console.log("- Global var:", globalVarExample); // ✅
console.log("- Global const:", GLOBAL_CONST); // ✅

// This would fail (commented out):
// console.log("- Function var from demoFunctionScope:", functionVarVar); // ❌
// console.log("- Block let from if statement:", blockVarLet); // ❌
// console.log("- Block const from if statement:", blockVarConst); // ❌