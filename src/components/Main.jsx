import StudentCard from "./StudentCard";
import ActionButton from "./ActionButton";
import styles from "./Main.module.css";

function Main({ students }) {
  return (
    <div className={`${styles.main} flex-1 p-6`}>
      {/* Профиль */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-xl font-bold text-neutral-950">Иванов Иван Иванович</h2>
          <p className="text-white">Группа: ИС-21</p>
        </div>
        <img
          src="https://abrakadabra.fun/uploads/posts/2022-02/1644169638_1-abrakadabra-fun-p-avatarka-s-ulibkoi-1.jpg"
          alt="profile"
          className="w-15 h-15 rounded-full"
        />
      </div>

      {/* Кнопка фильтрации */}
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-neutral-950">Список учеников</h3>
        <button className="px-4 py-2 bg-gray-200 rounded-md hover:bg-gray-300">
          Фильтровать
        </button>
      </div>

      {/* Ученики */}
      <div className=" text-neutral-950 v">
        {students.map((s, i) => (
          <StudentCard
            key={i}
            avatar={s.avatar}
            name={s.name}
            subject={s.subject}
            grade={s.grade}
          />
        ))}
      </div>

      {/* Кнопки управления */}
      <div className="flex gap-3 mt-4 text">
        <ActionButton label="Добавить" type="primary" />
        <ActionButton label="Редактировать" type="primary" />
        <ActionButton label="Удалить" type="danger" />
      </div>
    </div>
  );
}

export default Main;
