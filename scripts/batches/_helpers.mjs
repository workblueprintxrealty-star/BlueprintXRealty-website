/** Shared shorthand for batch files: units/facts as tuples, sensible defaults. */
export const ik = (s, n, id) => ({ url: `https://ik.imagekit.io/BlueprintXRealty/blueprintx/properties/${s}/${s}-${n}_${id}.jpg` });
export const READY = "Ready to Move";
export const UC = "Under Construction";
export const mk = ({ units = [], facts = [], rera = "", ...o }) => ({
  kind: "primary",
  rera,
  ...o,
  units: units.map(([type, carpet, price]) => ({ type, carpet, price })),
  facts: facts.map(([label, value]) => ({ label, value })),
});
