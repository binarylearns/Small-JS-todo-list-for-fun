
var todobtn = document.getElementById("todobtn");
var textarea = document.getElementById("textarea");
const firstlist = document.getElementById("ftodo");

let isEditing = false;
let currentTodo = null;

todobtn.addEventListener("click", function() {

    const value = textarea.value.trim();

    if (value === "") return;

    // Check if we are editing
    if (isEditing) {

        currentTodo.firstChild.textContent = value + " ";

        isEditing = false;
        currentTodo = null;

        todobtn.textContent = "Add Todo";

    } else {

        // Create new paragraph
        const p = document.createElement("p");

        p.textContent = value + " ";

        // Edit button
        var edit = document.createElement("a");
        edit.textContent = "Edit";
        edit.href = "#";

        edit.addEventListener("click", function(e) {

            e.preventDefault();

            textarea.value = p.firstChild.textContent.trim();

            isEditing = true;
            currentTodo = p;

            todobtn.textContent = "Update Todo";

        });

        // Delete button
        var del = document.createElement("a");
        del.textContent = "Delete";
        del.href = "#";

        del.addEventListener("click", function(e) {

            e.preventDefault();

            if (currentTodo === p) {
                isEditing = false;
                currentTodo = null;
                textarea.value = "";
                todobtn.textContent = "Add Todo";
            }

            if (confirm("Do you want to delete?")) {
                p.remove();
            }

        });

        p.appendChild(edit);
        p.appendChild(document.createTextNode(" "));
        p.appendChild(del);

        firstlist.appendChild(p);

    }

    textarea.value = "";

});
