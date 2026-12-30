/**
 * Hidden "website" field that people never see or fill in, but form-filling bots do.
 * The lead action quietly drops any submission where it has a value.
 */
export default function Honeypot() {
  return (
    <div className="hp" aria-hidden="true">
      <label>
        Website
        <input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
      </label>
    </div>
  );
}
