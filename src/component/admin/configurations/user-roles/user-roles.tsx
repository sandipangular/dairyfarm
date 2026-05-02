const UserRolesForm = () => {
  return (
    <form>
      <input  type="text"   name="roleName"         placeholder="Role Name (e.g. Admin)"  />
      <textarea             name="description"      placeholder="Role Description"        />

      {/* Permissions checklist */}
      <label><input type="checkbox" name="perm_view"    /> View Records   </label>
      <label><input type="checkbox" name="perm_add"     /> Add Records    </label>
      <label><input type="checkbox" name="perm_edit"    /> Edit Records   </label>
      <label><input type="checkbox" name="perm_delete"  /> Delete Records </label>
      <label><input type="checkbox" name="perm_report"  /> View Reports   </label>
      <label><input type="checkbox" name="perm_payment" /> Manage Payment </label>
      <label><input type="checkbox" name="perm_config"  /> Configurations </label>

      <select name="isActive">
        <option value="true">Active</option>
        <option value="false">Inactive</option>
      </select>
    </form>
  );
};

export default UserRolesForm;