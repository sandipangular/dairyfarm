const HolidaySetupForm = () => {
  return (
    <form>
      <input  type="text"   name="holidayName"      placeholder="Holiday Name"            />
      <input  type="date"   name="holidayDate"      placeholder="Holiday Date"            />
      <select name="deliveryOnHoliday">
        <option value="no">No Delivery</option>
        <option value="yes">Delivery Available</option>
      </select>
      <select name="billingOnHoliday">
        <option value="no">No Billing</option>
        <option value="yes">Bill as Normal</option>
      </select>
      <input  type="text"   name="note"             placeholder="Note (optional)"         />
      <select name="recurringYearly">
        <option value="true">Repeat Every Year</option>
        <option value="false">One Time Only</option>
      </select>
    </form>
  );
};

export default HolidaySetupForm;