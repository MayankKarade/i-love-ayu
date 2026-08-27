import { HiArrowRight, HiTrendingUp } from "react-icons/hi";
import { IoMdHelpCircleOutline } from "react-icons/io";
import {
  MdEditNote,
  MdInsights,
  MdOutlinePlayCircle,
  MdOutlineQuiz,
} from "react-icons/md";

import {
  Bar,
  BarChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Sector,
  Tooltip,
} from "recharts";

/* Course progress segmented chart data */
const progressChartData = [
  { id: 1, value: 17 },
  { id: 2, value: 8 },
  { id: 3, value: 17 },
  { id: 4, value: 8 },
  { id: 5, value: 17 },
  { id: 6, value: 8 },
  { id: 7, value: 17 },
  { id: 8, value: 8 },
];

const progressSegmentColors = [
  "#0e8727",
  "#e4ecdf",
  "#0e8727",
  "#e4ecdf",
  "#0e8727",
  "#e4ecdf",
  "#0e8727",
  "#e4ecdf",
];

/* Quiz performance chart data */
const quizChartData = [
  { name: "Quiz 1", score: 58 },
  { name: "Quiz 2", score: 78 },
  { name: "Quiz 3", score: 38 },
  { name: "Quiz 4", score: 88 },
  { name: "Quiz 5", score: 70 },
];

/* Custom chart tooltip */
const CustomChartTooltip = ({ active, payload, label, chartType }) => {
  if (!active || !payload?.length) {
    return null;
  }

  if (chartType === "progress") {
    return (
      <div
        className="
          rounded-[10px] border border-bg-primary/10
          bg-white px-3 py-2
          shadow-[0_8px_24px_rgba(23,29,22,0.12)]
        "
      >
        <p className="text-[12px] font-semibold text-text-forth">
          Course Progress: 68%
        </p>
      </div>
    );
  }

  return (
    <div
      className="
        rounded-[10px] border border-bg-primary/10
        bg-white px-3 py-2
        shadow-[0_8px_24px_rgba(23,29,22,0.12)]
      "
    >
      <p className="text-[11px] font-medium text-text-secondary">{label}</p>

      <p className="mt-0.5 text-[13px] font-bold text-text-forth">
        Score: {payload[0]?.value}%
      </p>
    </div>
  );
};

/* Current Recharts shape API */
const ProgressSector = (props) => {
  const color = progressSegmentColors[props.index] ?? "#e4ecdf";

  return <Sector {...props} fill={color} stroke={color} cornerRadius={2} />;
};

/* Course progress chart */
const CourseProgressChart = () => {
  return (
    <div className="h-[105px] w-[105px] shrink-0 sm:h-[115px] sm:w-[115px]">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Tooltip
            content={<CustomChartTooltip chartType="progress" />}
            cursor={false}
          />

          <Pie
            data={progressChartData}
            dataKey="value"
            cx="50%"
            cy="50%"
            innerRadius="68%"
            outerRadius="87%"
            startAngle={90}
            endAngle={-270}
            shape={ProgressSector}
            isAnimationActive="auto"
            animationBegin={150}
            animationDuration={900}
            animationEasing="ease-out"
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

/* Quiz performance chart */
const QuizPerformanceChart = () => {
  return (
    <div className="mt-auto h-[82px] w-full pt-4">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={quizChartData}
          margin={{
            top: 3,
            right: 0,
            bottom: 0,
            left: 0,
          }}
          barCategoryGap="14%"
        >
          <Tooltip
            content={<CustomChartTooltip chartType="quiz" />}
            cursor={{
              fill: "rgba(14,135,39,0.05)",
              radius: 5,
            }}
          />

          <Bar
            dataKey="score"
            fill="#0e8727"
            radius={[4, 4, 0, 0]}
            maxBarSize={52}
            minPointSize={5}
            isAnimationActive="auto"
            animationBegin={200}
            animationDuration={900}
            animationEasing="ease-out"
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

const StudentDashboard = () => {
  return (
    <main
      className="
        flex w-full flex-col gap-10
        px-5 py-10
        sm:px-8
        lg:px-12 lg:py-16
        xl:px-16
      "
    >
      {/* Heading and quick actions */}
      <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-2 lg:gap-10">
        {/* Heading */}
        <div className="flex flex-col justify-center gap-3">
          <h1
            className="
              text-[34px] font-bold leading-[1.1]
              text-text-primary
              sm:text-[38px] sm:leading-[41.6px]
            "
          >
            Namaste, Student
          </h1>

          <p
            className="
              max-w-[600px]
              text-[16px] leading-[27px]
              text-text-secondary
              sm:text-lg sm:leading-[28.8px]
            "
          >
            Your sanctuary for ancient wisdom and modern learning awaits.
            Continue your journey to balance.
          </p>
        </div>

        {/* Quick actions */}
        <div className="grid grid-cols-3 gap-3 sm:gap-4">
          {/* Start Quiz */}
          <button
            type="button"
            className="
              group flex min-h-[120px] w-full
              flex-col items-center justify-center
              rounded-[16px] border-2 border-bg-third/30
              bg-bg-base p-3
              shadow-[0_5px_12px_rgba(14,135,39,0.04)]
              transition-all duration-300
              hover:-translate-y-1
              hover:border-bg-primary/20
              hover:shadow-[0_10px_25px_rgba(14,135,39,0.10)]
              sm:min-h-[145px] sm:p-4
            "
          >
            <div
              className="
                mb-3 flex h-10 w-10
                items-center justify-center rounded-full
                bg-forth-muted text-text-forth
                transition-transform duration-300
                group-hover:scale-105
                sm:h-12 sm:w-12
              "
            >
              <MdOutlineQuiz className="h-5 w-5 sm:h-6 sm:w-6" />
            </div>

            <p className="whitespace-nowrap text-[11px] font-semibold text-text-secondary sm:text-xs">
              Start Quiz
            </p>
          </button>

          {/* View Notes */}
          <button
            type="button"
            className="
              group flex min-h-[120px] w-full
              flex-col items-center justify-center
              rounded-[16px] border-2 border-bg-third/30
              bg-bg-base p-3
              shadow-[0_5px_12px_rgba(14,135,39,0.04)]
              transition-all duration-300
              hover:-translate-y-1
              hover:border-bg-primary/20
              hover:shadow-[0_10px_25px_rgba(14,135,39,0.10)]
              sm:min-h-[145px] sm:p-4
            "
          >
            <div
              className="
                mb-3 flex h-10 w-10
                items-center justify-center rounded-full
                bg-forth-muted text-text-forth
                transition-transform duration-300
                group-hover:scale-105
                sm:h-12 sm:w-12
              "
            >
              <MdEditNote className="h-5 w-5 sm:h-6 sm:w-6" />
            </div>

            <p className="whitespace-nowrap text-[11px] font-semibold text-text-secondary sm:text-xs">
              View Notes
            </p>
          </button>

          {/* Ask a Doubt */}
          <button
            type="button"
            className="
              group flex min-h-[120px] w-full
              flex-col items-center justify-center
              rounded-[16px] border-2 border-bg-third/30
              bg-bg-base p-3
              shadow-[0_5px_12px_rgba(14,135,39,0.04)]
              transition-all duration-300
              hover:-translate-y-1
              hover:border-bg-primary/20
              hover:shadow-[0_10px_25px_rgba(14,135,39,0.10)]
              sm:min-h-[145px] sm:p-4
            "
          >
            <div
              className="
                mb-3 flex h-10 w-10
                items-center justify-center rounded-full
                bg-forth-muted text-text-forth
                transition-transform duration-300
                group-hover:scale-105
                sm:h-12 sm:w-12
              "
            >
              <IoMdHelpCircleOutline className="h-5 w-5 sm:h-6 sm:w-6" />
            </div>

            <p className="whitespace-nowrap text-[11px] font-semibold text-text-secondary sm:text-xs">
              Ask a Doubt
            </p>
          </button>
        </div>
      </div>

      {/* Student progress */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {/* Course progress */}
        <article
          className="
            flex min-h-[200px] items-center justify-between
            rounded-[16px] border-2 border-bg-third/30
            bg-bg-base px-6 py-8
            shadow-[0_5px_12px_rgba(14,135,39,0.04)]
            transition-all duration-300
            hover:-translate-y-1
            hover:shadow-[0_12px_28px_rgba(14,135,39,0.09)]
            sm:px-8
          "
        >
          <div className="flex flex-col items-start">
            <h6 className="text-[14px] font-semibold leading-[16.8px] text-text-secondary">
              Course Progress
            </h6>

            <p className="mt-3 text-[28px] font-bold leading-none text-text-primary">
              68%
            </p>

            <p className="mt-5 flex items-center gap-1.5 text-xs font-semibold text-text-forth">
              <HiTrendingUp className="h-[15px] w-[15px]" />

              <span>On track</span>
            </p>
          </div>

          <CourseProgressChart />
        </article>

        {/* Quiz performance */}
        <article
          className="
            flex min-h-[200px] flex-col
            rounded-[16px] border-2 border-bg-third/30
            bg-bg-base px-6 py-7
            shadow-[0_5px_12px_rgba(14,135,39,0.04)]
            transition-all duration-300
            hover:-translate-y-1
            hover:shadow-[0_12px_28px_rgba(14,135,39,0.09)]
            sm:px-8
          "
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <h6 className="text-[14px] font-semibold leading-[16.8px] text-text-secondary">
                Quiz Performance
              </h6>

              <div className="mt-3 flex items-end gap-3">
                <p className="text-[24px] font-bold leading-none text-text-primary">
                  85%
                </p>

                <span className="text-[12px] leading-none text-text-secondary">
                  Avg Score
                </span>
              </div>
            </div>

            <div
              className="
                flex h-[42px] w-[42px] shrink-0
                items-center justify-center rounded-[12px]
                bg-[#cbe9ca] text-text-forth
              "
            >
              <MdInsights className="h-6 w-6" />
            </div>
          </div>

          <QuizPerformanceChart />
        </article>

        {/* Subscription */}
        <article
          className="
            flex min-h-[200px] flex-col
            rounded-[16px] border-2 border-bg-third/30
            bg-bg-base px-6 py-7
            shadow-[0_5px_12px_rgba(14,135,39,0.04)]
            transition-all duration-300
            hover:-translate-y-1
            hover:shadow-[0_12px_28px_rgba(14,135,39,0.09)]
            md:col-span-2
            xl:col-span-1
            sm:px-8
          "
        >
          <h6 className="text-[14px] font-semibold leading-[16.8px] text-text-secondary">
            Subscription
          </h6>

          <div className="mt-5">
            <span
              className="
                inline-flex items-center gap-2
                rounded-full bg-[#d44778]
                px-4 py-[7px]
                text-[12px] font-bold leading-none text-white
              "
            >
              <span className="text-[15px]">★</span>

              <span>Premium Active</span>
            </span>
          </div>

          <div className="mb-5 mt-auto h-px w-full bg-bg-third/30" />

          <div className="flex items-center justify-between gap-4">
            <p className="text-[13px] text-text-secondary font-medium">
              Renews in 14 days
            </p>

            <button
              type="button"
              className="
                text-[13px] font-semibold text-text-forth
                transition-colors duration-300
              "
            >
              Manage
            </button>
          </div>
        </article>
      </div>

      {/* Continue learning */}
      <section className="">
        <h2
          className="
            text-[24px] font-bold leading-tight
            text-text-primary
          "
        >
          Continue Learning
        </h2>

        <article
          className="
            mt-6 overflow-hidden
            rounded-[18px] border-2 border-bg-third/30
            bg-bg-base
            shadow-[0_6px_18px_rgba(14,135,39,0.05)]
          "
        >
          <div className="grid grid-cols-1 lg:grid-cols-[41%_59%]">
            {/* Course image */}
            <div className="relative min-h-[260px] overflow-hidden lg:min-h-[330px]">
              <img
                src="/images/dashboard/ayurvedic-diet.png"
                alt="Ayurvedic Diet Principles course"
                className="absolute inset-0 h-full w-full object-cover"
              />

              {/* Module badge */}
              <div
                className="
                  absolute left-4 top-4
                  inline-flex items-center gap-2
                  rounded-full border border-bg-third/40
                  bg-bg-base/95 px-4 py-2
                  text-[13px] font-bold text-text-primary
                  shadow-sm backdrop-blur-sm
                "
              >
                <MdOutlinePlayCircle className="h-[18px] w-[18px] text-text-forth" />

                <span>Module 4</span>
              </div>
            </div>

            {/* Course information */}
            <div
              className="
                flex min-w-0 flex-col justify-center
                px-6 py-8
                sm:px-8 sm:py-10
                xl:px-10
              "
            >
              <p
                className="
                  text-[12px] font-bold uppercase
                  tracking-[0.03em] text-text-forth
                "
              >
                Foundations of Ayurveda
              </p>

              <h3
                className="
                  mt-4 text-[24px] font-bold
                  leading-[1.2] text-text-primary
                "
              >
                Ayurvedic Diet Principles: Kapha Dosha
              </h3>

              <p
                className="
                  mt-5 max-w-[850px]
                  text-[16px] leading-7
                  text-text-secondary
                "
              >
                Dive deep into the dietary guidelines essential for balancing
                the earth and water elements within the Kapha constitution,...
              </p>

              {/* Progress and button */}
              <div
                className="
                  mt-10 flex flex-col gap-6
                  xl:flex-row xl:items-end
                "
              >
                <div className="min-w-0 flex-1">
                  <div className="mb-2 flex items-center justify-between gap-4">
                    <span className="text-[13px] font-medium text-text-secondary">
                      45 mins left
                    </span>

                    <span className="text-[13px] font-bold text-text-secondary">
                      42% Complete
                    </span>
                  </div>

                  {/* Lesson progress bar */}
                  <div className="h-[10px] w-full overflow-hidden rounded-full bg-[#e5edde]">
                    <div
                      className="
                        h-full w-[42%] rounded-full
                        bg-gradient-to-r
                        from-bg-primary to-[#4ca565]
                      "
                    />
                  </div>
                </div>

                <button
                  type="button"
                  className="
                    group inline-flex h-[54px]
                    shrink-0 items-center justify-center
                    gap-4 rounded-[14px]
                    bg-bg-primary px-7
                    text-[14px] font-bold text-white
                    shadow-[0_10px_22px_rgba(14,135,39,0.16)]
                    transition-all duration-300
                    hover:-translate-y-0.5
                    hover:bg-bg-hover-primary
                    sm:px-9
                  "
                >
                  <span>Resume Lesson</span>

                  <HiArrowRight
                    className="
                      h-5 w-5
                      transition-transform duration-300
                      group-hover:translate-x-1
                    "
                  />
                </button>
              </div>
            </div>
          </div>
        </article>
      </section>
    </main>
  );
};

export default StudentDashboard;
