import UserManagementList from "../../../Components/userManagementTable/userManagementTable";

function UserManagement() {
  return (
    <div>
      <div className="pl-6 text-[25px] font-bold">Quản lý người dùng</div>
      <div className="p-4 bg-[#dddddd] m-6 flex flex-row">
        <UserManagementList />
      </div>
    </div>
  );
}

export default UserManagement;
