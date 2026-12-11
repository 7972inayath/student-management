
const API = "/api/students";

const form = document.getElementById("studentForm");
const table = document.getElementById("studentTable");
const message = document.getElementById("message");

const idInput = document.getElementById("studentId");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const courseInput = document.getElementById("course");

const submitBtn = document.getElementById("submitBtn");
const cancelBtn = document.getElementById("cancelBtn");
const formTitle = document.getElementById("formTitle");

// READ
async function loadStudents() {
    try {
        const response = await fetch(API);

        if (!response.ok) throw new Error("Unable to load students");

        const students = await response.json();

        table.replaceChildren();

        if (students.length === 0) {
            const row = document.createElement("tr");
            const cell = document.createElement("td");

            cell.colSpan = 5;
            cell.textContent = "No student records found.";

            row.appendChild(cell);
            table.appendChild(row);
            return;
        }

        students.forEach(student => {
            const row = document.createElement("tr");

            [student.id, student.name, student.email, student.course]
                .forEach(value => {
                    const cell = document.createElement("td");
                    cell.textContent = value;
                    row.appendChild(cell);
                });

            const actions = document.createElement("td");

            const editBtn = document.createElement("button");
            editBtn.textContent = "Edit";
            editBtn.className = "edit-btn";
            editBtn.onclick = () => editStudent(student);

            const deleteBtn = document.createElement("button");
            deleteBtn.textContent = "Delete";
            deleteBtn.className = "delete-btn";
            deleteBtn.onclick = () => deleteStudent(student.id);

            actions.append(editBtn, deleteBtn);
            row.appendChild(actions);

            table.appendChild(row);
        });
    } catch (error) {
        showMessage(error.message, true);
    }
}

// CREATE / UPDATE
form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const student = {
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        course: courseInput.value.trim()
    };

    const id = idInput.value;

    try {
        const response = await fetch(
            id ? `${API}/${id}` : API,
            {
                method: id ? "PUT" : "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(student)
            }
        );

        const result = await response.json();

        if (!response.ok) throw new Error(result.error);

        showMessage(result.message);
        resetForm();
        loadStudents();

    } catch (error) {
        showMessage(error.message, true);
    }
});

// EDIT
function editStudent(student) {
    idInput.value = student.id;
    nameInput.value = student.name;
    emailInput.value = student.email;
    courseInput.value = student.course;

    formTitle.textContent = "Update Student";
    submitBtn.textContent = "Update Student";
    cancelBtn.hidden = false;

    window.scrollTo({ top: 0, behavior: "smooth" });
}

// DELETE
async function deleteStudent(id) {
    if (!confirm("Are you sure you want to delete this student?")) {
        return;
    }

    try {
        const response = await fetch(`${API}/${id}`, {
            method: "DELETE"
        });

        const result = await response.json();

        if (!response.ok) throw new Error(result.error);

        showMessage(result.message);
        loadStudents();

    } catch (error) {
        showMessage(error.message, true);
    }
}

// RESET FORM
function resetForm() {
    form.reset();
    idInput.value = "";

    formTitle.textContent = "Add New Student";
    submitBtn.textContent = "Add Student";
    cancelBtn.hidden = true;
}

// MESSAGE
function showMessage(text, isError = false) {
    message.textContent = text;
    message.style.color = isError ? "#dc2626" : "#15803d";
}

// Initial load
loadStudents();
