import katex from "katex";

const FORMULA =
  "R = 0.35 \\cdot M + 1.5 \\cdot \\min(P, 20) + 0.10 \\cdot H + 2.0 \\cdot \\sqrt{T_x^2 + T_y^2} + V";

export default function RiskFormula() {
  const html = katex.renderToString(FORMULA, {
    throwOnError: false,
    displayMode: true,
  });

  return (
    <div
      className="risk-formula overflow-x-auto py-2 text-yellow-300"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
