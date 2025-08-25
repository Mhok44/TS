// Course มีข้อมูล(property): studentID, name, Course[ ]   (1 คนมีหลายรายวิชา)
class Course {
    name: string;
    grade: number;

    constructor(name: string, grade: number) {
        this.name = name;
        this.grade = grade;
    }
}

// Student มีข้อมูล: studentID, name, courses[]
class Student {
    studentID: string;
    name: string;
    courses: Course[];

    constructor(studentID: string, name: string) {
        this.studentID = studentID;
        this.name = name;
        this.courses = [];
    }

    // เพิ่มรายวิชา
    addCourse(course: Course): void {
        this.courses.push(course);
    }
    // คำนวณเกรดเฉลี่ยรวม
    getAverage(): number {
        if (this.courses.length === 0) return 0;
        const total = this.courses.reduce((sum, course) => sum + course.grade, 0);
        return total / this.courses.length;
    }
// แสดงข้อมูลนักศึกษา
    showInfo(): void {
        console.log(`รหัส: ${this.studentID}, ชื่อ: ${this.name}`);
        console.log("รายวิชา:");
        this.courses.forEach(c => {
            console.log(`- ${c.name}: ${c.grade}`);
        });
        console.log(`เกรดเฉลี่ย: ${this.getAverage().toFixed(2)}`);
        console.log("------------------------------------------------");
    }
}

// การทำงานหลัก

// สร้างนักศึกษา 3 คน
const s1 = new Student("1001", "Mok");
const s2 = new Student("1002", "Bee");
const s3 = new Student("1003", "Ann");

// กำหนดวิชาเรียนคนละ 4 วิชา
s1.addCourse(new Course("Math", 3.5));
s1.addCourse(new Course("Physics", 2.7));
s1.addCourse(new Course("Chemistry", 3.2));
s1.addCourse(new Course("English", 3.8));

s2.addCourse(new Course("Math", 2.5));
s2.addCourse(new Course("Physics", 3.0));
s2.addCourse(new Course("Chemistry", 2.8));
s2.addCourse(new Course("English", 3.2));

s3.addCourse(new Course("Math", 3.9));
s3.addCourse(new Course("Physics", 3.5));
s3.addCourse(new Course("Chemistry", 3.7));
s3.addCourse(new Course("English", 4.0));

// แสดงผลข้อมูลนักศึกษาทุกคน
const students = [s1, s2, s3];

console.log("=== ข้อมูลนักศึกษา ===");
students.forEach(s => {
    console.log(`รหัส: ${s.studentID}, ชื่อ: ${s.name}`);
    s.courses.forEach(c => {
        console.log(`- ${c.name}: ${c.grade}`);
    });
    console.log(`เกรดเฉลี่ย: ${s.getAverage().toFixed(2)}`);
    console.log("--------------------------------");
});

// เพิ่มรายวิชาใหม่ คนละ 1 วิชา
s1.addCourse(new Course("Programming", 4.0));
s2.addCourse(new Course("Programming", 3.5));
s3.addCourse(new Course("Programming", 3.8));

// แสดงผลข้อมูลนักศึกษาทุกคน (หลังเพิ่มวิชา)
console.log("=== ข้อมูลนักศึกษาหลังเพิ่มรายวิชา ===");
students.forEach(s => {
    console.log(`รหัส: ${s.studentID}, ชื่อ: ${s.name}`);
    s.courses.forEach(c => {
        console.log(`- ${c.name}: ${c.grade}`);
    });
    console.log(`เกรดเฉลี่ย: ${s.getAverage().toFixed(2)}`);
    console.log("--------------------------------");
});