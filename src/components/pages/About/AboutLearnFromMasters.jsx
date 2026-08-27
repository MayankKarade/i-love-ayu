const AboutLearnFromMasters = () => {
  return (
    <section className="w-full py-12  sm:py-14 lg:py-20  ">
      {/* Section heading */}
      <div className="flex w-full flex-col items-start justify-start gap-3">
        <h2 className="text-center text-[36px] font-bold text-text-primary sm:text-[42px] lg:text-[48px]">
          Learn from the Masters
        </h2>

        <p className="max-w-[40rem] text-start text-[16px] leading-7 text-text-primary/70 sm:text-[18px]">
          Our faculty comprises renowned Vaidyas, modern medical doctors, and
          specialized researchers dedicated to integrative medicine.
        </p>
      </div>

      <div
        className="
          mx-auto mt-14 grid w-full 
          grid-cols-1 gap-5
          sm:grid-cols-2
          lg:grid-cols-4
        "
      >
        <article
          className="
            flex  flex-col justify-start 
          
            transition-all duration-300
            hover:-translate-y-1 overflow-hidden
          "
        >
          <div className="flex w-full h-full   rounded-[26px]   overflow-hidden items-center justify-center ">
            <img
              src="/images/about/faculty/anand-sharma.webp"
              alt=""
              className="h-full w-full object-cover object-center"
            />
          </div>

          <div className="mt-[10px] flex flex-col gap-0.5 justify-start items-start ">
            <h5 className="text-[24px] font-semibold leading-tight text-text-primary ">
              Dr. Anand Sharma
            </h5>

            <p className=" text-xs font-medium leading-3.5  text-text-forth ">
              CHIEF ACADEMIC OFFICER
            </p>
            <p className="text-text-primary w-[97%] mt-1.5 text-sm leading-5">
              Specialist in Kayachikitsa with 25+ years of clinical experience.
            </p>
          </div>
        </article>
        <article
          className="
            flex  flex-col justify-start 
            transition-all duration-300
            hover:-translate-y-1 overflow-hidden
          "
        >
          <div className="flex w-full h-full   rounded-[26px]   overflow-hidden items-center justify-center ">
            <img
              src="/images/about/faculty/priya-patel.webp"
              alt=""
              className="h-full w-full object-cover object-center"
            />
          </div>

          <div className="mt-[10px] flex flex-col gap-0.5 justify-start items-start ">
            <h5 className="text-[24px] font-semibold leading-tight text-text-primary ">
              Dr. Priya Patel
            </h5>

            <p className=" text-xs font-medium leading-3.5  text-text-forth ">
              HEAD OF HERBOLOGY
            </p>
            <p className="text-text-primary w-[97%] mt-1.5 text-sm leading-5">
              Ph.D. in Pharmacognosy, bridging ancient texts with modern
              botany.{" "}
            </p>
          </div>
        </article>
        <article
          className="
            flex  flex-col justify-start  transition-all duration-300 hover:-translate-y-1 overflow-hidden"
        >
          <div className="flex w-full h-full rounded-[26px] overflow-hidden items-center justify-center ">
            <img
              src="/images/about/faculty/vaidya-rohan.webp"
              alt=""
              className="h-full w-full object-cover object-center"
            />
          </div>

          <div className="mt-[10px] flex flex-col gap-0.5 justify-start items-start ">
            <h5 className="text-[24px] font-semibold leading-tight text-text-primary ">
              Vaidya Rohan Rao
            </h5>

            <p className=" text-xs font-medium leading-3.5  text-text-forth ">
              LEAD INSTRUCTOR
            </p>
            <p className="text-text-primary w-[97%] mt-1.5 text-sm leading-5">
              Expert in Panchakarma and interactive digital pedagogy.{" "}
            </p>
          </div>
        </article>
        <article className=" flex flex-col justify-start  transition-all duration-300 hover:-translate-y-1 overflow-hidden">
          <div className="flex w-full h-full rounded-[26px] overflow-hidden items-center justify-center ">
            <img
              src="/images/about/faculty/meera-iyer.webp"
              alt=""
              className="h-full w-full object-cover object-center"
            />
          </div>

          <div className="mt-[10px] flex flex-col gap-0.5 justify-start items-start ">
            <h5 className="text-[24px] font-semibold leading-tight text-text-primary ">
              Dr. Meera Iyer
            </h5>

            <p className=" text-xs font-medium leading-3.5  text-text-forth ">
              SAMHITA CONSULTANT
            </p>
            <p className="text-text-primary w-[97%] mt-1.5 text-sm leading-5">
              Globally recognized authority on the Charaka Samhita.{" "}
            </p>
          </div>
        </article>
      </div>
    </section>
  );
};

export default AboutLearnFromMasters;
