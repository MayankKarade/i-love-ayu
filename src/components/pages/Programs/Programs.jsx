import {
  MdMenuBook,
  MdOutlineArrowForward,
  MdOutlineSchool,
  MdOutlineWorkspacePremium,
} from "react-icons/md";

const Programs = () => {
  return (
    <main
      className="
        flex w-full flex-col items-center justify-center
        py-8
        sm:py-10
      "
    >
      {/* Page heading */}
      <div
        className="
          flex w-full flex-col
          items-center justify-center
          gap-4 px-5 text-center
          sm:gap-5 sm:px-8
          lg:gap-6 lg:px-0
        "
      >
        <h1
          className="
            text-[36px] font-extrabold
            leading-[43px] text-text-primary
            sm:text-[48px] sm:leading-[56px]
            lg:text-[64px] lg:leading-[70px]
          "
        >
          Select Your Pathway
        </h1>

        <p
          className="
            max-w-[650px]
            text-[15px] leading-6 text-text-primary
            sm:text-[17px] sm:leading-7
            lg:max-w-none lg:text-lg
          "
        >
          Choose your program and professional year to tailor your educational
          sanctuary.
        </p>
      </div>

      {/* Main page content */}
      <div
        className="
          flex w-full flex-col
          gap-10 px-4 py-10
          sm:gap-12 sm:px-8 sm:py-12
          lg:gap-16 lg:px-20 lg:py-16
        "
      >
        <div
          className="
            grid w-full grid-cols-1
            gap-10
            lg:grid-cols-[4fr_6fr] lg:gap-8
          "
        >
          {/* Program selection */}
          <section className="flex w-full flex-col gap-6 sm:gap-8">
            <div className="w-full border-b-[1.5px] border-bg-third/30 pb-4">
              <h2 className="text-[24px] font-semibold leading-[33.6px] text-text-primary">
                1. Program
              </h2>
            </div>

            <div className="flex flex-col gap-4">
              {/* BAMS */}
              <button
                type="button"
                className="
                  relative flex w-full gap-4
                  overflow-hidden rounded-3xl
                  border border-bg-forth
                  bg-white p-5 text-left
                  sm:p-6
                "
              >
                <div className="shrink-0">
                  <div className="rounded-xl bg-bg-forth/10 p-3">
                    <MdMenuBook className="h-[22px] w-[22px] text-text-forth" />
                  </div>
                </div>

                <div className="relative z-10 flex min-w-0 flex-col">
                  <h3 className="text-[21px] font-semibold text-text-forth sm:text-2xl">
                    BAMS
                  </h3>

                  <p
                    className="
                      w-full pt-1
                      text-[14px] leading-[23px]
                      text-text-secondary
                      sm:text-[16px] sm:leading-[25.6px]
                      lg:w-[80%]
                    "
                  >
                    Bachelor of Ayurvedic Medicine and Surgery. Comprehensive
                    foundational degree.
                  </p>
                </div>

                <div
                  className="
                    absolute right-4 top-4
                    h-[87.5px] w-[75px]
                  "
                >
                  <img
                    src="/icons/Flower.png"
                    alt=""
                    aria-hidden="true"
                    className="h-full w-full object-cover opacity-10"
                  />
                </div>
              </button>

              {/* Post Graduate */}
              <button
                type="button"
                className="
                  relative flex w-full gap-4
                  rounded-3xl border border-bg-forth
                  bg-white p-5 text-left
                  sm:p-6
                "
              >
                <div className="shrink-0">
                  <div className="rounded-xl bg-bg-forth/10 p-3">
                    <MdOutlineSchool className="h-[22px] w-[22px] text-text-forth" />
                  </div>
                </div>

                <div className="flex min-w-0 flex-col">
                  <h3 className="text-[21px] font-semibold text-text-forth sm:text-2xl">
                    Post Graduate
                  </h3>

                  <p
                    className="
                      w-full pt-1
                      text-[14px] leading-[23px]
                      text-text-secondary
                      sm:text-[16px] sm:leading-[25.6px]
                      lg:w-[80%]
                    "
                  >
                    MD/MS programs for advanced specialization.
                  </p>
                </div>
              </button>

              {/* Certificate */}
              <button
                type="button"
                className="
                  relative flex w-full gap-4
                  rounded-3xl border border-bg-forth
                  bg-white p-5 text-left
                  sm:p-6
                "
              >
                <div className="shrink-0">
                  <div className="rounded-xl bg-bg-forth/10 p-3">
                    <MdOutlineWorkspacePremium className="h-[22px] w-[22px] text-text-forth" />
                  </div>
                </div>

                <div className="flex min-w-0 flex-col">
                  <h3 className="text-[21px] font-semibold text-text-forth sm:text-2xl">
                    Certificate
                  </h3>

                  <p
                    className="
                      w-full pt-1
                      text-[14px] leading-[23px]
                      text-text-secondary
                      sm:text-[16px] sm:leading-[25.6px]
                      lg:w-[80%]
                    "
                  >
                    Short-term focused clinical and theoretical courses.
                  </p>
                </div>
              </button>
            </div>
          </section>

          {/* Professional year selection */}
          <section className="flex w-full flex-col gap-6 sm:gap-8">
            <div className="w-full border-b-[1.5px] border-bg-third/30 pb-4">
              <h2 className="text-[24px] font-semibold leading-[33.6px] text-text-primary">
                2. Professional Year
              </h2>
            </div>

            <div
              className="
                grid w-full grid-cols-1
                gap-4
                sm:grid-cols-2
              "
            >
              {/* First Year */}
              <button
                type="button"
                className="
                  col-span-1 w-full rounded-[24px]
                  border-[1.5px] border-bg-third
                  bg-white p-5 text-left
                  sm:p-6
                "
              >
                <div className="flex w-full flex-row items-center justify-between">
                  <p className="rounded-full bg-bg-input px-3 py-[3px] text-xs font-medium">
                    Foundations
                  </p>

                  <MdOutlineArrowForward className="h-5 w-5 text-placeholder" />
                </div>

                <div className="flex flex-col py-4">
                  <h3 className="text-[21px] font-semibold text-text-primary sm:text-2xl">
                    First Year
                  </h3>

                  <p className="pt-2 text-[14px] leading-[23px] text-text-secondary sm:text-[16px] sm:leading-[25.6px]">
                    Anatomy, Physiology, and Ayurvedic Principles.
                  </p>
                </div>

                <div className="flex flex-row items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-bg-input">
                    <span className="text-[12px] font-bold text-text-forth">
                      5
                    </span>
                  </div>

                  <p className="text-[14px] text-text-secondary">Subjects</p>
                </div>
              </button>

              {/* Second Year */}
              <button
                type="button"
                className="
                  col-span-1 w-full rounded-[24px]
                  border-[1.5px] border-bg-third
                  bg-white p-5 text-left
                  sm:p-6
                "
              >
                <div className="flex w-full flex-row items-center justify-between">
                  <p className="rounded-full bg-bg-input px-3 py-[3px] text-xs font-medium">
                    Core Studies
                  </p>

                  <MdOutlineArrowForward className="h-5 w-5 text-placeholder" />
                </div>

                <div className="flex flex-col py-4">
                  <h3 className="text-[21px] font-semibold text-text-primary sm:text-2xl">
                    Second Year
                  </h3>

                  <p className="pt-2 text-[14px] leading-[23px] text-text-secondary sm:text-[16px] sm:leading-[25.6px]">
                    Pathology, Pharmacology, and classical Ayurvedic texts.
                  </p>
                </div>

                <div className="flex flex-row items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-bg-input">
                    <span className="text-[12px] font-bold text-text-forth">
                      6
                    </span>
                  </div>

                  <p className="text-[14px] text-text-secondary">Subjects</p>
                </div>
              </button>

              {/* Third Year */}
              <button
                type="button"
                className="
                  col-span-1 w-full rounded-[24px]
                  border-[1.5px] border-bg-third
                  bg-white p-5 text-left
                  sm:p-6
                "
              >
                <div className="flex w-full flex-row items-center justify-between">
                  <p className="rounded-full bg-bg-input px-3 py-[3px] text-xs font-medium">
                    Clinical Studies
                  </p>

                  <MdOutlineArrowForward className="h-5 w-5 text-placeholder" />
                </div>

                <div className="flex flex-col py-4">
                  <h3 className="text-[21px] font-semibold text-text-primary sm:text-2xl">
                    Third Year
                  </h3>

                  <p className="pt-2 text-[14px] leading-[23px] text-text-secondary sm:text-[16px] sm:leading-[25.6px]">
                    Clinical diagnosis, medicine, and patient care principles.
                  </p>
                </div>

                <div className="flex flex-row items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-bg-input">
                    <span className="text-[12px] font-bold text-text-forth">
                      7
                    </span>
                  </div>

                  <p className="text-[14px] text-text-secondary">Subjects</p>
                </div>
              </button>

              {/* Final Year */}
              <button
                type="button"
                className="
                  col-span-1 w-full rounded-[24px]
                  border-[1.5px] border-bg-third
                  bg-white p-5 text-left
                  sm:p-6
                "
              >
                <div className="flex w-full flex-row items-center justify-between">
                  <p className="rounded-full bg-bg-input px-3 py-[3px] text-xs font-medium">
                    Advanced Studies
                  </p>

                  <MdOutlineArrowForward className="h-5 w-5 text-placeholder" />
                </div>

                <div className="flex flex-col py-4">
                  <h3 className="text-[21px] font-semibold text-text-primary sm:text-2xl">
                    Final Year
                  </h3>

                  <p className="pt-2 text-[14px] leading-[23px] text-text-secondary sm:text-[16px] sm:leading-[25.6px]">
                    Advanced clinical practice and specialized treatments.
                  </p>
                </div>

                <div className="flex flex-row items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-bg-input">
                    <span className="text-[12px] font-bold text-text-forth">
                      8
                    </span>
                  </div>

                  <p className="text-[14px] text-text-secondary">Subjects</p>
                </div>
              </button>
            </div>
          </section>
        </div>

        {/* Selected pathway footer */}
        <div
          className="
            flex w-full flex-col
            items-stretch justify-between
            gap-5 rounded-[24px]
            border-[1.5px] border-bg-third/30
            bg-bg-muted p-5
            sm:flex-row sm:items-center sm:p-6
          "
        >
          <div className="flex min-w-0 flex-col p-1">
            <p className="text-xs font-medium text-text-secondary">
              SELECTED PATHWAY
            </p>

            <h2
              className="
                text-[20px] leading-[30px]
                text-text-secondary
                sm:text-[24px] sm:leading-[33.6px]
              "
            >
              <span className="font-semibold text-text-primary">BAMS</span> /
              Select Year
            </h2>
          </div>

          <button
            type="button"
            className="
              w-full rounded-xl
              bg-bg-forth px-6 py-3
              text-[15px] leading-[24px] text-white
              sm:w-auto sm:px-8 sm:text-[16px]
            "
          >
            Continue to Dashboard
          </button>
        </div>
      </div>
    </main>
  );
};

export default Programs;
