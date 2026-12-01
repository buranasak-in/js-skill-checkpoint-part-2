const students = [
  { name: "Alice", score: 42 },
  { name: "Bob", score: 55 },
  { name: "Charlie", score: 68 },
  { name: "David", score: 48 },
  { name: "Eve", score: 91 },
];

// เริ่มเขียนโค้ดตรงนี้
const totalStudentScore = (students) => 
  students.filter((student) => student.score > 50)
    .map((student) => student.score + (student.score * 0.10))
    .reduce((acc, studentScore) => acc + studentScore, 0);

let result = totalStudentScore(students);
console.log(`Total score is ${result}`);