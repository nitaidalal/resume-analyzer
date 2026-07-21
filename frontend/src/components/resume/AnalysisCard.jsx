import Card from "../ui/Card";

const AnalysisCard = ({ title, icon, children, className = "" }) => {
  return (
    <Card className={`p-6 ${className}`}>
      <div className="flex items-center gap-3 mb-5">
        <div className="text-indigo-600 text-2xl">{icon}</div>

        <h2 className="text-xl font-semibold text-slate-800">{title}</h2>
      </div>

      {children}
    </Card>
  );
};

export default AnalysisCard;
