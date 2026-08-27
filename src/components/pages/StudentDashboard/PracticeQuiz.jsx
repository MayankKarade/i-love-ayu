import { useEffect, useState } from "react";
import { useNavigate } from "react-router";

import { FaCircleCheck } from "react-icons/fa6";
import { HiArrowRight } from "react-icons/hi";
import {
  MdOutlineRestartAlt,
  MdTimer,
  MdWorkspacePremium,
} from "react-icons/md";

const quizQuestions = [
  {
    id: 1,
    module: "Module 2: Fundamental Principles",
    question:
      "Which of the following physical characteristics is most commonly associated with a dominant Pitta constitution?",
    correctAnswer: "B",
    options: [
      {
        id: "A",
        text: "Dry, rough skin with a slender, delicate frame and prominent joints.",
      },
      {
        id: "B",
        text: "Warm, sensitive skin with a medium, athletic build and good muscle tone.",
      },
      {
        id: "C",
        text: "Cool, thick skin with a solid, heavy build and strong endurance.",
      },
      {
        id: "D",
        text: "Fluctuating body temperature with an unpredictable, varying physique.",
      },
    ],
  },
  {
    id: 2,
    module: "Module 2: Fundamental Principles",
    question: "Which two elements primarily form the Pitta dosha?",
    correctAnswer: "C",
    options: [
      {
        id: "A",
        text: "Air and ether.",
      },
      {
        id: "B",
        text: "Earth and water.",
      },
      {
        id: "C",
        text: "Fire and water.",
      },
      {
        id: "D",
        text: "Earth and fire.",
      },
    ],
  },
  {
    id: 3,
    module: "Module 2: Fundamental Principles",
    question: "Which quality is most strongly associated with Vata dosha?",
    correctAnswer: "A",
    options: [
      {
        id: "A",
        text: "Light, dry, mobile and cold.",
      },
      {
        id: "B",
        text: "Heavy, oily, stable and cool.",
      },
      {
        id: "C",
        text: "Hot, sharp, oily and spreading.",
      },
      {
        id: "D",
        text: "Dense, slow, smooth and warm.",
      },
    ],
  },
  {
    id: 4,
    module: "Module 2: Fundamental Principles",
    question: "What is the primary function of Agni in Ayurveda?",
    correctAnswer: "B",
    options: [
      {
        id: "A",
        text: "Controlling physical movement.",
      },
      {
        id: "B",
        text: "Digesting and transforming food and experiences.",
      },
      {
        id: "C",
        text: "Providing structural stability.",
      },
      {
        id: "D",
        text: "Maintaining moisture in the body.",
      },
    ],
  },
  {
    id: 5,
    module: "Module 2: Fundamental Principles",
    question: "Which characteristic is commonly associated with Kapha dosha?",
    correctAnswer: "D",
    options: [
      {
        id: "A",
        text: "Quick movement and variable energy.",
      },
      {
        id: "B",
        text: "Sharp intellect and intense appetite.",
      },
      {
        id: "C",
        text: "Dry skin and light body structure.",
      },
      {
        id: "D",
        text: "Strength, stability and strong endurance.",
      },
    ],
  },
  {
    id: 6,
    module: "Module 2: Fundamental Principles",
    question: "What does the term Prakriti describe in Ayurveda?",
    correctAnswer: "A",
    options: [
      {
        id: "A",
        text: "An individual's natural constitutional balance.",
      },
      {
        id: "B",
        text: "A temporary imbalance caused by disease.",
      },
      {
        id: "C",
        text: "A specific Ayurvedic medicine.",
      },
      {
        id: "D",
        text: "The daily digestive cycle.",
      },
    ],
  },
  {
    id: 7,
    module: "Module 2: Fundamental Principles",
    question: "Which dosha is primarily responsible for movement in the body?",
    correctAnswer: "C",
    options: [
      {
        id: "A",
        text: "Pitta.",
      },
      {
        id: "B",
        text: "Kapha.",
      },
      {
        id: "C",
        text: "Vata.",
      },
      {
        id: "D",
        text: "Agni.",
      },
    ],
  },
  {
    id: 8,
    module: "Module 2: Fundamental Principles",
    question: "Which daily routine is generally helpful for balancing Vata?",
    correctAnswer: "B",
    options: [
      {
        id: "A",
        text: "Skipping meals and changing sleep schedules.",
      },
      {
        id: "B",
        text: "Following a warm, nourishing and consistent routine.",
      },
      {
        id: "C",
        text: "Eating only cold and dry foods.",
      },
      {
        id: "D",
        text: "Increasing physical and mental stimulation.",
      },
    ],
  },
  {
    id: 9,
    module: "Module 2: Fundamental Principles",
    question: "Which taste is commonly used to help balance excess Pitta?",
    correctAnswer: "D",
    options: [
      {
        id: "A",
        text: "Sour.",
      },
      {
        id: "B",
        text: "Salty.",
      },
      {
        id: "C",
        text: "Pungent.",
      },
      {
        id: "D",
        text: "Sweet.",
      },
    ],
  },
  {
    id: 10,
    module: "Module 2: Fundamental Principles",
    question: "What is the central goal of Ayurvedic lifestyle practices?",
    correctAnswer: "C",
    options: [
      {
        id: "A",
        text: "To follow the same routine for every constitution.",
      },
      {
        id: "B",
        text: "To completely eliminate all three doshas.",
      },
      {
        id: "C",
        text: "To maintain individual balance and support overall well-being.",
      },
      {
        id: "D",
        text: "To focus only on physical symptoms.",
      },
    ],
  },
];

const PracticeQuiz = () => {
  const navigate = useNavigate();

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [confirmedAnswer, setConfirmedAnswer] = useState("");
  const [score, setScore] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);
  const [animatedProgress, setAnimatedProgress] = useState(0);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  const currentQuestion = quizQuestions[currentQuestionIndex];
  const totalQuestions = quizQuestions.length;
  const currentQuestionNumber = currentQuestionIndex + 1;
  const progress = (currentQuestionNumber / totalQuestions) * 100;

  // Progress-bar animation
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setAnimatedProgress(progress);
    }, 100);

    return () => window.clearTimeout(timer);
  }, [progress]);

  // Quiz timer
  useEffect(() => {
    if (isCompleted) return undefined;

    const timer = window.setInterval(() => {
      setElapsedSeconds((currentSeconds) => currentSeconds + 1);
    }, 1000);

    return () => window.clearInterval(timer);
  }, [isCompleted]);

  const handleOptionSelect = (optionId) => {
    if (confirmedAnswer) return;

    setSelectedAnswer(optionId);
  };

  const handleConfirmAnswer = () => {
    if (!selectedAnswer) return;

    // First click: confirm selected answer
    if (!confirmedAnswer) {
      setConfirmedAnswer(selectedAnswer);

      if (selectedAnswer === currentQuestion.correctAnswer) {
        setScore((currentScore) => currentScore + 1);
      }

      return;
    }

    // Second click: next question or result
    const isLastQuestion = currentQuestionIndex === totalQuestions - 1;

    if (isLastQuestion) {
      setIsCompleted(true);
      return;
    }

    setCurrentQuestionIndex((currentIndex) => currentIndex + 1);
    setSelectedAnswer("");
    setConfirmedAnswer("");
  };

  const handleRestartQuiz = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswer("");
    setConfirmedAnswer("");
    setScore(0);
    setIsCompleted(false);
    setAnimatedProgress(0);
    setElapsedSeconds(0);
  };

  const getOptionStyles = (optionId) => {
    const isSelected = selectedAnswer === optionId;
    const isCorrect = currentQuestion.correctAnswer === optionId;
    const isConfirmed = Boolean(confirmedAnswer);

    const isIncorrectSelection = isConfirmed && isSelected && !isCorrect;

    if (isConfirmed && isCorrect) {
      return {
        container:
          "border-bg-primary bg-white shadow-[0_9px_20px_rgba(14,135,39,0.15)]",
        circle: "border-bg-primary bg-bg-primary text-white",
      };
    }

    if (isIncorrectSelection) {
      return {
        container: "border-red-500 bg-red-50",
        circle: "border-red-500 bg-red-500 text-white",
      };
    }

    if (isSelected) {
      return {
        container:
          "border-bg-primary bg-white shadow-[0_9px_20px_rgba(14,135,39,0.14)]",
        circle: "border-bg-primary bg-bg-primary text-white",
      };
    }

    return {
      container:
        "border-bg-third/70 bg-white hover:border-bg-primary/60 hover:shadow-[0_7px_18px_rgba(14,135,39,0.08)]",
      circle:
        "border-bg-third text-text-secondary group-hover:border-bg-primary/60",
    };
  };

  // Final scoreboard
  if (isCompleted) {
    const percentage = Math.round((score / totalQuestions) * 100);

    const minutesTaken = Math.floor(elapsedSeconds / 60);
    const secondsTaken = elapsedSeconds % 60;

    const formattedTime =
      minutesTaken > 0
        ? `${minutesTaken}m ${secondsTaken}s`
        : `${secondsTaken}s`;

    const getResultContent = () => {
      if (percentage >= 85) {
        return {
          heading: "Excellent Work!",
          description:
            "You have demonstrated a strong understanding of Tridosha principles. Keep up the great progress on your Ayurvedic journey.",
        };
      }

      if (percentage >= 60) {
        return {
          heading: "Great Progress!",
          description:
            "You have built a good understanding of the fundamental principles. Review a few topics and continue strengthening your knowledge.",
        };
      }

      return {
        heading: "Keep Learning!",
        description:
          "You are making progress. Review the module once more and retake the quiz to strengthen your understanding.",
      };
    };

    const resultContent = getResultContent();

    return (
      <main className="flex min-h-full w-full items-center justify-center px-6 py-12">
        <section className="relative overflow-hidden scoreboard-enter w-full max-w-[680px]  rounded-[24px]  bg-white px-8 py-12 text-center shadow-[0_15px_40px_rgba(14,135,39,0.10)] sm:px-12">
          <div className="absolute -top-28 -right-28 w-[256px] h-[256px] rounded-full bg-sidebar-button/20 blur-lg" />
          <div className="absolute -bottom-28 -left-28 w-[256px] h-[256px] rounded-full bg-bg-primary/10 blur-lg" />

          {/* Award icon */}
          <div className=" award-enter mx-auto flex h-[90px] w-[96px] items-center justify-center rounded-full bg-sidebar-button text-text-forth ">
            <MdWorkspacePremium className="h-12 w-8" />
          </div>

          {/* Result percentage */}
          <p className="mt-7 text-[48px] font-bold leading-none text-text-primary">
            {percentage}%
          </p>

          <h1 className="mt-4 text-[24px] font-semibold text-text-forth">
            {resultContent.heading}
          </h1>

          <p className=" mx-auto mt-[15px] max-w-[510px] text-[18px] leading-[29px] text-text-secondary">
            {resultContent.description}
          </p>

          {/* Score details */}
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {/* Correct answers */}
            <div
              className="
                score-card-enter
                flex min-h-[140px] flex-col
                items-center justify-center
                rounded-[12px]
                border border-bg-third/30
                bg-bg-base
              "
            >
              <FaCircleCheck className="h-5 w-5 text-text-forth" />

              <p className="mt-3 text-[30px] font-bold leading-none text-text-primary">
                {score}/{totalQuestions}
              </p>

              <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-text-secondary">
                Correct Answers
              </p>
            </div>

            {/* Time taken */}
            <div
              className="
                score-card-enter score-card-delay
                flex min-h-[140px] flex-col
                items-center justify-center
                rounded-[12px]
                border border-bg-third/30
                bg-bg-base
              "
            >
              <MdTimer className="h-6 w-6 text-text-forth" />

              <p className="mt-3 text-[30px] font-bold leading-none text-text-primary">
                {formattedTime}
              </p>

              <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-text-secondary">
                Time Taken
              </p>
            </div>
          </div>

          {/* Result buttons */}
          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <button
              type="button"
              onClick={() => navigate("/student/courses")}
              className="
                group inline-flex min-h-[48px]
                items-center justify-center gap-3
                rounded-[12px]
                bg-bg-primary px-8
                text-sm font-bold text-white
                outline-none
                transition-all duration-300
                hover:-translate-y-0.5
                hover:bg-bg-hover-primary
                focus-visible:ring-2
                focus-visible:ring-bg-primary/30
              "
            >
              <span>Back to Course</span>

              <HiArrowRight
                className="
                  h-5 w-5
                  transition-transform duration-300
                  group-hover:translate-x-1
                "
              />
            </button>

            <button
              type="button"
              onClick={handleRestartQuiz}
              className="
                group inline-flex min-h-[48px]
                items-center justify-center gap-3
                rounded-[12px]
                border-2 border-bg-primary
                bg-white px-8
                text-sm font-bold text-text-forth
                outline-none
                transition-all duration-300
                hover:-translate-y-0.5
                hover:bg-success-subtle/40
                focus-visible:ring-2
                focus-visible:ring-bg-primary/30
              "
            >
              <MdOutlineRestartAlt
                className="
                  h-5 w-5
                  transition-transform duration-500
                  group-hover:-rotate-180
                "
              />

              <span>Retake Quiz</span>
            </button>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="w-full px-6 py-12 sm:px-10 lg:px-20">
      <section className="mx-auto w-full max-w-[1300px]">
        {/* Quiz heading */}
        <div className="flex items-end justify-between gap-4">
          <div>
            <h1 className="text-[32px] font-bold leading-tight text-text-primary">
              Tridosha Theory
            </h1>

            <p className="mt-[7px] text-[16px] text-text-secondary">
              {currentQuestion.module}
            </p>
          </div>

          <p className="shrink-0 text-[14px] font-bold text-text-forth">
            Question {currentQuestionNumber} of {totalQuestions}
          </p>
        </div>

        {/* Progress bar */}
        <div
          className="
            mb-12 mt-[16px] h-[12px]
            w-full overflow-hidden
            rounded-full bg-bg-third/40
          "
          role="progressbar"
          aria-label="Quiz progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress)}
        >
          <div
            className="
              h-full rounded-full bg-bg-primary
              transition-[width] duration-700 ease-out
            "
            style={{
              width: `${animatedProgress}%`,
            }}
          />
        </div>

        {/* Question */}
        <h2 className="text-[24px] font-semibold leading-[1.45] text-text-primary">
          {currentQuestion.question}
        </h2>

        {/* Answer options */}
        <div className="mt-10 flex flex-col gap-4">
          {currentQuestion.options.map((option) => {
            const styles = getOptionStyles(option.id);

            const showCorrectIcon =
              confirmedAnswer && option.id === currentQuestion.correctAnswer;

            return (
              <button
                key={option.id}
                type="button"
                onClick={() => handleOptionSelect(option.id)}
                disabled={Boolean(confirmedAnswer)}
                className={`
                  group flex min-h-[112px] w-full
                  items-center gap-6
                  rounded-[24px] border-2
                  px-6 py-6 text-left
                  outline-none
                  transition-all duration-300
                  focus-visible:ring-2
                  focus-visible:ring-bg-primary/30
                  disabled:cursor-default
                  ${styles.container}
                `}
              >
                <span
                  className={`
                    flex h-8 w-8 shrink-0
                    items-center justify-center
                    rounded-full border-2
                    text-xs font-bold
                    transition-all duration-300
                    ${styles.circle}
                  `}
                >
                  {option.id}
                </span>

                <span className="flex-1 text-[18px] font-medium leading-[28.8px] text-text-primary">
                  {option.text}
                </span>

                {showCorrectIcon && (
                  <FaCircleCheck className="quiz-check h-5 w-5 shrink-0 text-text-forth" />
                )}
              </button>
            );
          })}
        </div>

        {/* Answer feedback */}
        {confirmedAnswer && (
          <div
            className={`
              quiz-feedback
              mt-6 rounded-[12px]
              px-5 py-4
              text-sm font-semibold
              ${
                confirmedAnswer === currentQuestion.correctAnswer
                  ? "bg-success-subtle text-text-forth"
                  : "bg-red-50 text-red-600"
              }
            `}
          >
            {confirmedAnswer === currentQuestion.correctAnswer
              ? "Correct answer!"
              : `Incorrect. The correct answer is ${currentQuestion.correctAnswer}.`}
          </div>
        )}

        {/* Confirm and next button */}
        <div
          className="
            mt-12 flex justify-end
            border-t-2 border-bg-third/40
            pt-8
          "
        >
          <button
            type="button"
            onClick={handleConfirmAnswer}
            disabled={!selectedAnswer}
            className="
              group inline-flex min-h-[58px]
              items-center justify-center gap-4
              rounded-[12px]
              bg-bg-primary px-9
              text-[14px] font-bold text-white
              shadow-[0_10px_24px_rgba(14,135,39,0.18)]
              outline-none
              transition-all duration-300
              hover:-translate-y-0.5
              hover:bg-bg-hover-primary
              focus-visible:ring-2
              focus-visible:ring-bg-primary/30
              disabled:cursor-not-allowed
              disabled:opacity-50
              disabled:hover:translate-y-0
            "
          >
            <span>
              {confirmedAnswer
                ? currentQuestionIndex === totalQuestions - 1
                  ? "View Result"
                  : "Next Question"
                : "Confirm Answer"}
            </span>

            <HiArrowRight
              className="
                h-5 w-5
                transition-transform duration-300
                group-hover:translate-x-1
              "
            />
          </button>
        </div>
      </section>
    </main>
  );
};

export default PracticeQuiz;
