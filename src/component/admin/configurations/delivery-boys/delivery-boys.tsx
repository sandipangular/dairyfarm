const DeliveryBoyForm = () => {
  return (
    <form>
      <input  type="text"   name="name"             placeholder="Full Name"               />
      <input  type="text"   name="mobile"           placeholder="Mobile Number"           />
      <input  type="email"  name="email"            placeholder="Email (optional)"        />
      <input  type="text"   name="address"          placeholder="Address"                 />
      <select name="assignedZone">
        <option value="">Select Zone</option>
        <option value="zone1">Zone 1</option>
        <option value="zone2">Zone 2</option>
      </select>
      <select name="shift">
        <option value="morning">Morning</option>
        <option value="evening">Evening</option>
        <option value="both">Both</option>
      </select>
      <input  type="text"   name="vehicleNumber"    placeholder="Vehicle Number"          />
      <input  type="file"   name="photo"                                                  />  {/* Photo */}
      <select name="isActive">
        <option value="true">Active</option>
        <option value="false">Inactive</option>
      </select>
    </form>
  );
};

export default DeliveryBoyForm;