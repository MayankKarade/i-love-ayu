const BringYourJourney = () => {
  return (
    <div className="py-12  sm:py-14 lg:py-20">
      <div className="w-full grid grid-cols-[1.5fr_1fr] bg-bg-primary p-[64px] rounded-[32px]  ">
        <div>
          <h2 className="text-[48px] leading-[58px] font-bold text-white pb-[15px]">
            Begin Your Journey Today
          </h2>
          <p className="text-white/90 text-[18px]">
            Join thousands of students and practitioners advancing their
            knowledge through our premium digital platform.
          </p>
        </div>
        <div className="flex items-center justify-end">
          <button className="py-[16px] px-[32px] bg-bg-base text-text-forth font-semibold rounded-[12px]">
            Start Free Trail
          </button>
        </div>
      </div>
    </div>
  );
};

export default BringYourJourney;
