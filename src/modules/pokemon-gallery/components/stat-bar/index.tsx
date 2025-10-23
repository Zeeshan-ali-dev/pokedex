const StatBar: React.FC<{ label: string; value: number }> = ({
  label,
  value,
}) => {
  return (
    <div>
      <div className="flex justify-between text-sm mb-1">
        <span className="capitalize text-gray-300">{label}</span>
        <span className="text-gray-400">{value}</span>
      </div>
      <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-green-400 via-blue-500 to-purple-500 rounded-full transition-all duration-700"
          style={{ width: `${Math.min(value, 100)}%` }}
        />
      </div>
    </div>
  );
};

export default StatBar;
