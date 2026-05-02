const MilkQuantityForm = () => {
  return (
    <form>
      <input  type="number" name="morningDefault"    placeholder="Morning Default Qty (L)" />
      <input  type="number" name="eveningDefault"    placeholder="Evening Default Qty (L)" />
      <input  type="number" name="weekendQty"        placeholder="Weekend Qty (L)"         />
      <input  type="number" name="minQty"            placeholder="Min Quantity (L)"        />
      <input  type="number" name="maxQty"            placeholder="Max Quantity (L)"        />
      <select name="quantityChangeAllowed">
        <option value="yes">Customer Can Change Qty</option>
        <option value="no">Fixed Quantity</option>
      </select>
      <input  type="number" name="quantityChangeDeadlineHrs" placeholder="Change Deadline (hours before delivery)" />
    </form>
  );
};
export default MilkQuantityForm;