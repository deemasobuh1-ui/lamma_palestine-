import { NavLink } from "react-router-dom";
function WorkshopNavigation() {
  return (
    <div className="flex flex-wrap justify-center gap-6 p-5">


      <NavLink
        to="/workshops"
        end
        className={({ isActive }) =>
          isActive
            ? "text-[#702D3D] font-bold border-b-2 border-[#702D3D] pb-2"
            : "text-[#49372F] pb-2"
        }
      >
        جميع الورشات
      </NavLink> 
      <NavLink
        to="/workshops/city"
        className={({ isActive }) =>
          isActive
            ? "text-[#702D3D] font-bold border-b-2 border-[#702D3D] pb-2"
            : "text-[#49372F] pb-2"
        }
      >
        حسب المدينة
      </NavLink>

      <NavLink
        to="/workshops/type"
        className={({ isActive }) =>
          isActive
            ? "text-[#702D3D] font-bold border-b-2 border-[#702D3D] pb-2"
            : "text-[#49372F] pb-2"
        }
      >
        حسب نوع الحرفة
      </NavLink>
    </div>
  );
}

export default WorkshopNavigation;