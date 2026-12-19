import {
  CheckCircle,
  Mail,
  ShieldCheck,
  Skull,
} from 'lucide-react';

export const DetectionContainer = ({ result }) => {
  const risk_level = result
    ? result.prediction === 1
      ? "Critical"
      : "Safe"
    : "";

  return (
    <div className="w-full lg:max-w-[603.33px] h-[350px] pb-2 border border-[#E2E8F0] rounded-md px-5 py-3 mb-3">
      <div className="flex items-center gap-2 py-2">
        <ShieldCheck className="text-white w-7.5 h-7.5" fill="#2563EB" />
        <p className="text-black/90 font-semibold text-xl">Detection Result</p>
      </div>

      {!result ? (
        <div className="flex flex-col justify-center items-center gap-1 pointer-events-none max-w-[590px] h-[270px] bg-[#EFF6FF]/70 rounded-md">
          <div className="flex justify-center items-center bg-slate-600/10 rounded-full w-13 h-13 p-3">
            <Mail className="text-slate-600/40 w-12 h-12" />
          </div>

          <div className="text-center pt-2">
            <p className="font-bold text-[#1E293B]">No result yet</p>
            <span className="text-sm font-medium leading-4 text-[#64748B]/70">
              Submit an email and click "Analyze Email" to see the
              classification result.
            </span>
          </div>
        </div>
      ) : (
        <div
          className={`${
            result.prediction === 1 ? "bg-red-200/20" : "bg-green-200/20"
          } flex flex-col sm:flex-row justify-center sm:items-center gap-4 sm:gap-2 pointer-events-none max-w-[590px] h-[270px] rounded-md`}
        >
          {result.prediction === 1 ? (
            <Skull className="h-7 w-7 sm:w-15 sm:h-15 text-red-900" />
          ) : (
            <CheckCircle className="h-7 w-7 sm:w-15 sm:h-15 text-green-900" />
          )}

          <div className="flex flex-col font-sans">
            <p
              className={`${
                result.prediction === 1
                  ? "text-2xl text-red-900 font-bold"
                  : "text-2xl text-green-900 font-bold"
              }`}
            >
              {result.prediction === 1 ? "Risk Level" : "Safety Level"}:{" "}
              {risk_level}
            </p>

            <p className="text-lg font-medium">Result: {result.result}</p>

            <p className="text-lg font-medium">
              Confidence: {result.confidence}%
            </p>

            <p className="text-lg">
              {result.prediction === 1
                ? "This email has been classified as phishing or suspicious."
                : "This email has been classified as legitimate."}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
