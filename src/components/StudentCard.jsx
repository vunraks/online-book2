import styles from "./StudentCard.module.css";

function StudentCard({ avatar, name, subject, grade }) {
  return (
    <div className={`${styles.card} flex items-center gap-4 p-3 border-b`}>
      <img src={avatar} alt={name} className="w-10 h-10 rounded-full" />
      <div className="flex-1">
        <p className="font-medium">{name}</p>
        <p className="text-sm text-neutral-900">{subject}</p>
      </div>
      <span className="text-lg font-bold">{grade}</span>
    </div>
  );
}

export default StudentCard;
