import React from "react";

import { BookOpen, Users, Lightbulb, Globe } from "lucide-react";
import Page_Title from "../../components/landing/Page_Title";

const About = () => {
  return (
    <div>
      <Page_Title description={"about"} title={"About Us"} />

      <section id="history" className="lg:px-20 py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-lg font-semibold text-[#0b4e4e] mb-2">
                Our Story
              </h3>

              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Educating Minds, Inspiring Hearts
              </h2>

              <p className="text-gray-600 leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                Maecenas vitae odio ac nisi tristique venenatis. Nullam
                feugiat ipsum vitae justo finibus, in sagittis dolor
                malesuada. Aenean vel fringilla est, a vulputate massa.
              </p>
            </div>

            <div className="bg-white shadow-lg rounded-2xl p-8 space-y-8">
              <div>
                <h3 className="text-xl font-bold text-[#0b4e4e] mb-2">
                  Our Mission
                </h3>
                <p className="text-gray-600">
                  Vestibulum ante ipsum primis in faucibus orci luctus et
                  ultrices posuere cubilia curae; Donec velit neque,
                  auctor sit amet aliquam vel, ullamcorper sit amet ligula.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-[#0b4e4e] mb-2">
                  Our Vision
                </h3>
                <p className="text-gray-600">
                  Nulla porttitor accumsan tincidunt. Mauris blandit
                  aliquet elit, eget tincidunt nibh pulvinar a. Cras
                  ultricies ligula sed magna dictum porta.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-20">
            <h3 className="text-center text-3xl font-bold mb-10">
              Core Values
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="bg-white shadow-md rounded-2xl p-6 text-center">
                <div className="flex justify-center mb-4 text-[#0b4e4e]">
                  <BookOpen size={32} />
                </div>
                <h4 className="font-bold mb-2">Academic Excellence</h4>
                <p className="text-gray-600 text-sm">
                  Praesent sapien massa, convallis a pellentesque nec,
                  egestas non nisi.
                </p>
              </div>

              <div className="bg-white shadow-md rounded-2xl p-6 text-center">
                <div className="flex justify-center mb-4 text-[#0b4e4e]">
                  <Users size={32} />
                </div>
                <h4 className="font-bold mb-2">Community Engagement</h4>
                <p className="text-gray-600 text-sm">
                  Vivamus magna justo, lacinia eget consectetur sed,
                  convallis at tellus.
                </p>
              </div>

              <div className="bg-white shadow-md rounded-2xl p-6 text-center">
                <div className="flex justify-center mb-4 text-[#0b4e4e]">
                  <Lightbulb size={32} />
                </div>
                <h4 className="font-bold mb-2">Project Based</h4>
                <p className="text-gray-600 text-sm">
                  Curabitur arcu erat, accumsan id imperdiet et,
                  porttitor at sem.
                </p>
              </div>

              <div className="bg-white shadow-md rounded-2xl p-6 text-center">
                <div className="flex justify-center mb-4 text-[#0b4e4e]">
                  <Globe size={32} />
                </div>
                <h4 className="font-bold mb-2">With Local Language</h4>
                <p className="text-gray-600 text-sm">
                  Donec sollicitudin molestie malesuada. Curabitur non
                  nulla sit amet nisl tempus.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* <Acadamic_Excellence /> */}
    </div>
  );
};

export default About;
