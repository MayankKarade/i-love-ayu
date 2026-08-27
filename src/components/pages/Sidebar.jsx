import { NavLink, useNavigate } from "react-router";

import { AiOutlineFolderOpen } from "react-icons/ai";
import { IoMdHelpCircleOutline } from "react-icons/io";
import {
  MdAutoStories,
  MdDashboard,
  MdLogout,
  MdOutlineQuiz,
  MdOutlineSchool,
  MdOutlineSettings,
} from "react-icons/md";

const portalLinks = [
  {
    label: "Dashboard",
    path: "/student/dashboard",
    icon: MdDashboard,
  },
  {
    label: "My Courses",
    path: "/student/courses",
    icon: MdOutlineSchool,
  },
  {
    label: "Learning Path",
    path: "/student/learning-path",
    icon: MdAutoStories,
  },
  {
    label: "Practice Exams",
    path: "/student/practice-quiz",
    icon: MdOutlineQuiz,
  },
  {
    label: "Resources",
    path: "/student/resources",
    icon: AiOutlineFolderOpen,
  },
  {
    label: "Settings",
    path: "/student/settings",
    icon: MdOutlineSettings,
  },
];

const Sidebar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Apne project ke actual storage keys yahan remove karo.
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login", { replace: true });
  };

  const getNavLinkClass = ({ isActive }) => {
    return `
      group flex h-12 w-full items-center justify-start gap-[18px]
      rounded-xl px-4
      text-sm font-bold
      outline-none
      transition-colors duration-200
      focus-visible:ring-2 focus-visible:ring-bg-primary/30
      ${
        isActive
          ? "bg-sidebar-button text-text-forth"
          : "text-text-secondary hover:bg-sidebar-button/60 hover:text-text-forth"
      }
    `;
  };

  return (
    <aside
      className="
        hidden h-full w-[287px] flex-col items-start
        gap-2 border-r-2 border-r-[#EFF6E9]
        bg-bg-muted px-6 py-6
        md:flex
      "
    >
      {/* Student profile */}
      <div className="flex items-center gap-4 px-4 pb-8 pt-2">
        <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full">
          <img
            src="/images/dashboard/profile-avatar.png"
            alt="Student profile"
            className="h-full w-full object-cover"
          />
        </div>

        <div className="min-w-0">
          <h6 className="truncate text-sm font-bold text-text-primary">
            Student Portal
          </h6>

          <p className="truncate text-xs text-text-forth">Premium Plan</p>
        </div>
      </div>

      {/* Student portal navigation */}
      <nav className="flex w-full flex-col gap-1" aria-label="Student portal">
        {portalLinks.map(({ label, path, icon: Icon }) => (
          <NavLink key={path} to={path} className={getNavLinkClass}>
            {({ isActive }) => (
              <>
                <Icon
                  aria-hidden="true"
                  className={`
                    h-6 w-6 shrink-0 transition-colors duration-200
                    ${
                      isActive
                        ? "text-text-forth"
                        : "text-text-secondary group-hover:text-text-forth"
                    }
                  `}
                />

                <span className="truncate">{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Resume learning and secondary actions */}
      <div className="flex w-full flex-col gap-8 py-20">
        <NavLink
          to="/student/courses/current"
          className="
            flex w-full items-center justify-center
            rounded-xl bg-bg-forth py-3
            text-sm font-semibold text-white
            outline-none
            transition-colors duration-200
            hover:bg-bg-hover-primary
            focus-visible:ring-2 focus-visible:ring-bg-primary/30
          "
        >
          Resume Learning
        </NavLink>

        <div className="h-0.5 w-full bg-bg-third/30" />

        <div className="flex flex-col gap-1">
          <NavLink to="/student/help-center" className={getNavLinkClass}>
            {({ isActive }) => (
              <>
                <IoMdHelpCircleOutline
                  aria-hidden="true"
                  className={`
                    h-6 w-6 shrink-0 transition-colors duration-200
                    ${
                      isActive
                        ? "text-text-forth"
                        : "text-text-secondary group-hover:text-text-forth"
                    }
                  `}
                />

                <span>Help Center</span>
              </>
            )}
          </NavLink>

          <button
            type="button"
            onClick={handleLogout}
            className="
              group flex h-12 w-full items-center
              gap-4 rounded-xl px-4
              text-sm font-semibold text-text-secondary
              outline-none
              transition-colors duration-200
              hover:bg-sidebar-button/60 hover:text-text-forth
              focus-visible:ring-2 focus-visible:ring-bg-primary/30
            "
          >
            <MdLogout
              aria-hidden="true"
              className="
                h-6 w-6 shrink-0 text-text-secondary
                transition-colors duration-200
                group-hover:text-text-forth
              "
            />

            <span>Logout</span>
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
