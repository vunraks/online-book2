import styles from "./Sidebar.module.css";

function SidebarButton({ icon: Icon, label, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`${styles.sidebarBtn} flex items-center gap-2 px-4 py-2 w-full hover:bg-gray-200 rounded-md`}
    >
      <Icon className="w-5 h-5" />
      <span>{label}</span>
    </button>
  );
}

export default SidebarButton;
