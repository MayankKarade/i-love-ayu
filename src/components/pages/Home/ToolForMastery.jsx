const ToolForMastery = () => {
  return (
    <section className="w-full px-5 py-12 sm:px-8 sm:py-14 md:px-10 lg:px-16 lg:py-20 xl:px-20">
      {/* Section heading */}
      <div className="flex w-full flex-col items-center justify-center gap-3">
        <h2 className="text-center text-[36px] font-bold text-text-primary sm:text-[42px] lg:text-[48px]">
          Tools for Mastery
        </h2>

        <p className="max-w-[41rem] text-center text-[16px] leading-7 text-text-primary/70 sm:text-[18px]">
          Everything you need to excel in your Ayurvedic journey, meticulously
          designed for clarity and focus.
        </p>
      </div>

      {/* Learning Features Grid */}
      <div
        className="
          mx-auto mt-14 grid w-full 
          grid-cols-1 gap-5
          md:grid-cols-2
          lg:grid-cols-3
        "
      >
        {/* Comprehensive Digital Notes */}
        <article
          className="
            flex  flex-col justify-start
            rounded-[26px] border border-bg-primary/10
            bg-[#fbfdf9] p-8
            shadow-[0_12px_35px_rgba(14,135,39,0.10)]
            transition-all duration-300
            hover:-translate-y-1
            hover:shadow-[0_16px_40px_rgba(14,135,39,0.14)]
            md:col-span-2 
          "
        >
          <div className="flex h-[56px] w-[56px] items-center justify-center rounded-full">
            <img
              src="/icons/digital-notes.png"
              alt=""
              className="h-full w-full object-cover"
            />
          </div>

          <div className="mt-6">
            <h3 className="text-[24px] font-semibold leading-tight text-text-primary lg:text-[28px]">
              Comprehensive Digital Notes
            </h3>

            <p className="mt-4 max-w-[900px] text-[16px] leading-7 text-text-primary/70 lg:text-[17px]">
              Structured, meticulously curated notes covering Samhitas,
              Dravyaguna, and modern scientific correlations. Always updated,
              always accessible.
            </p>
          </div>
        </article>

        {/* Video Lectures */}
        <article
          className="
            flex  flex-col justify-start
            rounded-[26px] border border-bg-primary/10
            bg-[#fbfdf9] p-8
            shadow-[0_12px_35px_rgba(14,135,39,0.10)]
            transition-all duration-300
            hover:-translate-y-1
            hover:shadow-[0_16px_40px_rgba(14,135,39,0.14)]
            
          "
        >
          <div className="flex h-[56px] w-[56px] items-center justify-center rounded-full bg-[#dcffd1]">
            <img
              src="/icons/video-lectures.png"
              alt=""
              className="h-full w-full object-cover"
            />
          </div>

          <div className="mt-6">
            <h3 className="text-[24px] font-semibold leading-tight text-text-primary lg:text-[28px]">
              Video Lectures
            </h3>

            <p className="mt-4 text-[16px] leading-7 text-text-primary/90 lg:text-[17px]">
              High-definition lectures by renowned Vaidyas.
            </p>
          </div>
        </article>

        {/* Interactive MCQs */}
        <article
          className="
            flex  flex-col justify-start
            rounded-[26px] border border-bg-primary/10
            bg-[#fbfdf9] p-8
            shadow-[0_12px_35px_rgba(14,135,39,0.10)]
            transition-all duration-300
            hover:-translate-y-1
            hover:shadow-[0_16px_40px_rgba(14,135,39,0.14)]
            
          "
        >
          <div className="flex h-[56px] w-[56px] items-center justify-center rounded-full bg-[#f9e9ee]">
            <img
              src="/icons/interactive-mcq.png"
              alt=""
              className="h-full w-full object-contain"
            />
          </div>

          <div className="mt-6">
            <h3 className="text-[24px] font-semibold leading-tight text-text-primary lg:text-[28px]">
              Interactive MCQs
            </h3>

            <p className="mt-4 text-[16px] leading-7 text-text-primary/70 lg:text-[17px]">
              Test your knowledge with AI-driven quizzes.
            </p>
          </div>
        </article>

        {/* Progress Tracking */}
        <article
          className="
            flex  flex-col justify-start
            rounded-[26px] border border-bg-primary/10
            bg-[#fbfdf9] p-8
            shadow-[0_12px_35px_rgba(14,135,39,0.10)]
            transition-all duration-300
            hover:-translate-y-1
            hover:shadow-[0_16px_40px_rgba(14,135,39,0.14)]
            
          "
        >
          <div className="flex h-[56px] w-[56px] items-center justify-center rounded-full bg-bg-primary/10">
            <img
              src="/icons/progress-tracking.png"
              alt=""
              className="h-full w-full object-contain"
            />
          </div>

          <div className="mt-6">
            <h3 className="text-[24px] font-semibold leading-tight text-text-primary lg:text-[28px]">
              Progress Tracking
            </h3>

            <p className="mt-4 text-[16px] leading-7 text-text-primary/70 lg:text-[17px]">
              Visualize your growth and learning milestones.
            </p>
          </div>
        </article>

        {/* E-Book Library */}
        <article className=" relative  overflow-hidden rounded-[26px] border border-bg-primary/10 bg-[#fbfdf9] p-8 shadow-[0_12px_35px_rgba(14,135,39,0.10)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(14,135,39,0.14)] md:col-span-2 lg:col-span-2  ">
          <div className="grid h-full  grid-cols-1 items-center gap-3 sm:gap-0  sm:grid-cols-[1fr_0.5fr] ">
            <div className="flex h-full flex-col justify-start">
              <div className="flex h-[56px] w-[56px] items-center justify-center rounded-full bg-[#e4eadf]">
                <img
                  src="/icons/e-book-library.png"
                  alt=""
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="mt-6">
                <h3 className="text-[24px] font-semibold leading-tight text-text-primary lg:text-[28px]">
                  E-Book Library
                </h3>

                <p className="mt-4 max-w-[570px] text-[16px] leading-7 text-text-primary/70 lg:text-[17px]">
                  Access hundreds of rare manuscripts and modern texts
                  instantly.
                </p>
              </div>
            </div>

            {/* Library main image */}
            <div className="flex items-center justify-center">
              <img
                src="/images/home/e-library.png"
                alt="E-book library available on multiple devices"
                className="h-full w-full sm:w-[192px] rounded-[18px] object-cover sm:h-[174px]"
              />
            </div>
          </div>
        </article>
      </div>
    </section>
  );
};

export default ToolForMastery;
