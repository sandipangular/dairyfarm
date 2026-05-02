const PaymentSettingsForm = () => {
  return (
    <form>
      <select name="paymentMode">
        <option value="cash">Cash</option>
        <option value="upi">UPI</option>
        <option value="bank">Bank Transfer</option>
        <option value="all">All Methods</option>
      </select>
      <input  type="text"   name="upiId"            placeholder="UPI ID"                  />
      <input  type="text"   name="bankName"         placeholder="Bank Name"               />
      <input  type="text"   name="accountNumber"    placeholder="Account Number"          />
      <input  type="text"   name="ifscCode"         placeholder="IFSC Code"               />
      <select name="billingCycle">
        <option value="daily">Daily</option>
        <option value="weekly">Weekly</option>
        <option value="monthly">Monthly</option>
      </select>
      <input  type="number" name="dueDays"          placeholder="Payment Due Days"        />
      <select name="autoReminderSMS">
        <option value="true">Send SMS Reminder</option>
        <option value="false">No Reminder</option>
      </select>
    </form>
  );
};

export default PaymentSettingsForm;