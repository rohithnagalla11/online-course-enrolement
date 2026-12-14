// Array of Student Objects
const enrollments = [
    {
        studentName: "Arun",
        rollNumber: "101",
        courseName: "JavaScript",
        department: "CSE",
        status: "Enrolled"
    },
    {
        studentName: "Priya",
        rollNumber: "102",
        courseName: "React JS",
        department: "CSE",
        status: "Enrolled"
    },
    {
        studentName: "Kumar",
        rollNumber: "103",
        courseName: "JavaScript",
        department: "CSE",
        status: "Pending"
    },
    {
        studentName: "Divya",
        rollNumber: "104",
        courseName: "Python",
        department: "IT",
        status: "Enrolled"
    },
    {
        studentName: "Ravi",
        rollNumber: "105",
        courseName: "Python",
        department: "IT",
        status: "Enrolled"
    }
];

// Display Dynamic Data
function displayData() {

    const department = document.getElementById("department").value;
    const course = document.getElementById("course").value;

    // Using filter()
    const filteredStudents = enrollments.filter(student =>
        department === "All" ||
        student.department === department
    );

    // Display Student Records
    let table = `
        <table>
            <tr>
                <th>Name</th>
                <th>Roll Number</th>
                <th>Course</th>
                <th>Department</th>
                <th>Status</th>
            </tr>
    `;

    filteredStudents.forEach(student => {
        table += `
            <tr>
                <td>${student.studentName}</td>
                <td>${student.rollNumber}</td>
                <td>${student.courseName}</td>
                <td>${student.department}</td>
                <td>${student.status}</td>
            </tr>
        `;
    });

    table += `</table>`;

    document.getElementById("records").innerHTML = table;

    // Using map()
    const studentNames = filteredStudents
        .filter(student =>
            student.courseName === course &&
            student.status === "Enrolled"
        )
        .map(student => student.studentName);

    document.getElementById("names").innerHTML =
        `<div class="result-box">
            ${studentNames.join(", ") || "No enrolled students"}
        </div>`;

    // Using reduce()
    const totalEnrolled = filteredStudents.reduce((count, student) => {
        if (
            student.courseName === course &&
            student.status === "Enrolled"
        ) {
            return count + 1;
        }
        return count;
    }, 0);

    const departmentEnrolled = filteredStudents.reduce(
        (count, student) =>
            count + (student.status === "Enrolled" ? 1 : 0),
        0
    );

    // Display Statistics
    document.getElementById("statistics").innerHTML = `
        <div class="result-box">
            <p>Selected Department: ${department}</p>
            <p>Selected Course: ${course}</p>
            <p>Total Enrolled Students in Department: ${departmentEnrolled}</p>
            <p>Total Enrolled in ${course}: ${totalEnrolled}</p>
        </div>
    `;
}

// Initial Results
displayData();