import React from "react";
import { BookOpen, Users, Lightbulb, Globe } from "lucide-react";
import Page_Title from "../../components/landing/Page_Title";

const About = () => {
  return (
    <div>
      <Page_Title description={"Empowering learners with practical tech skills, real-world projects, and a strong tech community."} title={"About Us"} />

      <section id="history" className="lg:px-20 py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          {/* Story + Mission / Vision */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left */}
            <div>
              <h3 className="text-lg font-semibold text-[#0b4e4e] mb-2">
                Our Story
              </h3>

              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Educating Minds, Inspiring Futures
              </h2>

              <p className="text-gray-600 leading-relaxed">
                Qelem Tech was founded with a clear purpose — to make quality
                tech education accessible, practical, and meaningful. We believe
                talent exists everywhere, but opportunity does not. Our platform
                bridges that gap by providing structured learning paths,
                real-world projects, and a strong community that supports growth.
                <br />
                <br />
                We focus on modern technologies and teach them in a simple,
                hands-on way that prepares learners for real challenges in the
                tech industry.
              </p>
            </div>

            {/* Right */}
            <div className="bg-white shadow-lg rounded-2xl p-8 space-y-8">
              <div>
                <h3 className="text-xl font-bold text-[#0b4e4e] mb-2">
                  Our Mission
                </h3>
                <p className="text-gray-600">
                  To empower learners with practical, job-ready tech skills
                  through project-based education, clear mentorship, and
                  industry-aligned content that leads to real career growth —
                  not just certificates.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-[#0b4e4e] mb-2">
                  Our Vision
                </h3>
                <p className="text-gray-600">
                  To become a trusted tech education platform that nurtures local
                  talent, connects it to global opportunities, and inspires the
                  next generation of developers, creators, and innovators.
                </p>
              </div>
            </div>
          </div>

          {/* Core Values */}
          <div className="mt-20">
            <h3 className="text-center text-3xl font-bold mb-10">
              Our Core Values
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {/* Value 1 */}
              <div className="bg-white shadow-md rounded-2xl p-6 text-center">
                <div className="flex justify-center mb-4 text-[#0b4e4e]">
                  <BookOpen size={32} />
                </div>
                <h4 className="font-bold mb-2">Academic Excellence</h4>
                <p className="text-gray-600 text-sm">
                  We deliver high-quality, well-structured learning content that
                  combines strong fundamentals with modern industry practices.
                </p>
              </div>

              {/* Value 2 */}
              <div className="bg-white shadow-md rounded-2xl p-6 text-center">
                <div className="flex justify-center mb-4 text-[#0b4e4e]">
                  <Users size={32} />
                </div>
                <h4 className="font-bold mb-2">Community Driven</h4>
                <p className="text-gray-600 text-sm">
                  Growth happens faster together. We foster a supportive tech
                  community where learners collaborate, share knowledge, and
                  build lasting connections.
                </p>
              </div>

              {/* Value 3 */}
              <div className="bg-white shadow-md rounded-2xl p-6 text-center">
                <div className="flex justify-center mb-4 text-[#0b4e4e]">
                  <Lightbulb size={32} />
                </div>
                <h4 className="font-bold mb-2">Project-Based Learning</h4>
                <p className="text-gray-600 text-sm">
                  We believe learning by doing is the most effective approach.
                  Our courses emphasize real projects that build confidence and
                  professional portfolios.
                </p>
              </div>

              {/* Value 4 */}
              <div className="bg-white shadow-md rounded-2xl p-6 text-center">
                <div className="flex justify-center mb-4 text-[#0b4e4e]">
                  <Globe size={32} />
                </div>
                <h4 className="font-bold mb-2">
                  Local Language, Global Impact
                </h4>
                <p className="text-gray-600 text-sm">
                  We teach complex tech concepts in clear, accessible language —
                  including local languages — while maintaining global quality
                  and professional standards.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
