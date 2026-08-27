const LearnFromMasters = () => {
  return (
    <section className="w-full px-5 py-12 sm:px-8 sm:py-14 md:px-10 lg:px-16 lg:py-20 xl:px-20 bg-bg-muted">
      {/* Section heading */}
      <div className="flex w-full flex-col items-center justify-center gap-3">
        <h2 className="text-center text-[36px] font-bold text-text-primary sm:text-[42px] lg:text-[48px]">
          Learn from the Masters
        </h2>

        <p className="max-w-[40rem] text-center text-[16px] leading-7 text-text-primary/70 sm:text-[18px]">
          Guided by renowned Vaidyas with decades of clinical and academic
          experience.
        </p>
      </div>

      <div
        className="
          mx-auto mt-14 grid w-full 
          grid-cols-1 gap-5
          md:grid-cols-2
          lg:grid-cols-4
        "
      >
        {/* Learn at Your Own Pace */}
        <article
          className="
            flex  flex-col justify-start items-center
            rounded-[26px] border border-bg-primary/10
            bg-white p-6
            shadow-[0_12px_35px_rgba(14,135,39,0.10)]
            transition-all duration-300
            hover:-translate-y-1
            hover:shadow-[0_16px_40px_rgba(14,135,39,0.14)]
          "
        >
          <div className="flex h-[96px] w-[96px] items-center justify-center rounded-full ">
            <img
              src="/images/home/Profile.png"
              alt=""
              className="h-full w-full object-cover"
            />
          </div>

          <div className="mt-[17px] flex flex-col justify-center items-center">
            <h5 className="text-[18px] font-semibold leading-tight text-text-primary ">
              Dr. A. Sharma{" "}
            </h5>

            <p className=" text-xs leading-3.5 text-text-forth ">
              Samhita Specialist
            </p>
          </div>
          <p className="mt-[9px] text-sm text-text-secondary text-center">
            20+ years of academic excellence.
          </p>
        </article>
        <article
          className="
            flex  flex-col justify-start items-center
            rounded-[26px] border border-bg-primary/10
            bg-white p-6
            shadow-[0_12px_35px_rgba(14,135,39,0.10)]
            transition-all duration-300
            hover:-translate-y-1
            hover:shadow-[0_16px_40px_rgba(14,135,39,0.14)]
          "
        >
          <div className="flex h-[96px] w-[96px] items-center justify-center rounded-full ">
            <img
              src="/images/home/Profile.png"
              alt=""
              className="h-full w-full object-cover"
            />
          </div>

          <div className="mt-[17px] flex flex-col justify-center items-center">
            <h5 className="text-[18px] font-semibold leading-tight text-text-primary ">
              Vaidya R. Patel
            </h5>

            <p className=" text-xs leading-3.5 text-text-forth ">
              Dravyaguna Expert
            </p>
          </div>
          <p className="mt-[9px] text-sm text-text-secondary text-center">
            Renowned for clinical applications.
          </p>
        </article>
        <article
          className="
            flex  flex-col justify-start items-center
            rounded-[26px] border border-bg-primary/10
            bg-white p-6
            shadow-[0_12px_35px_rgba(14,135,39,0.10)]
            transition-all duration-300
            hover:-translate-y-1
            hover:shadow-[0_16px_40px_rgba(14,135,39,0.14)]
          "
        >
          <div className="flex h-[96px] w-[96px] items-center justify-center rounded-full ">
            <img
              src="/images/home/Profile.png"
              alt=""
              className="h-full w-full object-cover"
            />
          </div>

          <div className="mt-[17px] flex flex-col justify-center items-center">
            <h5 className="text-[18px] font-semibold leading-tight text-text-primary ">
              Dr. M. Joshi
            </h5>

            <p className=" text-xs leading-3.5 text-text-forth ">
              Rasa Shastra
            </p>
          </div>
          <p className="mt-[9px] text-sm text-text-secondary text-center">
            Pioneer in modern herbology.
          </p>
        </article>
        <article
          className="
            flex  flex-col justify-start items-center
            rounded-[26px] border border-bg-primary/10
            bg-white p-6
            shadow-[0_12px_35px_rgba(14,135,39,0.10)]
            transition-all duration-300
            hover:-translate-y-1
            hover:shadow-[0_16px_40px_rgba(14,135,39,0.14)]
          "
        >
          <div className="flex h-[96px] w-[96px] items-center justify-center rounded-full ">
            <img
              src="/images/home/Profile.png"
              alt=""
              className="h-full w-full object-cover"
            />
          </div>

          <div className="mt-[17px] flex flex-col justify-center items-center">
            <h5 className="text-[18px] font-semibold leading-tight text-text-primary ">
              Dr. S. Nair{" "}
            </h5>

            <p className=" text-xs leading-3.5 text-text-forth ">
              Kayachikitsa
            </p>
          </div>
          <p className="mt-[9px] text-sm text-text-secondary text-center">
            Leading clinical practitioner.{" "}
          </p>
        </article>
      </div>
    </section>
  );
};

export default LearnFromMasters;
