const TimeSlotForm = () => {
  return (
    <form>
      <input  type="text"   name="slotName"         placeholder="Slot Name (e.g. Morning)" />
      <input  type="time"   name="startTime"        placeholder="Start Time"               />
      <input  type="time"   name="endTime"          placeholder="End Time"                 />
      <select name="shift">
        <option value="morning">Morning</option>
        <option value="evening">Evening</option>
      </select>
      <input  type="number" name="maxOrders"        placeholder="Max Orders in Slot"       />
      <select name="isActive">
        <option value="true">Active</option>
        <option value="false">Inactive</option>
      </select>
    </form>
  );
};

export default TimeSlotForm;