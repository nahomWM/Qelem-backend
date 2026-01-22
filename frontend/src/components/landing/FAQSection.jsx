// FAQSection.jsx
import { useState } from "react";
import { useTheme } from "../../context/ThemeContext";
import { ChevronDown } from "lucide-react";


const faqData = [
  {
    category: "Crypnero Platform",
    questions: [
      {
        question: "What is Cloud Mining?",
        answer: "Cloud mining is the process of mining cryptocurrency without managing hardware yourself without managing hardware yourself without managing hardware yourself.",
      },
      {
        question: "How do I get started with CRYPNERO?",
        answer: "To start, create an account, select a mining plan, and begin mining instantly.",
      },
      {
        question: "Can I start mining without investments?",
        answer: "No, an initial investment is required to start mining with CRYPNERO.",
      },
    ],
  },
  {
    category: "Funds Deposit & Withdrawal",
    questions: [
      {
        question: "How do I deposit funds?",
        answer: "You can deposit funds using your preferred payment method on the platform.",
      },
      {
        question: "How do I withdraw funds?",
        answer: "Withdrawals can be made to your registered bank or crypto wallet.",
      },
    ],
  },
  {
    category: "Referral System & Bonuses",
    questions: [
      {
        question: "How does the referral system work?",
        answer: "Invite friends using your referral link and earn bonuses from their mining activity.",
      },
      {
        question: "What bonuses are available?",
        answer: "Bonuses vary depending on the mining plan and referral activity.",
      },
    ],
  },
];

export default function FAQSection() {
  const [activeCategory, setActiveCategory] = useState(faqData[0].category);
  const [openQuestion, setOpenQuestion] = useState(null);
   const { theme } = useTheme();

  const handleCategoryClick = (category) => {
    setActiveCategory(category);
    setOpenQuestion(null); // reset open question when switching category
  };

  const handleQuestionClick = (index) => {
    setOpenQuestion(openQuestion === index ? null : index);
  };

  const currentFaq = faqData.find((f) => f.category === activeCategory);

  return (
    <section className=" py-16 px-4 md:px-12"
     style={{ backgroundColor: theme.colors.background }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <p className="font-semibold mb-2"
           style={{ color: theme.colors.primary }} >FAQ</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-2">Frequently Asked Questions</h2>
          <p className="text-gray-400">
            If you could not find an answer to your questions, please contact our customer support
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          {/* Categories */}
          <div className="md:w-1/4 flex flex-col gap-4">
            {faqData.map((cat) => (
              <button
                key={cat.category}
                onClick={() => handleCategoryClick(cat.category)}
                className={`text-left px-4 py-2 rounded-md transition-colors ${
                  cat.category === activeCategory
                    ? "bg-[#5963F3] text-white"
                    : "bg-white text-black   hover:bg-gray-100"
                }`}
              >
                {cat.category}
              </button>
            ))}
          </div>

          {/* Questions */}
          <div className="md:w-3/4 flex flex-col gap-4">
            {currentFaq.questions.map((q, idx) => (
              <div
                key={idx}
                className=" rounded-md overflow-hidden"
                style={{ backgroundColor: theme.colors.hero2 }}
             
             >
                <button
                  onClick={() => handleQuestionClick(idx)}
                  className="w-full text-left px-4 py-3 flex justify-between items-center focus:outline-none"
                >
                  <span className="text-black">{q.question}</span>
                 <span
                    style={{
                      color: theme.colors.primary,
                      display: "inline-flex",
                      transition: "transform 0.3s ease",
                      transform: openQuestion === idx ? "rotate(180deg)" : "rotate(0deg)",
                    }}
                  >
                    <ChevronDown size={20} />
                  </span>

                </button>
                <div
                  className={`px-4 py-1 text-gray-400 transition-all duration-300 ${
                    openQuestion === idx ? "max-h-96" : "max-h-0 overflow-hidden"
                  }`}
                >
                  {q.answer}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
