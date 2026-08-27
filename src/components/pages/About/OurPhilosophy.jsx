const OurPhilosophy = () => {
  return (
    <section className="w-full py-12  sm:py-14 lg:py-20">
      {/* Section heading */}
      <div className="flex w-full flex-col items-center justify-center gap-3">
        <h2 className="text-center text-[36px] font-bold text-text-primary sm:text-[42px] lg:text-[48px]">
          Our Core Philosophy
        </h2>

        <p className="max-w-[41rem] text-center text-[16px] leading-7 text-text-primary/70 sm:text-[18px]">
          We believe authentic Ayurvedic education should be accessible to
          everyone, everywhere, without compromising on the depth of the
          original texts.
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
        {/* Authenticity at the Core */}
        <article
          className="
    relative overflow-hidden
    flex flex-col justify-start
    rounded-[26px]
    border border-bg-primary/10
    bg-[#fbfdf9] p-8
    shadow-[0_12px_35px_rgba(14,135,39,0.10)]
    transition-all duration-300
    hover:-translate-y-1
    hover:shadow-[0_16px_40px_rgba(14,135,39,0.14)]
    md:col-span-2
    lg:col-span-2
  "
        >
          {/* Right half background image */}
          <div
            aria-hidden="true"
            className="
      pointer-events-none
      absolute bottom-0 right-0 top-0
      w-[55%]
    "
          >
            <img
              src="/images/about/Authenticity.webp"
              alt=""
              className="
        h-full w-full
        object-cover object-center
        opacity-55
      "
            />

            {/* Image ko left side se smoothly fade karne ke liye */}
            <div
              className="
        absolute inset-0
        bg-gradient-to-r
        from-[#fbfdf9]
        via-[#fbfdf9]/60
        to-transparent
      "
            />

            {/* Soft white overlay */}
            <div className="absolute inset-0 bg-white/10" />
          </div>

          {/* Card content */}
          <div className="relative z-10">
            <div className="flex h-[56px] w-[56px] items-center justify-center rounded-full">
              <img
                src="/icons/digital-notes.png"
                alt=""
                className="h-full w-full object-cover"
              />
            </div>

            <div className="mt-6">
              <h3 className="text-[24px] font-semibold leading-tight text-text-primary lg:text-[28px]">
                Authenticity at the Core
              </h3>

              <p className="mt-4 max-w-[65%] text-[16px] leading-7 text-text-primary/70 lg:text-[17px]">
                Every course is rooted directly in the Brihat Trayi and Laghu
                Trayi. We don&apos;t dilute the science; we illuminate it with
                modern pedagogical tools.
              </p>
            </div>
          </div>
        </article>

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
              Modern Technology
            </h3>

            <p className="mt-4 text-[16px] leading-7 text-text-primary/90 lg:text-[17px]">
              Interactive 3D anatomy, AI-assisted symptom analysis, and seamless
              cross-platform learning.
            </p>
          </div>
        </article>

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
              Global Community
            </h3>

            <p className="mt-4 text-[16px] leading-7 text-text-primary/70 lg:text-[17px]">
              Connect with Vaidyas, students, and researchers worldwide in our
              collaborative forums.
            </p>
          </div>
        </article>

        <article
          className="relative
            flex  flex-col justify-start
            rounded-[26px] border border-bg-primary/10
            bg-bg-card p-8
            shadow-[0_12px_35px_rgba(14,135,39,0.10)]
            transition-all duration-300
            hover:-translate-y-1
            hover:shadow-[0_16px_40px_rgba(14,135,39,0.14)]
             md:col-span-2 lg:col-span-2  overflow-hidden
            
          "
        >
          <div
            aria-hidden="true"
            className=" pointer-events-none absolute -bottom-[120px] -right-[120px] h-[380px] w-[440px] opacity-80 blur-[95px] mix-blend-screen"
            style={{
              background:
                "radial-gradient(ellipse at center, rgba(0,107,27,0.90) 0%, rgba(0,107,27,0.55) 28%, rgba(0,107,27,0.22) 50%, rgba(0,107,27,0) 75%)",
            }}
          />
          <div className="" />
          {/* <div className="flex h-[56px] w-[56px] items-center justify-center rounded-full bg-bg-primary/10">
            <img
              src="/icons/progress-tracking.png"
              alt=""
              className="h-full w-full object-contain"
            />
          </div> */}

          <div className="mt-6">
            <h3 className="text-[32px] font-bold leading-tight text-text-tertiary lg:text-[28px]">
              The iLearnAyu Mission
            </h3>

            <p className="mt-5 text-[16px] max-w-[70%] leading-7 text-text-muted lg:text-[17px]">
              To digitize the world's Ayurvedic knowledge and create the most
              comprehensive, scientifically rigorous, and user- friendly
              platform for holistic health education.
            </p>
          </div>
        </article>
      </div>
    </section>
  );
};

export default OurPhilosophy;
