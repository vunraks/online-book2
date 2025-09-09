import Sidebar from "./components/Sidebar";
import Main from "./components/Main";

function App() {
  const students = [
    { avatar: "https://i.pravatar.cc/50?img=1", name: "Петров Петр", subject: "Математика", grade: "5" },
    { avatar: "https://i.pravatar.cc/50?img=2", name: "Сидоров Сидор", subject: "Физика", grade: "4" },
    { avatar: "https://i.pravatar.cc/50?img=3", name: "Алексеев Алексей", subject: "Химия", grade: "3" },
    { avatar: "https://i.pravatar.cc/50?img=4", name: "Николаев Николай", subject: "История", grade: "5" },
  ];

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <Main students={students} />
    </div>
  );
}

export default App;
