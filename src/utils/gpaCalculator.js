import { GRADE_POINTS } from '../data/sruR25Curriculum.js';

export function calculateCoursePoints(course, grade) {
  const gradePoint = GRADE_POINTS[grade];
  if (gradePoint === undefined) {
    return { earnedPoints: 0, maxPoints: course.credits * 10 };
  }

  return {
    earnedPoints: course.credits * gradePoint,
    maxPoints: course.credits * 10,
  };
}

export function calculateEarnedAndMaxPoints(courses, grades) {
  return courses.reduce(
    (totals, course) => {
      if (grades[course.code] === undefined) return totals;

      const points = calculateCoursePoints(course, grades[course.code]);
      return {
        earnedPoints: totals.earnedPoints + points.earnedPoints,
        maxPoints: totals.maxPoints + points.maxPoints,
        credits: totals.credits + course.credits,
      };
    },
    { earnedPoints: 0, maxPoints: 0, credits: 0 },
  );
}

export function calculateSemesterSGPA(courses, grades) {
  const totals = calculateEarnedAndMaxPoints(courses, grades);

  return {
    sgpa: totals.credits === 0 ? null : totals.earnedPoints / totals.credits,
    ...totals,
  };
}

export function calculateCumulativeCGPA(semesters, grades) {
  const courses = semesters.flatMap((semester) => semester.courses);
  const totals = calculateEarnedAndMaxPoints(courses, grades);

  return {
    cgpa: totals.credits === 0 ? null : totals.earnedPoints / totals.credits,
    ...totals,
  };
}

export function createCustomCourse({ name, credits, semester, id }) {
  const normalizedName = name.trim();
  const numericCredits = Number(credits);

  if (!normalizedName) {
    throw new TypeError('Enter a course name.');
  }
  if (!Number.isFinite(numericCredits) || numericCredits <= 0) {
    throw new RangeError('Credits must be a positive number.');
  }
  if (!Number.isInteger(semester) || semester < 1 || semester > 8) {
    throw new RangeError('Choose a semester from I to VIII.');
  }
  if (!id) {
    throw new TypeError('A unique course ID is required.');
  }

  return {
    code: id,
    name: normalizedName,
    credits: numericCredits,
    semester,
    isCustom: true,
  };
}
