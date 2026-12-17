export function calculateClassAverage(students, courseId) {
  const gradesForCourse = students.flatMap((student) =>
    student.courses
      .filter((course) => course.courseId === courseId)
      .map((course) => course.grade)
  );

  if (gradesForCourse.length === 0) {
    return 0;
  }

  const sum = gradesForCourse.reduce((acc, grade) => acc + grade, 0);
  return sum / gradesForCourse.length;
}

export function findTopStudent(students) {
  if (!Array.isArray(students) || students.length === 0) {
    return null;
  }

  return students.reduce((bestStudent, currentStudent) => {
    return currentStudent.getAverage() > bestStudent.getAverage()
      ? currentStudent
      : bestStudent;
  }, students[0]);
}

export function filterStudents(students, criteriaFn) {
  const result = [];
  for (const student of students) {
    if (criteriaFn(student)) {
      result.push(student);
    }
  }
  return result;
}