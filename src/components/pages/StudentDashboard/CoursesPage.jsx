import { useEffect, useMemo, useState } from "react";
import { AiOutlineSearch } from "react-icons/ai";
import { MdMenuBook, MdOutlineCalendarMonth } from "react-icons/md";

const curriculum = {
  1: [
    {
      id: 1,
      title: "Padartha Vigyan",
      code: "101",
      description: "Fundamental principles of Ayurveda and…",
      image: "/images/dashboard/subject-1.png",
      completedLessons: 12,
      totalLessons: 28,
      progress: 45,
    },
    {
      id: 2,
      title: "Sanskrit",
      code: "102",
      description: "Study classical Sanskrit language and terminology…",
      image: "/images/dashboard/subject-1.png",
      completedLessons: 16,
      totalLessons: 30,
      progress: 53,
    },
    {
      id: 3,
      title: "Kriya Sharir",
      code: "103",
      description: "Understand the physiological principles of Ayurveda…",
      image: "/images/dashboard/subject-1.png",
      completedLessons: 8,
      totalLessons: 24,
      progress: 33,
    },
  ],

  2: [
    {
      id: 4,
      title: "Dravyaguna Vigyan",
      code: "201",
      description: "Explore Ayurvedic medicinal plants and their properties…",
      image: "/images/dashboard/subject-1.png",
      completedLessons: 18,
      totalLessons: 32,
      progress: 56,
    },
    {
      id: 5,
      title: "Roga Nidana",
      code: "202",
      description: "Learn the Ayurvedic principles of disease diagnosis…",
      image: "/images/dashboard/subject-1.png",
      completedLessons: 14,
      totalLessons: 26,
      progress: 54,
    },
    {
      id: 6,
      title: "Rasashastra",
      code: "203",
      description: "Study Ayurvedic pharmaceutical preparations and methods…",
      image: "/images/dashboard/subject-1.png",
      completedLessons: 9,
      totalLessons: 25,
      progress: 36,
    },
  ],

  3: [
    {
      id: 7,
      title: "Kayachikitsa",
      code: "301",
      description: "Learn the principles of Ayurvedic internal medicine…",
      image: "/images/dashboard/subject-1.png",
      completedLessons: 20,
      totalLessons: 30,
      progress: 67,
    },
    {
      id: 8,
      title: "Shalya Tantra",
      code: "302",
      description: "Explore the foundational principles of Ayurvedic surgery…",
      image: "/images/dashboard/subject-1.png",
      completedLessons: 15,
      totalLessons: 28,
      progress: 54,
    },
    {
      id: 9,
      title: "Panchakarma",
      code: "303",
      description: "Study purification and restorative Ayurvedic therapies…",
      image: "/images/dashboard/subject-1.png",
      completedLessons: 19,
      totalLessons: 25,
      progress: 76,
    },
  ],
};

const years = [
  { id: 1, label: "1st" },
  { id: 2, label: "2nd" },
  { id: 3, label: "3rd" },
];

const CourseCard = ({ course, index, animationKey }) => {
  const [animatedProgress, setAnimatedProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  const safeProgress = Math.min(Math.max(Number(course.progress) || 0, 0), 100);

  useEffect(() => {
    setIsVisible(false);
    setAnimatedProgress(0);

    const cardTimer = window.setTimeout(() => {
      setIsVisible(true);
    }, index * 100);

    const progressTimer = window.setTimeout(
      () => {
        setAnimatedProgress(safeProgress);
      },
      200 + index * 100,
    );

    return () => {
      window.clearTimeout(cardTimer);
      window.clearTimeout(progressTimer);
    };
  }, [animationKey, index, safeProgress]);

  return (
    <article
      className={`
        col-span-1 flex flex-col justify-start 
        overflow-hidden rounded-[24px] bg-white
        transition-all duration-500 ease-out
        hover:-translate-y-1
        hover:shadow-[0_14px_35px_rgba(14,135,39,0.10)]
        ${isVisible ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"}
      `}
    >
      <div className="h-full w-full max-h-[192px] overflow-hidden">
        <img
          src={course.image}
          alt={course.title}
          className="
            h-full w-full object-contain
            transition-transform duration-500 ease-out
            hover:scale-[1.02]
          "
          loading="lazy"
        />
      </div>

      <div className="p-6">
        <div className="flex items-start justify-between gap-5 pb-3">
          <h5 className="text-2xl font-semibold text-text-primary">
            {course.title}
          </h5>

          <p className="rounded-[6px] bg-success-subtle p-2 text-xs font-bold text-text-forth">
            {course.code}
          </p>
        </div>

        <p className="pb-6 text-[16px] leading-[25.6px] text-text-secondary">
          {course.description}
        </p>

        {/* Progress */}
        <div className="mb-5">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-medium text-text-secondary">
              Progress
            </span>

            <span className="text-xs font-bold text-text-forth">
              {safeProgress}%
            </span>
          </div>

          <div
            className="
              h-2 w-full overflow-hidden
              rounded-full bg-bg-third/40
            "
            role="progressbar"
            aria-label={`${course.title} course progress`}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={safeProgress}
          >
            <div
              className="
                h-full rounded-full bg-bg-primary
                transition-[width] duration-1000 ease-out
              "
              style={{
                width: `${animatedProgress}%`,
              }}
            />
          </div>
        </div>

        <p className="flex items-center gap-2.5 text-xs font-medium text-text-secondary">
          <MdMenuBook
            aria-hidden="true"
            className="h-4 w-4 shrink-0 text-text-secondary"
          />

          <span>
            {course.completedLessons} / {course.totalLessons} Lessons Completed
          </span>
        </p>
      </div>
    </article>
  );
};

const CoursesPage = () => {
  const [selectedYear, setSelectedYear] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");

  const filteredCourses = useMemo(() => {
    const currentYearCourses = curriculum[selectedYear] ?? [];
    const normalizedSearch = searchTerm.trim().toLowerCase();

    if (!normalizedSearch) {
      return currentYearCourses;
    }

    return currentYearCourses.filter((course) => {
      return (
        course.title.toLowerCase().includes(normalizedSearch) ||
        course.description.toLowerCase().includes(normalizedSearch) ||
        course.code.toLowerCase().includes(normalizedSearch)
      );
    });
  }, [selectedYear, searchTerm]);

  const handleYearChange = (year) => {
    if (year === selectedYear) return;

    setSelectedYear(year);
    setSearchTerm("");
  };

  return (
    <main className="flex w-full flex-col gap-10 px-20 py-12">
      {/* Heading and year selection */}
      <div className="grid grid-cols-1 md:grid-cols-[63%_37%]">
        <div>
          <h1 className="text-[48px] font-bold text-text-primary">
            Academic Curriculum
          </h1>

          <p className="text-[18px] leading-7 text-text-secondary">
            Explore your structured learning path. Master the ancient sciences
            through our comprehensive, semester-based curriculum.
          </p>
        </div>

        {/* Year buttons */}
        <div className="flex flex-row items-end justify-end">
          <div
            className="flex gap-2 rounded-[12px] bg-bg-muted p-1"
            role="tablist"
            aria-label="Select academic year"
          >
            {years.map((year) => {
              const isSelected = selectedYear === year.id;

              return (
                <button
                  key={year.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleYearChange(year.id)}
                  className={`
                    rounded-[12px] px-[26px] py-2
                    text-[14px] font-bold
                    transition-all duration-300
                    outline-none
                    focus-visible:ring-2
                    focus-visible:ring-bg-primary/30
                    ${
                      isSelected
                        ? "bg-success-subtle text-text-forth"
                        : "text-text-primary hover:bg-success-subtle/50"
                    }
                  `}
                >
                  {year.label}
                  <br />
                  Year
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Search */}
      <div
        className="
          flex items-center justify-between
          rounded-[12px] bg-bg-whitish px-6
          transition-shadow duration-300
          focus-within:shadow-[0_0_0_2px_rgba(14,135,39,0.18)]
        "
      >
        <AiOutlineSearch className="h-5 w-5 shrink-0 text-placeholder" />

        <input
          type="search"
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
          className="
            w-full bg-transparent
            px-[16px] py-[18px]
            text-text-primary
            outline-0
            placeholder:text-placeholder
          "
          placeholder="Search subjects, topics, or course codes..."
          aria-label="Search subjects, topics, or course codes"
        />
      </div>

      {/* Semester section */}
      <section className="flex flex-col gap-8">
        <h2
          className="
            flex items-center gap-5
            border-b-2 border-bg-third/30
            pb-5 text-[32px] font-bold
            leading-[41.6px] text-text-primary
          "
        >
          <MdOutlineCalendarMonth className="h-8 w-8 text-text-forth" />
          <span>Semester 1</span>
        </h2>

        {filteredCourses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {filteredCourses.map((course, index) => (
              <CourseCard
                key={`${selectedYear}-${course.id}`}
                course={course}
                index={index}
                animationKey={selectedYear}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-[24px] bg-white px-6 py-12 text-center">
            <p className="text-[16px] font-semibold text-text-primary">
              No courses found
            </p>

            <p className="mt-2 text-sm text-text-secondary">
              Try searching by subject name, topic, or course code.
            </p>
          </div>
        )}
      </section>
    </main>
  );
};

export default CoursesPage;
