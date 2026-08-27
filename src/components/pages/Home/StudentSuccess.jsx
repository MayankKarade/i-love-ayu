const StudentSuccess = () => {
  return (
    <section className="w-full px-5 py-12 sm:px-8 sm:py-14 md:px-10 lg:px-16 lg:py-16 xl:px-20">
      {/* Section heading */}
      <div className="flex w-full flex-col items-center justify-center gap-3">
        <h2 className="text-center text-[36px] font-bold text-text-primary sm:text-[42px] lg:text-[48px]">
          Student Success
        </h2>

        <p className="max-w-[41rem] text-center text-[16px] leading-7 text-text-primary/70 sm:text-[18px]">
          Join thousands of aspirants who have transformed their practice
          through our platform.
        </p>
      </div>

      <div
        className="
          mx-auto mt-14 grid w-full 
          grid-cols-1 gap-3
          md:grid-cols-2
          lg:grid-cols-3
        "
      >
        <article
          className=" relative
            flex  flex-col justify-start
            rounded-[26px] border border-bg-primary/10
            bg-[#fbfdf9] p-8
            shadow-[0_12px_35px_rgba(14,135,39,0.10)]
            transition-all duration-300
            hover:-translate-y-1
            hover:shadow-[0_16px_40px_rgba(14,135,39,0.14)]
          "
        >
          {/* Quote image */}
          <img
            src="/icons/quotes.png"
            alt=""
            className=" absolute right-7 top-7 h-[18px] w-[25.5px] object-contain "
          />
          <div className="flex justify-start items-center gap-4">
            <div className="flex h-[48px] w-[48px] items-center justify-center rounded-full">
              <img
                src="/icons/digital-notes.png"
                alt=""
                className="h-full w-full object-cover"
              />
            </div>
            <div>
              <h6 className="text-text-primary text-sm font-semibold">
                Karan V.
              </h6>
              <p className="text-xs text-text-secondary font-medium">
                BAMS 3rd Year
              </p>
            </div>
          </div>

          <p className=" italic mt-[23px] text-[16px] leading-[25.6px]  text-text-secondary">
            "iLearnAyu completely changed how I study Samhitas. The digital
            notes are incredibly structured and easy to digest."
          </p>
        </article>
        <article
          className=" relative
            flex  flex-col justify-start
            rounded-[26px] border border-bg-primary/10
            bg-[#fbfdf9] p-8
            shadow-[0_12px_35px_rgba(14,135,39,0.10)]
            transition-all duration-300
            hover:-translate-y-1
            hover:shadow-[0_16px_40px_rgba(14,135,39,0.14)]
          "
        >
          {/* Quote image */}
          <img
            src="/icons/quotes.png"
            alt=""
            className=" absolute right-7 top-7 h-[18px] w-[25.5px] object-contain "
          />
          <div className="flex justify-start items-center gap-4">
            <div className="flex h-[48px] w-[48px] items-center justify-center rounded-full">
              <img
                src="/icons/digital-notes.png"
                alt=""
                className="h-full w-full object-cover"
              />
            </div>
            <div>
              <h6 className="text-text-primary text-sm font-semibold">
                Karan V.
              </h6>
              <p className="text-xs text-text-secondary font-medium">
                BAMS 3rd Year
              </p>
            </div>
          </div>

          <p className=" italic mt-[23px] text-[16px] leading-[25.6px]  text-text-secondary">
            "iLearnAyu completely changed how I study Samhitas. The digital
            notes are incredibly structured and easy to digest."
          </p>
        </article>
        <article
          className=" relative
            flex  flex-col justify-start
            rounded-[26px] border border-bg-primary/10
            bg-[#fbfdf9] p-8
            shadow-[0_12px_35px_rgba(14,135,39,0.10)]
            transition-all duration-300
            hover:-translate-y-1
            hover:shadow-[0_16px_40px_rgba(14,135,39,0.14)]
          "
        >
          {/* Quote image */}
          <img
            src="/icons/quotes.png"
            alt=""
            className=" absolute right-7 top-7 h-[18px] w-[25.5px] object-contain "
          />
          <div className="flex justify-start items-center gap-4">
            <div className="flex h-[48px] w-[48px] items-center justify-center rounded-full">
              <img
                src="/icons/digital-notes.png"
                alt=""
                className="h-full w-full object-cover"
              />
            </div>
            <div>
              <h6 className="text-text-primary text-sm font-semibold">
                Karan V.
              </h6>
              <p className="text-xs text-text-secondary font-medium">
                BAMS 3rd Year
              </p>
            </div>
          </div>

          <p className=" italic mt-[23px] text-[16px] leading-[25.6px]  text-text-secondary">
            "iLearnAyu completely changed how I study Samhitas. The digital
            notes are incredibly structured and easy to digest."
          </p>
        </article>
      </div>
    </section>
  );
};

export default StudentSuccess;
