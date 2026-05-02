const MilkSettingsForm = () => {
  return (
    <form>
      <select name="milkType">
        <option value="cow">Cow Milk</option>
        <option value="buffalo">Buffalo Milk</option>
        <option value="mixed">Mixed</option>
      </select>
      <input  type="number" name="defaultFatPercent"  placeholder="Default Fat %"         />
      <input  type="number" name="defaultSnfPercent"  placeholder="Default SNF %"         />
      <input  type="number" name="minFatAccepted"     placeholder="Min Fat Accepted"       />
      <input  type="number" name="maxFatAccepted"     placeholder="Max Fat Accepted"       />
      <select name="measurementUnit">
        <option value="liter">Litre</option>
        <option value="kg">Kilogram</option>
      </select>
      <select name="collectionTime">
        <option value="morning">Morning</option>
        <option value="evening">Evening</option>
        <option value="both">Both</option>
      </select>
    </form>
  );
};
export default MilkSettingsForm;