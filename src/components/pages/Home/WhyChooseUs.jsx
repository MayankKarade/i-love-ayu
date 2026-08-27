const WhyChooseUs = () => {
  return (
    <section className="w-full px-5 py-12 sm:px-8 sm:py-14 md:px-10 lg:px-16 lg:py-16 xl:px-20">
      {/* Section heading */}
      <div className="flex w-full flex-col items-center justify-center gap-3">
        <h2 className="text-center text-[36px] font-bold text-text-primary sm:text-[42px] lg:text-[48px]">
          Why Choose iLearnAyu
        </h2>

        <p className="max-w-[41rem] text-center text-[16px] leading-7 text-text-primary/70 sm:text-[18px]">
          Experience a transformative approach to Ayurvedic education tailored
          for modern minds.
        </p>
      </div>

      <div
        className="
          mx-auto mt-14 grid w-full 
          grid-cols-1 gap-5
          md:grid-cols-2
          lg:grid-cols-3
        "
      >
        {/* Learn at Your Own Pace */}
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
          <div className="flex h-[56px] w-[56px] items-center justify-center rounded-full">
            <img
              src="/icons/clock.png"
              alt=""
              className="h-full w-full object-cover"
            />
          </div>

          <div className="mt-6">
            <h3 className="text-[24px] font-semibold leading-tight text-text-primary lg:text-[28px]">
              Learn at Your Own Pace
            </h3>

            <p className="mt-4 max-w-[900px] text-[16px] leading-7 text-text-primary/70 lg:text-[17px]">
              Structured, meticulously curated notes covering Samhitas,
              Dravyaguna, and modern scientific correlations. Always updated,
              always accessible.
            </p>
          </div>
        </article>

        {/* Expert Mentorship */}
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
              src="/icons/expert.png"
              alt=""
              className="h-full w-full object-cover"
            />
          </div>

          <div className="mt-6">
            <h3 className="text-[24px] font-semibold leading-tight text-text-primary lg:text-[28px]">
              Expert Mentorship
            </h3>

            <p className="mt-4 text-[16px] leading-7 text-text-primary/90 lg:text-[17px]">
              Get personalized guidance and insights directly from seasoned
              Vaidyas and industry experts.
            </p>
          </div>
        </article>

        {/* Certified Curriculum */}
        <article
          className="
            flex  flex-col justify-start rounded-[26px] border border-bg-primary/10 bg-[#fbfdf9] p-8 shadow-[0_12px_35px_rgba(14,135,39,0.10)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(14,135,39,0.14)]"
        >
          <div className="flex h-[56px] w-[56px] items-center justify-center rounded-full bg-[#f9e9ee]">
            <img
              src="/icons/curriculum.png"
              alt=""
              className="h-full w-full object-contain"
            />
          </div>

          <div className="mt-6">
            <h3 className="text-[24px] font-semibold leading-tight text-text-primary lg:text-[28px]">
              Certified Curriculum
            </h3>

            <p className="mt-4 text-[16px] leading-7 text-text-primary/70 lg:text-[17px]">
              Comprehensive syllabus aligned with NCISM standards to ensure your
              education is recognized and respected.
            </p>
          </div>
        </article>
      </div>
    </section>
  );
};

export default WhyChooseUs;
