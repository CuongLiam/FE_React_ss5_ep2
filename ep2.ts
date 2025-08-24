class Student{
    id : number;
    name : string;
    email : string;
    constructor(id : number, name : string, email : string){
        this.id = id;
        this.name = name;
        this.email = email;
    }
}

let students : Student[] = [];

let studentA : Student = new Student(1, 'A', 'a@a.com');
let studentB : Student = new Student(2, 'B', 'b@b.com');
let studentC : Student = new Student(3, 'C', 'c@c.com');

students.push(studentA);
students.push(studentB);
students.push(studentC);

console.log(students);
