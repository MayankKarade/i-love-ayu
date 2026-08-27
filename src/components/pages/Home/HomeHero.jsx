const HomeHero = () => {
  return (
    <section
      className=" relative mx-auto mt-3 w-full overflow-hidden rounded-3xl    py-12 sm:py-14   lg:py-16 "
      style={{
        backgroundColor: "#f5fbef",
        backgroundImage:
          "radial-gradient(ellipse 90% 120% at 100% 0%, rgba(14,135,39,0.25) 0%, rgba(14,135,39,0.16) 25%, rgba(14,135,39,0.07) 45%, rgba(14,135,39,0) 68%)",
      }}
    >
      <div
        className="
          relative z-10 mx-auto
          flex w-full 
          flex-col items-center justify-center
          gap-14
          lg:min-h-[650px]
          lg:flex-row lg:gap-10
          xl:gap-16
           px-5 sm:px-8 md:px-10 lg:px-16 xl:px-20
        "
      >
        {/* Left content */}
        <div
          className="
            w-full text-left
          
          "
        >
          {/* Small badge */}
          <div
            className="
              mb-7 inline-flex items-center gap-2
              rounded-full border border-black/10
              bg-bg-third/30
              px-3.5 py-1.5
              text-[11px] font-medium text-text-secondary
              sm:mb-8 sm:px-4 sm:py-[7px] sm:text-[13px]
              lg:mb-9
            "
          >
            <img
              src="/icons/leaf.png"
              alt=""
              className="h-[13px] w-[13px] object-contain sm:h-[14px] sm:w-[14px]"
            />

            <span>Premium Educational Sanctuary</span>
          </div>

          {/* Heading */}
          <h1
            className="
              text-[40px] font-bold leading-[1.08]
              tracking-[-0.04em] text-text-primary
              sm:text-[50px]
              md:text-[56px]
              lg:text-[54px]
              xl:text-[64px]
            "
          >
            Ancient Wisdom
            <br />
            for
            <br />
            <span className="text-bg-primary">Modern Aspirants</span>
          </h1>

          {/* Description */}
          <p
            className="
              mt-6 max-w-[560px]
              text-[15px] leading-[1.7]
              tracking-[0.005em] text-text-secondary
              sm:mt-7 sm:text-[17px]
              lg:mt-8 lg:text-[18px]
            "
          >
            A focused, organic, and sophisticated digital learning environment
            designed specifically for Ayurveda students and lifelong
            practitioners seeking mastery through structured serenity.
          </p>

          {/* Buttons */}
          <div
            className="
              mt-9 flex flex-wrap items-center
              gap-5
              sm:mt-10 
              lg:mt-12 
            "
          >
            <button
              type="button"
              className="
                group inline-flex h-[48px] min-w-[150px] items-center justify-center gap-3 rounded-xl bg-bg-primary px-6 text-[13px] font-semibold text-white shadow-[0_16px_27px_rgba(13,126,28,0.16)] transition duration-300 hover:-translate-y-0.5 hover:bg-bg-hover-primary sm:h-[52px] sm:min-w-[160px] sm:text-[14px] lg:h-[54px] lg:min-w-[169px]"
            >
              <span>Get Started</span>

              <img
                src="/icons/right-arrow.png"
                alt=""
                className="
                  h-4 w-4 object-contain
                  transition-transform duration-300
                  group-hover:translate-x-1
                "
              />
            </button>

            <button
              type="button"
              className="
                px-[16px] py-3
                border-2 border-bg-primary
                rounded-xl
                text-[13px] font-semibold text-text-forth
                transition duration-300
                sm:text-[14px]
              "
            >
              Explore Curriculum
            </button>
          </div>
        </div>

        {/* Right image */}
        <div
          className="
            relative mx-auto
            w-full 
            pb-8
            sm:pb-10
            lg:mx-0  lg:pb-0
          "
        >
          <img
            src="/images/home/hero-home.png"
            alt="Ayurveda student studying at a desk"
            className="block h-auto w-full object-contain"
          />

          {/* Floating students card */}
          <div
            className="
              absolute bottom-0 left-2 z-20
              flex min-h-[66px] w-[168px]
              items-center gap-3 overflow-hidden
              rounded-xl border border-white/60
              px-3 py-2.5
              shadow-[0_12px_32px_rgba(30,80,37,0.16),inset_0_1px_0_rgba(255,255,255,0.9)]
              backdrop-blur-xl backdrop-saturate-150
              sm:-bottom-1 sm:-left-4
              sm:min-h-[76px] sm:w-[188px]
              sm:gap-4 sm:rounded-2xl sm:px-4 sm:py-3
              lg:-bottom-7 lg:-left-7
              lg:min-h-[82px] lg:w-[198px]
            "
            style={{
              WebkitBackdropFilter: "blur(24px) saturate(160%)",
              backdropFilter: "blur(24px) saturate(160%)",
              background:
                "linear-gradient(135deg, rgba(255,255,255,0.48) 0%, rgba(255,255,255,0.12) 48%, rgba(255,255,255,0.28) 100%)",
            }}
          >
            {/* Mirror shine */}
            <div
              className="
                pointer-events-none absolute
                inset-x-0 top-0 h-1/2
                bg-gradient-to-b
                from-white/45 to-transparent
              "
            />

            {/* Floating card icon */}
            <div
              className="
                relative z-10 flex h-[40px] w-[40px]
                shrink-0 items-center justify-center
                rounded-full border border-white/40
                 backdrop-blur-md
                sm:h-[44px] sm:w-[44px]
                lg:h-[48px] lg:w-[48px]
              "
            >
              <img
                src="/icons/sparkle.png"
                alt=""
                className="
                  h-full w-full object-cover
                 
                "
              />
            </div>

            <div className="relative z-10 leading-tight">
              <p
                className="
                  whitespace-nowrap text-[13px]
                  font-bold text-text-primary
                  sm:text-[14px]
                  lg:text-[15px]
                "
              >
                50k+ Students
              </p>

              <p
                className="
                  mt-1 whitespace-nowrap
                  text-[10px] font-medium text-text-secondary
                  sm:text-[11px]
                  lg:text-[12px]
                "
              >
                Learning daily
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeHero;
