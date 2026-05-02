const DeliverySetupForm = () => {
  return (
    <form>
      <select name="deliveryType">
        <option value="home">Home Delivery</option>
        <option value="pickup">Pickup Point</option>
        <option value="both">Both</option>
      </select>
      <input  type="number" name="deliveryRadius"    placeholder="Delivery Radius (km)"   />
      <input  type="text"   name="deliveryAreas"     placeholder="Delivery Areas / Zones"  />
      <select name="deliveryDays">
        <option value="all">All Days</option>
        <option value="weekdays">Weekdays Only</option>
        <option value="custom">Custom</option>
      </select>
      <input  type="number" name="minOrderQuantity"  placeholder="Min Order Quantity (L)"  />
      <input  type="number" name="maxOrderQuantity"  placeholder="Max Order Quantity (L)"  />
      <input  type="text"   name="deliveryNote"      placeholder="Delivery Instructions"   />
    </form>
  );
};

export default DeliverySetupForm;