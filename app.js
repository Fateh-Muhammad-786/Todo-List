
// const inputBox = document.getElementById("inputBox");
// const addBtn = document.getElementById("addBtn");
// const todoList = document.getElementById("todoList");

// // Local Storage se data lena

// let todos = JSON.parse(localStorage.getItem("todos")) || [];

// let editIndex = null;


// // Save Todos in Local Storage

// function saveTodos() {
//     localStorage.setItem("todos", JSON.stringify(todos));
// }


// // Show Todos on Screen

// function showTodos() {

//     todoList.innerHTML = "";

//     todos.forEach((todo, index) => {

//         // Creating li
//         const li = document.createElement("li");

//         // Creating p
//         const p = document.createElement("p");
//         p.textContent = todo;

//         li.appendChild(p);


//         // Creating Edit Button
//         const editBtn = document.createElement("button");

//         editBtn.innerHTML = "Edit";

//         editBtn.classList.add("btn", "editBtn");

//         li.appendChild(editBtn);


//         // Creating Delete Button
//         const deleteBtn = document.createElement("button");

//         deleteBtn.innerHTML = "Remove";

//         deleteBtn.classList.add("btn", "deleteBtn");

//         li.appendChild(deleteBtn);


//         // Saving index in li
//         li.dataset.index = index;

//         todoList.appendChild(li);

//     });

// }


// // Add and Update To Do

// addBtn.addEventListener("click", () => {

//     const inputText = inputBox.value.trim();

//     if (inputText === "") {

//         alert("You must write something in to do list...");

//     }

//     else {

//         // Update To Do
//         if (editIndex !== null) {

//             todos[editIndex] = inputText;

//             editIndex = null;

//             addBtn.innerHTML = "Add";

//         }

//         // Add New To Do
//         else {

//             todos.push(inputText);

//         }

//         saveTodos();

//         showTodos();

//         inputBox.value = "";

//     }

// });


// // Edit and Remove To Do

// todoList.addEventListener("click", (e) => {

//     const li = e.target.closest("li");

//     if (!li) return;

//     const index = Number(li.dataset.index);


//     // Remove To Do
//     if (e.target.innerHTML === "Remove") {

//         todos.splice(index, 1);

//         saveTodos();

//         showTodos();

//     }


//     // Edit To Do
//     if (e.target.innerHTML === "Edit") {

//         inputBox.value = todos[index];

//         editIndex = index;

//         addBtn.innerHTML = "Update";

//         inputBox.focus();

//     }

// });


// // Show Saved Todos When Page Loads

// showTodos();



import { auth,doc,deleteDoc,updateDoc, addDoc,collection,db,signInAnonymously, onAuthStateChanged, query, where, onSnapshot } from "./firebase.js";


// HTML Elements

const inputBox = document.getElementById("inputBox");

const addBtn = document.getElementById("addBtn");

const todoList = document.getElementById("todoList");


// Variables

let editId = null;

let currentUser = null;


// Firebase Collection

const todosCollection = collection(db, "todos");


// Anonymous Login

signInAnonymously(auth)
    .catch((error) => {
        console.error("Login Error:", error);
        alert("Firebase Login Error: " + error.message);
    });


// Check User Login

onAuthStateChanged(auth, (user) => {

    if (user) {

        currentUser = user;

        showTodos();

    }

});


// Show Todos From Firebase

function showTodos() {

    const q = query(
        todosCollection,
        where("userId", "==", currentUser.uid)
    );

    onSnapshot(q, (snapshot) => {

        todoList.innerHTML = "";

        snapshot.forEach((doc) => {

            const todo = doc.data();

            const li = document.createElement("li");

            li.dataset.id = doc.id;


            // Create Paragraph

            const p = document.createElement("p");

            p.textContent = todo.text;

            li.appendChild(p);


            // Create Edit Button

            const editBtn = document.createElement("button");

            editBtn.textContent = "Edit";

            editBtn.classList.add("editBtn");

            editBtn.dataset.action = "edit";

            li.appendChild(editBtn);


            // Create Delete Button

            const deleteBtn = document.createElement("button");

            deleteBtn.textContent = "Remove";

            deleteBtn.classList.add("deleteBtn");

            deleteBtn.dataset.action = "delete";

            li.appendChild(deleteBtn);


            // Add List To Screen

            todoList.appendChild(li);

        });

    }, (error) => {

        console.error("Fetch Error:", error);

        alert("Error loading tasks: " + error.message);

    });

}


// Add And Update Todo

addBtn.addEventListener("click", async () => {

    const inputText = inputBox.value.trim();

    if (inputText === "") {

        alert("You must write something in to do list...");

        return;

    }

    try {

        // Update Todo

        if (editId !== null) {

            const todoRef = doc(db, "todos", editId);

            await updateDoc(todoRef, {
                text: inputText
            });

            editId = null;

            addBtn.textContent = "Add Task";

        }

        // Add New Todo

        else {

            await addDoc(todosCollection, {

                text: inputText,

                userId: currentUser.uid,

                createdAt: new Date()

            });

        }

        inputBox.value = "";

    }

    catch (error) {

        console.error("Save Error:", error);

        alert("Error saving task: " + error.message);

    }

});


// Edit And Delete Todo

todoList.addEventListener("click", async (e) => {

    const li = e.target.closest("li");

    if (!li) return;

    const id = li.dataset.id;


    // Edit Todo

    if (e.target.dataset.action === "edit") {

        const p = li.querySelector("p");

        inputBox.value = p.textContent;

        editId = id;

        addBtn.textContent = "Update";

        inputBox.focus();

    }


    // Delete Todo

    if (e.target.dataset.action === "delete") {

        const confirmDelete = confirm(
            "Are you sure you want to delete this task?"
        );

        if (confirmDelete) {

            try {

                const todoRef = doc(db, "todos", id);

                await deleteDoc(todoRef);

                if (editId === id) {

                    editId = null;

                    inputBox.value = "";

                    addBtn.textContent = "Add Task";

                }

            }

            catch (error) {

                console.error("Delete Error:", error);

                alert("Error deleting task: " + error.message);

            }

        }

    }

});

