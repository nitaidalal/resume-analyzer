import {
  FaFileAlt,
  FaInfoCircle,
  FaClipboardList,
  FaCommentDots,
  FaArrowCircleRight,
} from "react-icons/fa";

import AnalysisCard from "./AnalysisCard";
import Badge from "../ui/Badge";

const priorityColor = {
  High: "red",
  Medium: "amber",
  Low: "green",
};

const InvalidDocument = ({ analysis }) => {
  return (
    <div className="mt-10 space-y-8">
      {/* Header */}

      <AnalysisCard title="Document Analysis" icon={<FaInfoCircle />}>
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h2 className="text-2xl font-bold">{analysis.document.title}</h2>

            <p className="mt-3 text-slate-600 leading-7">
              {analysis.document.message}
            </p>
          </div>

          <Badge color="red">Not a Resume</Badge>
        </div>
      </AnalysisCard>

      {/* Summary */}

      <AnalysisCard title="Summary" icon={<FaFileAlt />}>
        <p className="leading-8 text-slate-700">{analysis.summary}</p>
      </AnalysisCard>

      {/* Action Plan */}

      <AnalysisCard title="How to Fix It" icon={<FaClipboardList />}>
        <div className="space-y-4">
          {analysis.actionPlan.map((item, index) => (
            <div key={index} className="rounded-xl border border-slate-200 p-5">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">{item.action}</h3>

                <Badge color={priorityColor[item.priority]}>
                  {item.priority}
                </Badge>
              </div>

              <p className="mt-3 text-slate-600">{item.reason}</p>
            </div>
          ))}
        </div>
      </AnalysisCard>

      {/* Overall Feedback */}

      <AnalysisCard title="Overall Feedback" icon={<FaCommentDots />}>
        <div className="flex gap-3">
          <FaArrowCircleRight className="mt-1 text-indigo-600 flex-shrink-0" />

          <p className="leading-8 text-slate-700">{analysis.overallFeedback}</p>
        </div>
      </AnalysisCard>
    </div>
  );
};

export default InvalidDocument;
