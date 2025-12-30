const BASE_URL = "http://localhost:8081/departments";

// GET all departments
function loadDepartments() {
    fetch(BASE_URL)
        .then(res => res.json())
        .then(data => {
            const table = document.getElementById("tableBody");
            table.innerHTML = "";

            data.forEach(dept => {
                table.innerHTML += `
                    <tr>
                        <td>${dept.id}</td>
                        <td>${dept.departmentName}</td>
                        <td>${dept.location}</td>
                        <td>
                            <button class="delete" onclick="deleteDepartment(${dept.id})">
                                Delete
                            </button>
                        </td>
                    </tr>
                `;
            });
        });
}

// POST new department
function addDepartment() {
    const id = document.getElementById("id").value;
    const departmentName = document.getElementById("departmentName").value;
    const location = document.getElementById("location").value;

    fetch(BASE_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            id: id,
            departmentName: departmentName,
            location: location
        })
    }).then(() => loadDepartments());
}

// DELETE department by id
function deleteDepartment(id) {
    fetch(`${BASE_URL}/${id}`, {
        method: "DELETE"
    }).then(() => loadDepartments());
}

// Load data on page load
loadDepartments();
