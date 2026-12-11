const path = require("path");
const express = require("express");
const students = require("./data/students");
const app = express();
const PORT = 3000;

let request_count = 0; 

app.use((req, res, next) => {
 const start = Date.now();
 res.on("finish", () => {
  console.log(`${req.method} ${req.originalUrl} ${res.statusCode} ${Date.now() - 
  start}ms`);
 });
 next();
});

app.use((req, res, next) => {
  res.setHeader("X-Request-Count", ++request_count);
  next();
});

app.use(express.json());
app.disable("x-powered-by");
app.use("/static", express.static(path.join(__dirname, "public")));


app.get("/", (req, res) => {
  res.send("Student Hub API is running");
});

app.get("/health", (req, res) => {
  res.json({status: "ok", time: new Date().toISOString() });
});

app.get("/students", (req, res) => {
  res.json(students);
});

app.get("/students/top", (req, res) => {
  const n = Number(req.query.n) || 3;
  const ranked = [...students].sort((a, b) => b.grade - a.grade);

  res.json(ranked.slice(0, n));
});

app.get("/students/average", (req, res) => {
  const sum = students.reduce((total, s) => total + s.grade, 0);

  return res.status(200).json({ average: sum / students.length });
});

app.get("/students/name/:name", (req, res) =>{
  const student = students.find((s) => s.name.toLowerCase() === req.params.name.toLocaleLowerCase());

  if(!student){
    return res.status(404).json({error: "Student not found"});
  }

  res.json(student);
});

app.get("/students/:id", (req, res) => {
  const id = Number(req.params.id);
  const student = students.find((s) => s.id === id);

  if(!student){
    return res.status(404).json({error: "Student not found"});
  }

  res.json(student);
});

app.get("/slow", (req, res) => {
 setTimeout(() => res.json({ done: true }), 3000);
});

app.get("/busy", (req, res) => {
 const end = Date.now() + 3000;
 while (Date.now() < end) {} // keeps Node busy for 3 seconds
 res.json({ done: true });
});

app.use((req, res) =>{
  res.status(404).json({error: "Route not found"});
});
 
app.listen(PORT, () => {
  console.log(`API running on http://localhost:${PORT}`);
});