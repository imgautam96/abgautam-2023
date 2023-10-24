import Image from "next/image";
import { DEFAULT_MARGIN } from "../styles/constants";
import { Reveal, Slide } from "@/components/Animations";

const About = () => {
  return (
    <>
      <div className="bg-bgPureWhite">
        {/* HERO SECTION */}
        <section
          className={`${DEFAULT_MARGIN} mx-auto flex pt-56 pb-40 justify-between items-center`}
        >
          <div className="w-7/12 ">
            <h1 className="font-IBM text-headingLarge text-brandPrimary relative overflow-hidden whitespace-nowrap   uppercase animate-[typeWriter_1.5s_steps(30,end)_1] inline-block">
              <span>hello, I'm Abhishek.</span>
            </h1>

            <div className="w-[86%] relative">
              <div className="border border-1 mt-3 animate-[typeWriter_350ms_steps(120,end)_1_1500ms_backwards]"></div>
            </div>

            <Reveal delay={1} duration={0.75}>
              <p className="text-textGrey  w-9/12 mt-6">
                A product designer based in Ghaziabad who loves to solve complex
                problems and enjoy creating seamless experiences across digital
                products. <br />
                <br />I am an engineer turned self-taught designer who is
                passionate in HCI & transforming ideas into realities.{" "}
              </p>
            </Reveal>
          </div>
          <Slide direction="right" delay={1.3} duration={0.6}>
            <div className="">
              <Image
                src="/images/hero.png"
                width={421.55}
                height={369.52}
                alt="hero"
              />
            </div>
          </Slide>
        </section>
      </div>

      {/* MY STORY */}

      <section className={`${DEFAULT_MARGIN} mx-auto  mt-20 mb-48`}>
        <Reveal>
          <h1 className=" text-headingMedium font-IBM text-brandPrimary text-center uppercase">
            My Story
          </h1>
        </Reveal>
        <Reveal>
          <div className="flex mt-20 justify-between mx-12">
            <div>
              <div>
                <h1 className="font-IBM text-textBlack text-headingLarge  uppercase">
                  Graduated as an <br />
                  <span className="text-supportOrange ">
                    ENGINEER{" "}
                    <svg
                      className="inline-block pb-3"
                      xmlns="http://www.w3.org/2000/svg"
                      width="56"
                      height="57"
                      viewBox="0 -3 56 57"
                      fill="none"
                    >
                      <g clip-path="url(#clip0_1219_1601)">
                        <path
                          d="M21.9333 39.2333L11.2 28.5L21.9333 17.7667L18.6666 14.5L4.66663 28.5L18.6666 42.5L21.9333 39.2333ZM34.0666 39.2333L44.8 28.5L34.0666 17.7667L37.3333 14.5L51.3333 28.5L37.3333 42.5L34.0666 39.2333Z"
                          fill="#E9B12F"
                        />
                      </g>
                      <defs>
                        <clipPath id="clip0_1219_1601">
                          <rect
                            width="56"
                            height="56"
                            fill="white"
                            transform="translate(0 0.5)"
                          />
                        </clipPath>
                      </defs>
                    </svg>
                  </span>
                  <br /> but found my way <br />
                  into <br />
                  <span className="text-supportBlue">
                    DESIGN{" "}
                    <svg
                      className="inline-block pb-3"
                      xmlns="http://www.w3.org/2000/svg"
                      width="48"
                      height="48"
                      viewBox="0 -4 48 48"
                      fill="none"
                    >
                      <g clip-path="url(#clip0_1219_1609)">
                        <path
                          d="M32.48 23.0201L35.62 19.8801L28.12 12.3801L24.98 15.5201L16.7 7.26009C15.14 5.70009 12.6 5.70009 11.04 7.26009L7.24 11.0601C5.68 12.6201 5.68 15.1601 7.24 16.7201L15.5 24.9801L6 34.5001V42.0001H13.5L23.02 32.4801L31.28 40.7401C33.18 42.6401 35.74 41.9401 36.94 40.7401L40.74 36.9401C42.3 35.3801 42.3 32.8401 40.74 31.2801L32.48 23.0201ZM18.36 22.1401L10.08 13.8801L13.86 10.0801L16.4 12.6201L14.04 15.0001L16.86 17.8201L19.24 15.4401L22.14 18.3401L18.36 22.1401ZM34.12 37.9201L25.86 29.6601L29.66 25.8601L32.56 28.7601L30.18 31.1401L33 33.9601L35.38 31.5801L37.92 34.1201L34.12 37.9201Z"
                          fill="#2B9DE8"
                        />
                        <path
                          d="M41.42 14.08C42.2 13.3 42.2 12.04 41.42 11.26L36.74 6.57998C35.8 5.63998 34.5 5.99998 33.92 6.57998L30.26 10.24L37.76 17.74L41.42 14.08Z"
                          fill="#2B9DE8"
                        />
                      </g>
                      <defs>
                        <clipPath id="clip0_1219_1609">
                          <rect width="48" height="48" fill="white" />
                        </clipPath>
                      </defs>
                    </svg>
                  </span>
                </h1>
              </div>
            </div>
            <div className=" w-4/12 ">
              <div>
                <p className="text-textGrey text-body2">
                  I specializes in creating higly interactable prototypes,
                  wireframing, Information architecture and UI design.
                  <br /> <br /> Currently looking for new opportunities in NCR
                  region or remote as a Product designer.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* SERVICES */}
      <div className="bg-brandPrimary py-24">
        <Reveal>
          <h1 className=" font-IBM text-textWhite text-headingMedium text-center">
            SERVICES
          </h1>
        </Reveal>

        <Reveal>
          <div className="flex justify-center mt-12">
            <div className="flex gap-4 mt-4">
              <div className="px-4 py-2 border border-brandSecondary2 rounded-[0.125rem]">
                <p className="text-caption text-textWhite">Product Design</p>
              </div>
              <div className="px-4 py-2 border border-brandSecondary2 rounded-[0.125rem]">
                <p className="text-caption text-textWhite">UI/UX Design</p>
              </div>
              <div className="px-4 py-2 border border-brandSecondary2 rounded-[0.125rem]">
                <p className="text-caption text-textWhite">Design System </p>
              </div>
              <div className="px-4 py-2 border border-brandSecondary2 rounded-[0.125rem]">
                <p className="text-caption text-textWhite">Graphic Design</p>
              </div>
              <div className="px-4 py-2 border border-brandSecondary2 rounded-[0.125rem]">
                <p className="text-caption text-textWhite">A/B Testing</p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </>
  );
};

export default About;
