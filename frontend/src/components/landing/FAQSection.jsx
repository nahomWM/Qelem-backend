import { useState, useEffect } from "react";
import { useTheme } from "../../context/ThemeContext";
import { ChevronDown } from "lucide-react";
import SkeletonFAQCard from "./skeleton/SkeletonFAQCard";

export default function FAQSection() {
  const { theme } = useTheme();

  const [faqs, setFaqs] = useState([]);
  const [activeCategory, setActiveCategory] = useState(null);
  const [openQuestion, setOpenQuestion] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fetch FAQs from backend
  useEffect(() => {
    const fetchFAQs = async () => {
      try {
        setLoading(true);
        const res = await fetch("https://qelem-backend.onrender.com/api/faqs");
        const data = await res.json();

        if (!res.ok) throw new Error("Failed to fetch FAQs");

        // Group FAQs by category
        const grouped = data.reduce((acc, faq) => {
          if (!acc[faq.category]) acc[faq.category] = [];
          acc[faq.category].push(faq);
          return acc;
        }, {});

        const formatted = Object.keys(grouped).map((cat) => ({
          category: cat,
          questions: grouped[cat].map((q) => ({
            question: q.question,
            answer: q.answer,
          })),
        }));

        setFaqs(formatted);
        setActiveCategory(formatted[0]?.category || null);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchFAQs();
  }, []);

  const handleCategoryClick = (category) => {
    setActiveCategory(category);
    setOpenQuestion(null);
  };

  const handleQuestionClick = (index) => {
    setOpenQuestion(openQuestion === index ? null : index);
  };

  const currentFaq = faqs.find((f) => f.category === activeCategory);

  // if (loading) return <p className="text-center py-16">Loading FAQs...</p>;

  if (loading) {
  return (
    <section
      className="py-16 px-4 md:px-12"
      style={{ backgroundColor: theme.colors.background }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Heading Skeleton */}
        <div className="text-center mb-12">
          <div
            className="h-6 w-1/4 mx-auto rounded mb-3"
            style={{ backgroundColor: theme.colors.hero3 + "35" }}
          />
          <div
            className="h-8 w-1/2 mx-auto rounded mb-2"
            style={{ backgroundColor: theme.colors.hero3 + "25" }}
          />
          <div
            className="h-4 w-1/3 mx-auto rounded"
            style={{ backgroundColor: theme.colors.hero3 + "20" }}
          />
        </div>

        {/* Skeleton FAQ */}
        <SkeletonFAQCard />
      </div>
    </section>
  );
}


  if (!faqs.length) return <p className="text-center py-16">No FAQs available.</p>;

  return (
    <section
      className="py-16 px-4 mb-20 md:px-12"
      style={{ backgroundColor: theme.colors.background }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <p className="font-semibold mb-2" style={{ color: theme.colors.primary }}>
            FAQ
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-2">Frequently Asked Questions</h2>
          <p className="text-gray-400">
            If you could not find an answer to your questions, please contact our customer support
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          {/* Categories */}
          <div className="md:w-1/4 flex flex-col gap-4">
  {faqs.map((cat) => {
    const isActive = cat.category === activeCategory;

    return (
      <button
        key={cat.category}
        onClick={() => handleCategoryClick(cat.category)}
        className={`text-left px-4 py-2 rounded-md transition-all duration-300 ${
          isActive
            ? "text-white shadow-md"
            : "bg-white text-black hover:bg-gray-100"
        }`}
        style={
          isActive
            ? { backgroundColor: theme.colors.primary }
            : {}
        }
      >
        {cat.category}
      </button>
    );
  })}
</div>


          {/* Questions */}
          <div className="md:w-3/4 flex flex-col gap-4">
            {currentFaq?.questions.map((q, idx) => (
              <div
                key={idx}
                className="rounded-md overflow-hidden"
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
