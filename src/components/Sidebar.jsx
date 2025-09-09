import logo from "../assets/image.png";
import { Home, User, Settings, BookOpen, LogOut } from "lucide-react";
import SidebarButton from "./SidebarButton";
import styles from "./Sidebar.module.css";

function Sidebar() {
  return (
    <div className={`${styles.sidebar} flex flex-col h-screen w-64 bg-gray-100 p-4`}>
      {/* Логотип */}
      <div className="mb-6 flex justify-center">
        <img src={logo} alt="Логотип" className="w-16 h-16" />
      </div>

      {/* Кнопки меню */}
      <div className="flex flex-col gap-2 color">
        <SidebarButton icon={Home} label="Главная" />
        <SidebarButton icon={User} label="Профиль" />
        <SidebarButton icon={BookOpen} label="Предметы" />
        <SidebarButton icon={Settings} label="Настройки" />
        <SidebarButton icon={User} label="Ученики" />
      </div>

      {/* Кнопка выхода снизу */}
      <div className="mt-auto">
        <SidebarButton icon={LogOut} label="Выход" />
      </div>
    </div>
  );
}

export default Sidebar;
