const TermChart = ({ data }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      {data.map((item, index) => (
        <div key={index} className="flex flex-col items-center">
          <div className="w-16 h-16 bg-blue-100 flex items-center justify-center rounded-full">
            <span className="text-xl font-semibold text-blue-700">
              {item.completed}%
            </span>
          </div>
          <p className="mt-2 text-gray-700">{item.term}</p>
        </div>
      ))}
    </div>
  );
};

export default TermChart;
