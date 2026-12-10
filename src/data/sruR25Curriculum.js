export const GRADE_POINTS = Object.freeze({
  O: 10,
  A: 10,
  B: 8,
  C: 6,
  D: 4,
  F: 0,
  I: 0,
  R: 0,
});

export const GRADE_OPTIONS = Object.freeze(['O', 'A', 'B', 'C', 'D', 'F']);

export const CURRICULUM = Object.freeze([
  {
    semester: 1,
    label: 'Semester I',
    courses: [
      { code: '25HUM204HS101', name: 'Life Skills: Entrepreneurship, Language, Communication and Personality', credits: 4 },
      { code: '25EEE312ES103', name: 'Electrical and Electronics Engineering', credits: 4.5 },
      { code: '25SCI202BS106', name: 'Computational Chemistry and Biology', credits: 3 },
      { code: '25MAT310BS107', name: 'Calculus and Differential Equations', credits: 3.5 },
      { code: '25CAI310PC101', name: 'Discrete Mathematics', credits: 3.5 },
      { code: '25CAI002ES105', name: 'Design Thinking', credits: 1 },
    ],
  },
  {
    semester: 2,
    label: 'Semester II',
    courses: [
      { code: '25CAI314PC102', name: 'Problem Solving using Python Programming', credits: 5.5 },
      { code: '25MAT310BS108', name: 'Linear Algebra and Numerical Methods', credits: 3.5 },
      { code: '25MAT310BS109', name: 'Probability and Statistics', credits: 3.5 },
      { code: '25CAI312ES101', name: 'Computer Organization and Architecture', credits: 4.5 },
      { code: '25SCI312BS101', name: 'Applied Physics for Computer Science and Engineering', credits: 4.5 },
      { code: '25HUM102HS103', name: 'Indian Constitution and Ancient Knowledge', credits: 2 },
      { code: '25HUM002AU401', name: 'Hobbies, Co-Curricular and Extra-Curricular Elective', credits: 1 },
    ],
  },
  {
    semester: 3,
    label: 'Semester III',
    courses: [
      { code: '25CAI202PC201', name: 'Data Analytics and Visualization', credits: 3 },
      { code: '25CAI302PC202', name: 'Information Management System', credits: 4 },
      { code: '25CAI402PC203', name: 'Operating Systems and Computer Networks', credits: 5 },
      { code: '25CAI204PC204', name: 'Web Technologies and Mobile Programming', credits: 4 },
      { code: '25CAI102PC205', name: 'Cloud Computing', credits: 2 },
      { code: '25CAI004PC206', name: 'AI Assisted Coding', credits: 2 },
    ],
  },
  {
    semester: 4,
    label: 'Semester IV',
    courses: [
      { code: '25CAI314PC207', name: 'Data Structures', credits: 5.5 },
      { code: 'OE-1', name: 'Open Elective - I', credits: 3 },
      { code: '25CAI302ES201', name: 'Cyber Security', credits: 4 },
      { code: '25CAI314ES202', name: 'Machine Learning', credits: 5.5 },
      { code: 'SC-1', name: 'Specialization Core - I', credits: 5 },
    ],
  },
  {
    semester: 5,
    label: 'Semester V',
    courses: [
      { code: '25CAI314ES301', name: 'Algorithms', credits: 5.5 },
      { code: '25CAI314PC301', name: 'Artificial Intelligence and Deep Learning', credits: 5.5 },
      { code: '25CAI202PC302', name: 'Software Engineering and System Design', credits: 3 },
      { code: '25CIV200HS301', name: 'Sustainability and Ethical Innovation', credits: 2 },
      { code: '25HUM104HS201', name: 'Critical Thinking and Interpersonal Skills', credits: 3 },
      { code: '25CAI002PR401', name: 'Undergraduate Research in Computer Science', credits: 1 },
    ],
  },
  {
    semester: 6,
    label: 'Semester VI',
    courses: [
      { code: 'SC-2', name: 'Specialization Core - II', credits: 4 },
      { code: '25CAI304PC303', name: 'High Performance Computing', credits: 5 },
      { code: 'SE-1', name: 'Specialization Elective - I', credits: 3 },
      { code: '25HUM006HS202', name: 'Quantitative Aptitude and Logical Reasoning', credits: 3 },
      { code: 'SE-2', name: 'Specialization Elective - II', credits: 3 },
      { code: '25CAI304PC304', name: 'Competitive Programming', credits: 5 },
    ],
  },
  {
    semester: 7,
    label: 'Semester VII',
    courses: [
      { code: '25CAI010PR402', name: 'Capstone Project with Design Thinking', credits: 5 },
      { code: 'PE-1', name: 'Professional Elective - I', credits: 3 },
      { code: 'PE-2', name: 'Professional Elective - II', credits: 3 },
      { code: 'PE-3', name: 'Professional Elective - III', credits: 3 },
      { code: 'PE-4', name: 'Professional Elective - IV', credits: 3 },
      { code: 'OE-2', name: 'Open Elective - II', credits: 3 },
    ],
  },
  {
    semester: 8,
    label: 'Semester VIII',
    courses: [
      { code: '25CAI040PR404', name: 'Major Project / Industrial Internship / Start-up', credits: 20 },
    ],
  },
]);

export const TOTAL_CURRICULUM_CREDITS = CURRICULUM.reduce(
  (total, semester) =>
    total + semester.courses.reduce((semesterTotal, course) => semesterTotal + course.credits, 0),
  0,
);

export const SAMPLE_PRESET = Object.freeze({
  '25HUM204HS101': 'A',
  '25EEE312ES103': 'B',
  '25SCI202BS106': 'A',
  '25MAT310BS107': 'B',
  '25CAI310PC101': 'A',
  '25CAI002ES105': 'O',
  '25CAI314PC102': 'A',
  '25MAT310BS108': 'B',
  '25MAT310BS109': 'A',
  '25CAI312ES101': 'B',
  '25SCI312BS101': 'A',
  '25HUM102HS103': 'O',
  '25HUM002AU401': 'A',
});
