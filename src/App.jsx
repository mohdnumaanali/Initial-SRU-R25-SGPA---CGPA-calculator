import { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Check,
  GraduationCap,
  Plus,
  RotateCcw,
  Sparkles,
  Trash2,
  TrendingUp,
} from 'lucide-react';
import {
  CURRICULUM,
  GRADE_OPTIONS,
  GRADE_POINTS,
  SAMPLE_PRESET,
  TOTAL_CURRICULUM_CREDITS,
} from './data/sruR25Curriculum.js';
import {
  calculateCumulativeCGPA,
  calculateCoursePoints,
  calculateSemesterSGPA,
  createCustomCourse,
} from './utils/gpaCalculator.js';

const STORAGE_KEY = 'sru-r25-gpa-calculator';

function readSavedState() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (!saved) return { grades: {}, customCourses: [], activeSemester: 1, warning: '' };

    const parsed = JSON.parse(saved);
    return {
      grades: parsed.grades && typeof parsed.grades === 'object' ? parsed.grades : {},
      customCourses: Array.isArray(parsed.customCourses) ? parsed.customCourses : [],
      activeSemester: Number.isInteger(parsed.activeSemester)
        ? Math.min(8, Math.max(1, parsed.activeSemester))
        : 1,
      warning: '',
    };
  } catch (error) {
    return {
      grades: {},
      customCourses: [],
      activeSemester: 1,
      warning: `Saved calculator data could not be read: ${error.message}`,
    };
  }
}

function formatValue(value, digits = 2) {
  return value == null ? '—' : value.toFixed(digits);
}

function StatCard({ label, value, detail, icon: Icon, accent = false, children }) {
  return (
    <section className={`stat-card${accent ? ' stat-card-accent' : ''}`}>
      <div className="stat-heading">
        <span>{label}</span>
        <span className="stat-icon"><Icon size={17} strokeWidth={1.8} /></span>
      </div>
      {children || (
        <>
          <div className="stat-value">{value}</div>
          <div className="stat-detail">{detail}</div>
        </>
      )}
    </section>
  );
}

function App() {
  const [savedState] = useState(readSavedState);
  const [grades, setGrades] = useState(savedState.grades);
  const [customCourses, setCustomCourses] = useState(savedState.customCourses);
  const [activeSemester, setActiveSemester] = useState(savedState.activeSemester);
  const [storageMessage, setStorageMessage] = useState(savedState.warning);
  const [courseName, setCourseName] = useState('');
  const [courseCredits, setCourseCredits] = useState('');
  const [formError, setFormError] = useState('');

  const curriculumWithCustom = useMemo(
    () =>
      CURRICULUM.map((semester) => ({
        ...semester,
        courses: [
          ...semester.courses,
          ...customCourses.filter((course) => course.semester === semester.semester),
        ],
      })),
    [customCourses],
  );
  const active = curriculumWithCustom[activeSemester - 1];
  const activeStats = calculateSemesterSGPA(active.courses, grades);
  const cumulativeStats = calculateCumulativeCGPA(curriculumWithCustom, grades);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ grades, customCourses, activeSemester }),
      );
      setStorageMessage('');
    } catch (error) {
      setStorageMessage(`Your changes could not be saved: ${error.message}`);
    }
  }, [grades, customCourses, activeSemester]);

  function setCourseGrade(courseCode, grade) {
    setGrades((current) => {
      const next = { ...current };
      if (next[courseCode] === grade) {
        delete next[courseCode];
      } else {
        next[courseCode] = grade;
      }
      return next;
    });
  }

  function fillSemester(grade) {
    setGrades((current) => {
      const next = { ...current };
      active.courses.forEach((course) => {
        if (grade == null) delete next[course.code];
        else next[course.code] = grade;
      });
      return next;
    });
  }

  function addCustomCourse(event) {
    event.preventDefault();
    setFormError('');
    try {
      const id = `custom-${globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`}`;
      const course = createCustomCourse({
        id,
        name: courseName,
        credits: courseCredits,
        semester: activeSemester,
      });
      setCustomCourses((current) => [...current, course]);
      setCourseName('');
      setCourseCredits('');
    } catch (error) {
      setFormError(error.message);
    }
  }

  function deleteCustomCourse(courseCode) {
    setCustomCourses((current) => current.filter((course) => course.code !== courseCode));
    setGrades((current) => {
      const next = { ...current };
      delete next[courseCode];
      return next;
    });
  }

  function loadSamplePreset() {
    setCustomCourses([]);
    setGrades({ ...SAMPLE_PRESET });
    setActiveSemester(1);
  }

  function resetAll() {
    setCustomCourses([]);
    setGrades({});
    setActiveSemester(1);
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="#" aria-label="SRU Gradebook home">
          <span className="brand-mark"><GraduationCap size={21} /></span>
          <span className="brand-name">sru<span>.</span>gradebook</span>
        </a>
        <div className="topbar-right">
          <span className="program-tag"><span className="status-dot" />R25 · CSE (AI &amp; ML)</span>
          <span className="topbar-divider" />
          <span className="autosave"><Check size={14} /> Auto-saved</span>
        </div>
      </header>

      <div className="dashboard">
        <section className="welcome-row">
          <div>
            <div className="eyebrow"><span className="eyebrow-line" /> ACADEMIC TRACKER <span className="eyebrow-line" /></div>
            <h1>Your grades, <span>in focus.</span></h1>
            <p className="welcome-copy">Track your semester performance and keep your goals in sight.</p>
          </div>
          <div className="header-actions">
            <button type="button" className="button button-secondary" onClick={loadSamplePreset}>
              <Sparkles size={16} /> Load sample
            </button>
            <button type="button" className="button button-quiet" onClick={resetAll}>
              <RotateCcw size={15} /> Reset all
            </button>
          </div>
        </section>

        {storageMessage && <div className="notice" role="alert">{storageMessage}</div>}

        <section className="summary-grid" aria-label="Grade summary">
          <StatCard
            label="Cumulative CGPA"
            value={formatValue(cumulativeStats.cgpa)}
            detail={`${cumulativeStats.earnedPoints.toFixed(2)} / ${cumulativeStats.maxPoints.toFixed(2)} points`}
            icon={TrendingUp}
            accent
          />
          <StatCard
            label="Semester SGPA"
            value={formatValue(activeStats.sgpa)}
            detail={`${activeStats.earnedPoints.toFixed(2)} / ${activeStats.maxPoints.toFixed(2)} points`}
            icon={BookOpen}
          />
          <StatCard
            label="Credits attempted"
            value={<>{cumulativeStats.credits}<small> / {TOTAL_CURRICULUM_CREDITS}</small></>}
            detail={`${Math.max(0, TOTAL_CURRICULUM_CREDITS - cumulativeStats.credits)} credits remaining`}
            icon={GraduationCap}
          />
          <StatCard label="Grade point scale" icon={Sparkles}>
            <div className="grade-legend">
              {GRADE_OPTIONS.map((grade) => (
                <span key={grade}><b>{grade}</b><small>{GRADE_POINTS[grade]}</small></span>
              ))}
            </div>
            <div className="stat-detail legend-footnote">O and A both earn 10 points</div>
          </StatCard>
        </section>

        <section className="workspace-card">
          <div className="section-title-row">
            <div>
              <div className="section-kicker">YOUR COURSEWORK</div>
              <h2>Semester overview</h2>
            </div>
            <div className="precision-note"><span className="precision-dot" /> SGPA shown to 2 decimals <span className="precision-separator">·</span> 3 decimals on hover</div>
          </div>

          <nav className="semester-tabs" aria-label="Choose semester">
            {curriculumWithCustom.map((semester) => {
              const stats = calculateSemesterSGPA(semester.courses, grades);
              return (
                <button
                  type="button"
                  key={semester.semester}
                  className={`semester-tab${activeSemester === semester.semester ? ' selected' : ''}`}
                  onClick={() => setActiveSemester(semester.semester)}
                  aria-current={activeSemester === semester.semester ? 'page' : undefined}
                >
                  <span>{semester.label}</span>
                  <b title={stats.sgpa == null ? 'No grades selected' : `SGPA ${stats.sgpa.toFixed(3)}`}>
                    {formatValue(stats.sgpa)}
                  </b>
                </button>
              );
            })}
          </nav>

          <div className="semester-toolbar">
            <div className="semester-heading">
              <div className="semester-icon"><BookOpen size={18} /></div>
              <div>
                <h3>{active.label}</h3>
                <p>{active.courses.length} courses <span>·</span> {active.courses.reduce((sum, course) => sum + course.credits, 0)} total credits</p>
              </div>
            </div>
            <div className="bulk-actions" aria-label="Fill semester grades">
              <span className="bulk-label">QUICK FILL</span>
              {['O', 'A', 'B'].map((grade) => (
                <button type="button" key={grade} onClick={() => fillSemester(grade)}>All {grade}</button>
              ))}
              <button type="button" className="clear-button" onClick={() => fillSemester(null)}>Clear sem</button>
            </div>
          </div>

          <div className="course-list">
            {active.courses.map((course, index) => {
              const selectedGrade = grades[course.code];
              const points = calculateCoursePoints(course, selectedGrade);
              return (
                <article className="course-row" key={course.code}>
                  <div className="course-index">{String(index + 1).padStart(2, '0')}</div>
                  <div className="course-info">
                    <span className="course-code">
                      {course.isCustom ? 'CUSTOM ELECTIVE' : course.code}
                      {course.isCustom && (
                        <button
                          type="button"
                          className="delete-course"
                          onClick={() => deleteCustomCourse(course.code)}
                          aria-label={`Delete ${course.name}`}
                        >
                          <Trash2 size={13} />
                        </button>
                      )}
                    </span>
                    <span className="course-name">{course.name}</span>
                  </div>
                  <div className="course-credits"><b>{course.credits}</b><span>credits</span></div>
                  <div className="grade-picker" role="group" aria-label={`Grade for ${course.name}`}>
                    {GRADE_OPTIONS.map((grade) => (
                      <button
                        type="button"
                        key={grade}
                        className={`grade-option${selectedGrade === grade ? ` grade-${grade.toLowerCase()} active` : ''}`}
                        onClick={() => setCourseGrade(course.code, grade)}
                        aria-pressed={selectedGrade === grade}
                        aria-label={`${grade}, ${GRADE_POINTS[grade]} grade points`}
                      >
                        {grade}
                      </button>
                    ))}
                  </div>
                  <div className="course-points" title={`${points.earnedPoints.toFixed(3)} earned points`}>
                    <b>{selectedGrade ? points.earnedPoints.toFixed(2) : '—'}</b>
                    <span>/ {points.maxPoints.toFixed(2)} pts</span>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="custom-course-area">
            <div className="custom-course-heading">
              <div className="custom-plus"><Plus size={16} /></div>
              <div><h3>Add a custom course</h3><p>Include an elective or course not listed above.</p></div>
            </div>
            <form className="custom-course-form" onSubmit={addCustomCourse}>
              <label className="sr-only" htmlFor="course-name">Course name</label>
              <input
                id="course-name"
                type="text"
                placeholder="Course or elective name"
                value={courseName}
                onChange={(event) => setCourseName(event.target.value)}
                maxLength={100}
              />
              <label className="sr-only" htmlFor="course-credits">Credits</label>
              <input
                id="course-credits"
                type="number"
                placeholder="Credits"
                min="0.1"
                step="0.1"
                value={courseCredits}
                onChange={(event) => setCourseCredits(event.target.value)}
              />
              <button type="submit" className="button button-add"><Plus size={16} /> Add course</button>
            </form>
            {formError && <p className="form-error" role="alert">{formError}</p>}
          </div>

          <footer className="semester-footer">
            <div><span className="footer-status" /> {activeStats.credits} of {active.courses.reduce((sum, course) => sum + course.credits, 0)} semester credits graded</div>
            <div className="footer-sgpa">
              <span>SEMESTER SGPA</span>
              <b title={formatValue(activeStats.sgpa, 3)}>{formatValue(activeStats.sgpa)}</b>
              <small>{activeStats.sgpa == null ? 'Choose grades to calculate' : `${activeStats.earnedPoints.toFixed(2)} / ${activeStats.maxPoints.toFixed(2)} pts`}</small>
            </div>
          </footer>
        </section>

        <footer className="page-footer">
          <span>SR UNIVERSITY <i>·</i> R25 CURRICULUM</span>
          <span>Calculations are based on grades entered above.</span>
        </footer>
      </div>
    </main>
  );
}

export default App;
