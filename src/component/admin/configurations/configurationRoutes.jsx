import React, { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import GeneralSettingsForm from "./general-settings/generalSettings";
import DeliveryBoy from "./delivery-boys/delivery-boys";
import DeliverySetupForm from "./delivery-setup/delivery-setup";
import TimeSlot from "./delivery-time-slot/delivery-time-slot";
import HolidaySetup from "./HolidaySetup/HolidaySetup";
import MilkQuantity from "./milk-quantity/milk-quantity";
import MilkRate from "./milk-rate/milk-rate";
import MilkSettingsForm from "./milk-settings/milkSettings";

import PaymentSettings from "./payment-settings/payment-settings";
import UserRolesForm from "./user-roles/user-roles";

import GeneralSettingsFormAddEdit from '../configurations/general-settings/general-settings-add-edit/general-settings-add-edit';
import MilkSettingsAddEdit from '../configurations/milk-settings/milk-setting-add-edit/milk-setting-add-edit';
import DeliverySetupFormAddEdit from '../configurations/delivery-setup/delivery-setup-add-edit/delivery-setup-add-edit';
import MilkQuantityFormAddEdit from '../configurations/milk-quantity/milk-quantity-add-edit/milk-quantity-add-edit';
import MilkRateFormAddEdit from '../configurations/milk-rate/milk-rate-add-edit/milk-rate-add-edit';
import DeliveryBoyFormAddEdit from '../configurations/delivery-boys/delivery-boys-add-edit/delivery-boys-add-edit';
import TimeSlotFormAddEdit from "./delivery-time-slot/delivery-time-slot-add-edit/delivery-time-slot-add-edit";
import PaymentSettingsFormAddEdit from './payment-settings/payment-settings-add-edit/payment-settings-add-edit';
import HolidaySetupFormAddEdit from './HolidaySetup/HolidaySetup-add-edit/HolidaySetup-add-edit';

const ConfigurationRoutes = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Routes>
        <Route index element={<GeneralSettingsForm />} />
        <Route path="general" element={<GeneralSettingsForm />} />
        <Route path="general/add-edit" element={<GeneralSettingsFormAddEdit />} />

        <Route path="milk-settings" element={<MilkSettingsForm />} />
        <Route path="milk-settings/add-edit" element={<MilkSettingsAddEdit />} />

        <Route path="delivery" element={<DeliverySetupForm />} />
        <Route path="delivery/add-edit" element={<DeliverySetupFormAddEdit />} />

        <Route path="milk-quantity" element={<MilkQuantity />} />
        <Route path="milk-quantity/add-edit" element={<MilkQuantityFormAddEdit />} />

        <Route path="milk-rate" element={<MilkRate />} />
        <Route path="milk-rate/add-edit" element={<MilkRateFormAddEdit />} />

        <Route path="delivery-boys" element={<DeliveryBoy />} />
        <Route path="delivery-boys/add-edit" element={<DeliveryBoyFormAddEdit />} />

        <Route path="time-slot" element={<TimeSlot />} />
        <Route path="time-slot/add-edit" element={<TimeSlotFormAddEdit />} />


        <Route path="payment" element={<PaymentSettings />} />
        <Route path="payment/add-edit" element={<PaymentSettingsFormAddEdit />} />

        <Route path="holiday" element={<HolidaySetup />} />
        <Route path="holiday/add-edit" element={<HolidaySetupFormAddEdit />} />
        
        <Route path="roles" element={<UserRolesForm />} />
      </Routes>
    </Suspense>
  );
};
export default ConfigurationRoutes;
