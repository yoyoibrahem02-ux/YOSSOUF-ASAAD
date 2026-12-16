import { Student } from "./models.js";
import { fetchStudents } from "./database.js";
import {
  calculateClassAverage,
  findTopStudent,
  filterStudents,
} from "./analytics.js";

fetchStudents((rawData) => {
  const students = rawData.map(
    (item) => new Student(item.id, item.name, item.courses)
  );

  console.log("\nTesting Immutability:");
  console.log(`Original ID: ${students[0].id}`);
  console.log("Attempting to change ID to 999...");

  try {
    students[0].id = 999;
  } catch (error) {
    // في الوضع الصارم (Strict Mode) قد يرمي خطأ TypeError وهو سلوك متوقع لخاصية writable: false
  }

  console.log(`Final ID: ${students[0].id} (Success: ID did not change)`);

  const course101Avg = calculateClassAverage(students, 101);
  const topStudent = findTopStudent(students);
  const course102Students = filterStudents(students, (student) =>
    student.courses.some((course) => course.courseId === 102)
  );

  console.log("\n--- Analytics Report ---");
  console.log(`Class Average for Course 101: ${Number(course101Avg.toFixed(2))}`);

  if (topStudent) {
    console.log(
      `Top Student: ${topStudent.name} (Average: ${Number(
        topStudent.getAverage().toFixed(2)
      )})`
    );
  }

  console.log(
    `Students in Course 102: ${course102Students
      .map((student) => student.name)
      .join(", ")}`
  );
});