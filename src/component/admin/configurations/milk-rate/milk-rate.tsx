const MilkRateForm = () => {
  return (
    <form>
      <select name="milkType">
        <option value="cow">Cow Milk</option>
        <option value="buffalo">Buffalo Milk</option>
      </select>
      <input  type="number" name="ratePerLitre"      placeholder="Rate Per Litre (₹)"      />
      <input  type="number" name="ratePerKg"         placeholder="Rate Per Kg (₹)"         />
      <input  type="date"   name="effectiveFrom"     placeholder="Effective From Date"      />
      <input  type="date"   name="effectiveTo"       placeholder="Effective To Date"        />
      <select name="billingCycle">
        <option value="daily">Daily</option>
        <option value="weekly">Weekly</option>
        <option value="monthly">Monthly</option>
      </select>
      <select name="rateType">
        <option value="fixed">Fixed Rate</option>
        <option value="fatBased">Fat Based Rate</option>
      </select>
      <input  type="number" name="discountPercent"   placeholder="Discount % (optional)"   />
    </form>
  );
};

export default MilkRateForm;