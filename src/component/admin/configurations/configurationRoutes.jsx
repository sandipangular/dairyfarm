import React, { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import GeneralSettingsForm from "./general-settings/generalSettings";
import DeliveryBoyForm from "./delivery-boys/delivery-boys";
import DeliverySetupForm from "./delivery-setup/delivery-setup";
import TimeSlotForm from "./delivery-time-slot/delivery-time-slot";
import HolidaySetupForm from "./holiday-setup/holiday-setup";
import MilkQuantityForm from "./milk-quantity/milk-quantity";
import MilkRateForm from "./milk-rate/milk-rate";
import MilkSettingsForm from "./milk-settings/milkSettings";
import PaymentSettingsForm from "./payment-settings/payment-settings";
import UserRolesForm from "./user-roles/user-roles";

import GeneralSettingsFormAddEdit from '../configurations/general-settings/general-settings-add-edit/general-settings-add-edit';

const ConfigurationRoutes = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Routes>
        <Route index element={<GeneralSettingsForm />} />
        <Route path="general" element={<GeneralSettingsForm />} />
        <Route path="general/add-edit" element={<GeneralSettingsFormAddEdit />} />

        <Route path="milk-settings" element={<MilkSettingsForm />} />
        <Route path="delivery" element={<DeliverySetupForm />} />
        <Route path="milk-quantity" element={<MilkQuantityForm />} />
        <Route path="milk-rate" element={<MilkRateForm />} />
        <Route path="delivery-boys" element={<DeliveryBoyForm />} />
        <Route path="time-slot" element={<TimeSlotForm />} />
        <Route path="payment" element={<PaymentSettingsForm />} />
        <Route path="holiday" element={<HolidaySetupForm />} />
        <Route path="roles" element={<UserRolesForm />} />
      </Routes>
    </Suspense>
  );
};
export default ConfigurationRoutes;
