import React from 'react';

export const JourneySection: React.FC = () => {
  return (
    <div className="w-full h-full flex flex-col justify-center py-1 sm:py-2 lg:py-0">
      {/* 7 Professional Journey Chapters with bigger text and font-title calibrated to fit without scrolling */}
      <div className="flex flex-col gap-y-1.5 sm:gap-y-2 lg:gap-y-1.5 xl:gap-y-2 max-w-2xl xl:max-w-3xl">
        
        {/* Chapter 1 */}
        <section
          className="transition-all duration-200 pl-3 sm:pl-3.5 border-l-2 border-transparent hover:border-neutral-900 hover:bg-neutral-50/70 py-0.5 rounded-r-sm"
        >
          <h2 className="font-title text-[16px] sm:text-[16.5px] lg:text-[16.5px] xl:text-[17.5px] font-bold text-neutral-950 tracking-[-0.015em] leading-[1.25]">
            I’ve always liked fixing messy problems.
          </h2>
          <p className="mt-0.5 text-[13px] sm:text-[13.5px] lg:text-[13.5px] xl:text-[14px] text-neutral-700 leading-[1.42]">
            In 2018, I joined{' '}
            <span className="editorial-link font-medium text-neutral-900">
              BRAC University
            </span>{' '}
            to study Computer Science. I wasn’t sure what I’d build yet. I just knew I wanted to make computers do useful things.
          </p>
        </section>

        {/* Chapter 2 */}
        <section
          className="transition-all duration-200 pl-3 sm:pl-3.5 border-l-2 border-transparent hover:border-neutral-900 hover:bg-neutral-50/70 py-0.5 rounded-r-sm"
        >
          <h2 className="font-title text-[16px] sm:text-[16.5px] lg:text-[16.5px] xl:text-[17.5px] font-bold text-neutral-950 tracking-[-0.015em] leading-[1.25]">
            I learned to explain things and reach people.
          </h2>
          <p className="mt-0.5 text-[13px] sm:text-[13.5px] lg:text-[13.5px] xl:text-[14px] text-neutral-700 leading-[1.42]">
            While studying, I taught math to 500+ students and worked in digital marketing. One taught me to make hard ideas simple, the other taught me what makes people stop and act.
          </p>
        </section>

        {/* Chapter 3 */}
        <section
          className="transition-all duration-200 pl-3 sm:pl-3.5 border-l-2 border-transparent hover:border-neutral-900 hover:bg-neutral-50/70 py-0.5 rounded-r-sm"
        >
          <h2 className="font-title text-[16px] sm:text-[16.5px] lg:text-[16.5px] xl:text-[17.5px] font-bold text-neutral-950 tracking-[-0.015em] leading-[1.25]">
            My first big project failed, and it taught me the most.
          </h2>
          <p className="mt-0.5 text-[13px] sm:text-[13.5px] lg:text-[13.5px] xl:text-[14px] text-neutral-700 leading-[1.42]">
            In 2021, I trained a computer to recognize{' '}
            <span className="editorial-link font-medium text-neutral-900">
              105,829 spoken words
            </span>
            , and it got only 41% right. I rebuilt it until it hit{' '}
            <span className="editorial-link font-medium text-neutral-900">
              94.53%
            </span>
            , and learned that good results start with good groundwork.
          </p>
        </section>

        {/* Chapter 4 */}
        <section
          className="transition-all duration-200 pl-3 sm:pl-3.5 border-l-2 border-transparent hover:border-neutral-900 hover:bg-neutral-50/70 py-0.5 rounded-r-sm"
        >
          <h2 className="font-title text-[16px] sm:text-[16.5px] lg:text-[16.5px] xl:text-[17.5px] font-bold text-neutral-950 tracking-[-0.015em] leading-[1.25]">
            Then I built things that real people used every day.
          </h2>
          <p className="mt-0.5 text-[13px] sm:text-[13.5px] lg:text-[13.5px] xl:text-[14px] text-neutral-700 leading-[1.42]">
            In 2022, I joined{' '}
            <span className="editorial-link font-medium text-neutral-900">
              SSL Wireless
            </span>
            . I built systems that handled{' '}
            <span className="editorial-link font-medium text-neutral-900">
              10M+ events a day
            </span>{' '}
            and a tool that scored merchants automatically,{' '}
            <span className="editorial-link font-medium text-neutral-900">
              cutting approval time by 65%
            </span>
            .
          </p>
        </section>

        {/* Chapter 5 */}
        <section
          className="transition-all duration-200 pl-3 sm:pl-3.5 border-l-2 border-transparent hover:border-neutral-900 hover:bg-neutral-50/70 py-0.5 rounded-r-sm"
        >
          <h2 className="font-title text-[16px] sm:text-[16.5px] lg:text-[16.5px] xl:text-[17.5px] font-bold text-neutral-950 tracking-[-0.015em] leading-[1.25]">
            I tested myself against the best.
          </h2>
          <p className="mt-0.5 text-[13px] sm:text-[13.5px] lg:text-[13.5px] xl:text-[14px] text-neutral-700 leading-[1.42]">
            In 2023, my team placed{' '}
            <span className="editorial-link font-medium text-neutral-900">
              Top 20 out of 1,000+ teams in Robi Datathon 3.0
            </span>{' '}
            and won the{' '}
            <span className="editorial-link font-medium text-neutral-900">
              Beyond Today Champion &amp; Oracle award
            </span>
            .
          </p>
        </section>

        {/* Chapter 6 */}
        <section
          className="transition-all duration-200 pl-3 sm:pl-3.5 border-l-2 border-transparent hover:border-neutral-900 hover:bg-neutral-50/70 py-0.5 rounded-r-sm"
        >
          <h2 className="font-title text-[16px] sm:text-[16.5px] lg:text-[16.5px] xl:text-[17.5px] font-bold text-neutral-950 tracking-[-0.015em] leading-[1.25]">
            Then I worked at a scale.
          </h2>
          <p className="mt-0.5 text-[13px] sm:text-[13.5px] lg:text-[13.5px] xl:text-[14px] text-neutral-700 leading-[1.42]">
            In 2024, at{' '}
            <span className="editorial-link font-medium text-neutral-900">
              Grameenphone
            </span>
            , I helped understand how{' '}
            <span className="editorial-link font-medium text-neutral-900">
              80M+ people
            </span>{' '}
            use their phones, from the day they join to the day they leave. I made the heavy reports{' '}
            <span className="editorial-link font-medium text-neutral-900">
              run 40% faster
            </span>
            .
          </p>
        </section>

        {/* Chapter 7 */}
        <section
          className="transition-all duration-200 pl-3 sm:pl-3.5 border-l-2 border-transparent hover:border-neutral-900 hover:bg-neutral-50/70 py-0.5 rounded-r-sm"
        >
          <h2 className="font-title text-[16px] sm:text-[16.5px] lg:text-[16.5px] xl:text-[17.5px] font-bold text-neutral-950 tracking-[-0.015em] leading-[1.25]">
            Now I’m working on something that matters to families.
          </h2>
          <p className="mt-0.5 text-[13px] sm:text-[13.5px] lg:text-[13.5px] xl:text-[14px] text-neutral-700 leading-[1.42]">
            I lead AI product at{' '}
            <span className="editorial-link font-medium text-neutral-900">
              BRAC
            </span>
            . Our tools help community health workers do in{' '}
            <span className="editorial-link font-medium text-neutral-900">
              12 to 18 seconds
            </span>{' '}
            what used to take 4 to 5 minutes. I also built a reporting product that fills in the paperwork automatically.
          </p>
        </section>

      </div>
    </div>
  );
};
