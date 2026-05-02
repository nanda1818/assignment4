function generateDashboard() {
  const roll = document.getElementById("rollInput").value;
  if (!roll) return alert("Please enter a roll number");

  document.getElementById("displayRoll").innerText = roll;
  document.getElementById("dashboard").style.display = "block";

  const semesterGrid = document.getElementById("semesterGrid");
  semesterGrid.innerHTML = ""; // Clear previous

  // Mock data for 8 semesters
  const semData = [
    [85, 78, 92, 88, 76, 80], // Sem 1
    [90, 82, 85, 85, 79, 84], // Sem 2
    [75, 68, 72, 78, 66, 70], // Sem 3
    [95, 88, 92, 98, 86, 90], // Sem 4
    [80, 78, 82, 88, 76, 84], // Sem 5
    [85, 82, 88, 95, 79, 90], // Sem 6
    [88, 82, 92, 85, 79, 84], // Sem 7
    [90, 92, 98, 95, 89, 94], // Sem 8
  ];

  semData.forEach((marks, index) => {
    const high = Math.max(...marks);
    const low = Math.min(...marks);
    const avg = (marks.reduce((a, b) => a + b) / marks.length).toFixed(2);

    const semDiv = document.createElement("div");
    semDiv.className = "semester-box";
    semDiv.innerHTML = `
            <h4>Semester ${index + 1}</h4>
            <table>
                <tr>
                <th>
                Subject
                </th>
                <th>
                Marks
                </th>
                </tr>
                ${marks.map((m, i) => `<tr><td>subject${i + 1}</td><td>${m}</td></tr>`).join("")}
            </table>
            <div class="stats">
                Highest Marks: ${high}<br>
                Lowest Marks: ${low}<br>
                Average Marks: ${avg}<br>
                Grade: ${avg > 80 ? "A" : "B+"}
            </div>
        `;
    semesterGrid.appendChild(semDiv);
  });

  calculateTimeElapsed();
}

function calculateTimeElapsed() {
  const completionDate = new Date(2022, 4, 1); // May 2022
  const now = new Date();

  let years = now.getFullYear() - completionDate.getFullYear();
  let months = now.getMonth() - completionDate.getMonth();

  if (months < 0) {
    years--;
    months += 12;
  }

  document.getElementById("timeElapsed").innerText =
    `${years} years and ${months} months`;
}
