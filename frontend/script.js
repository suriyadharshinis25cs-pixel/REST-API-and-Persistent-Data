
const API_URL = "http://localhost:3000";

async function loadInternships() {
    const status = document.getElementById("status");
    const list = document.getElementById("internshipList");
    const select = document.getElementById("internship_id");

    status.textContent = "Loading internships...";

    try {
        const response = await fetch(`${API_URL}/internships`);

        if (!response.ok) throw new Error("API error");

        const result = await response.json();

        list.innerHTML = "";
        select.innerHTML = '<option value="">Select Internship</option>';

        result.data.forEach(item => {
            const card = document.createElement("div");
            card.className = "internship-card";
            card.textContent =
                `${item.role} - ${item.company} - ${item.location}`;

            list.appendChild(card);

            const option = document.createElement("option");
            option.value = item.id;
            option.textContent = item.role + " - " + item.company;

            select.appendChild(option);
        });

        status.textContent = result.data.length
            ? "Internships loaded successfully!"
            : "No internships available.";

    } catch (error) {
        status.textContent = "Unable to load internships. Try again.";
    }
}

// Submit application
document.getElementById("applicationForm")
.addEventListener("submit", async function(event) {

    event.preventDefault();

    const message = document.getElementById("message");

    const application = {
        student_name: document.getElementById("student_name").value.trim(),
        email: document.getElementById("email").value.trim(),
        phone: document.getElementById("phone").value.trim(),
        internship_id: Number(document.getElementById("internship_id").value)
    };

    message.textContent = "Submitting...";

    try {
        const response = await fetch(`${API_URL}/applications`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(application)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || "Submission failed");
        }

        message.textContent = result.message;
        this.reset();

    } catch (error) {
        message.textContent = error.message;
    }
});

loadInternships();
