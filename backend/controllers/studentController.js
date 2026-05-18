const Student = require("../models/studentModel");

const getStudents = async (req, res) => {
  const students = await Student.find();
  res.json(students);
};

const addStudent = async (req, res) => {
  const student = await Student.create(req.body);
  res.json(student);
};

module.exports = {
  getStudents,
  addStudent
};