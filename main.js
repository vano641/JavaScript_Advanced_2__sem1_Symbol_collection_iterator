const lessons = new Map(); // уроки и преподаватель
lessons.set("Математика", "Смирнов");
lessons.set("История", "Иванов");

const ivanLessons = new Set();
ivanLessons.add('Математика').add('История'); // уроки Ивана

const students = new Map(); // уроки студентов
students.set("Иван", ivanLessons); // у Ивана такие уроки

console.log(`Преподаватель по Математике: ${lessons.get("Математика")}`); // Преподаватель по Математике: Смирнов
console.log(`Уроки Ивана: ${[...students.get("Иван")]}`); // Уроки Ивана: Математика,История

