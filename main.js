 function collectStudentDetails()
 {

            // Collect inputs
            var name = prompt("Enter your Name:");
            var rollNo = prompt("Enter your Roll Number:");
            const course = prompt("Enter your Department:");
            const semester = prompt("Enter your Semester:");
            var cgpa = prompt("Enter your CGPA:");

            // Convert CGPA to number
            cgpa = parseFloat(cgpa);

            // Check eligibility
            var eligibility;
            if (cgpa > 8.0) 
			{
                eligibility = "Eligible for Honors Course";
            } 
			else 
			{
                eligibility = "Not Eligible for Honors Course";
            }

            // Display details in table
            document.getElementById("details").innerHTML =
                "<h3>Student Details</h3>" +
                "<table>" +
                "<tr><th>Particulars</th><th>Details</th></tr>" +
                "<tr><td>Name</td><td>" + name + "</td></tr>" +
                "<tr><td>Roll Number</td><td>" + rollNo + "</td></tr>" +
                "<tr><td>Course</td><td>" + course + "</td></tr>" +
                "<tr><td>Semester</td><td>" + semester + "</td></tr>" +
                "<tr><td>CGPA</td><td>" + cgpa + "</td></tr>" +
                "<tr><td>Honors Eligibility</td><td><b>" + eligibility + "</b></td></tr>" +
                "</table>";
}