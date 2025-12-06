const ActivityItem = ({ item }) => {
  return (
    <div className="border-b pb-3">
      <p className="font-medium">{item.student}</p>
      <p className="text-gray-600 text-sm">{item.action}</p>
      <p className="text-gray-400 text-xs">{item.time}</p>
    </div>
  );
};

export default ActivityItem;
