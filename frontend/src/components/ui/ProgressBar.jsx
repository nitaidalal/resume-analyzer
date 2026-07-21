const ProgressBar = ({ value }) => {
  return (
    <div className="mt-4 h-3 w-full rounded-full bg-slate-200 overflow-hidden">
      <div
        className="h-full rounded-full bg-indigo-600 transition-all duration-700"
        style={{
          width: `${value}%`,
        }}
      />
    </div>
  );
};

export default ProgressBar;
