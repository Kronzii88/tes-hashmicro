const studentModel = require("../models/StudentModel");

exports.index = (req, res) => {
  const students = studentModel.all();

  const stats = calculateStats(students);
  // recent students: last 3
  const recentStudents = students.slice(-3).reverse();
  res.render("index", {
    title: "Dashboard",
    students,
    recentStudents,
    stats,
    currentPage: "home",
  });
};

function calculateStats(students) {
  const stats = {
    totalStudents: 0,
    averageGrade: 0,
    averageAge: 0,
    topPerformer: null,
    gradeDistribution: {},
    subjectStats: {},
  };
  if (!students || students.length === 0) return stats;

  stats.totalStudents = students.length;

  let gradeSum = 0,
    ageSum = 0;
  // definitions for buckets (math)
  const buckets = [
    { name: "90-100", min: 90, max: 100 },
    { name: "80-89", min: 80, max: 89.999 },
    { name: "70-79", min: 70, max: 79.999 },
    { name: "0-69", min: 0, max: 69.999 },
  ];
  for (const b of buckets) stats.gradeDistribution[b.name] = 0;

  for (let i = 0; i < students.length; i++) {
    const s = students[i];
    gradeSum += s.grade;
    ageSum += s.age;

    for (let j = 0; j < buckets.length; j++) {
      const bk = buckets[j];
      if (s.grade >= bk.min) {
        if (s.grade <= bk.max) {
          stats.gradeDistribution[bk.name] += 1;
          break;
        }
      }
    }

    if (!stats.subjectStats[s.subject]) {
      stats.subjectStats[s.subject] = { count: 0, grades: [] };
    }
    stats.subjectStats[s.subject].count += 1;
    stats.subjectStats[s.subject].grades.push(s.grade);

    if (!stats.topPerformer) {
      stats.topPerformer = s;
    } else {
      if (s.grade > stats.topPerformer.grade) {
        stats.topPerformer = s;
      } else {
        if (s.grade === stats.topPerformer.grade) {
          if (s.age < stats.topPerformer.age) stats.topPerformer = s;
        }
      }
    }
  }

  stats.averageGrade = Math.round((gradeSum / students.length) * 100) / 100;
  stats.averageAge = Math.round((ageSum / students.length) * 100) / 100;

  // compute average for each subject
  for (const subject in stats.subjectStats) {
    const arr = stats.subjectStats[subject].grades;
    const sum = arr.reduce((a, b) => a + b, 0);
    stats.subjectStats[subject].averageGrade =
      Math.round((sum / arr.length) * 100) / 100;
    delete stats.subjectStats[subject].grades;
  }

  return stats;
}

exports.statistics = (req, res) => {
  const students = studentModel.all();
  const stats = calculateStats(students);

  res.render("statistics", {
    title: "Statistics",
    currentPage: "statistics",
    stats: stats || {},
  });
};
