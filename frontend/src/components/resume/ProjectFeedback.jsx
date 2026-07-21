import { FaFolderOpen } from "react-icons/fa";
import AnalysisCard from "./AnalysisCard";

const ProjectFeedback = ({ projects }) => {
  return (
    <AnalysisCard title="Project Feedback" icon={<FaFolderOpen />}>
      <div className="space-y-5">
        {projects.map((project, index) => (
          <div key={index} className="rounded-xl border border-slate-200 p-5">
            <h3 className="text-lg font-semibold">{project.projectName}</h3>

            <div className="mt-4">
              <h4 className="font-medium text-green-600">Strengths</h4>

              <ul className="mt-2 list-disc pl-5">
                {project.strengths.map((strength, i) => (
                  <li key={i}>{strength}</li>
                ))}
              </ul>
            </div>

            <div className="mt-4">
              <h4 className="font-medium text-amber-600">Improvements</h4>

              <ul className="mt-2 list-disc pl-5">
                {project.improvements.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="mt-5 rounded-lg bg-slate-50 p-4">
              <p>{project.feedback}</p>
            </div>
          </div>
        ))}
      </div>
    </AnalysisCard>
  );
};

export default ProjectFeedback;
