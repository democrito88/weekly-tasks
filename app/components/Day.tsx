import Task from "./Task";

interface DayProps {
    dayName: string;
    backgroundColor?: string;
    tasks: TaskProps[];
}

interface TaskProps {
    hour: string;
    title: string | null;
    backgroundColor?: string;
}

const Tasks: TaskProps[] = [
    {
        hour: "06h",
        title: "Café-da-manhã"
    },
    {
        hour: "07h",
        title: "Lixo"
    },
    {
        hour: "15h",
        title: "Varrer a casa"
    },
    {
        hour: "16h",
        title: "Fazer o jantar"
    },
    {
        hour: "17h",
        title: ""
    },
    {
        hour: "18h",
        title: ""
    },
];

const Day = ({ dayName, backgroundColor, tasks }: DayProps) => {
    return (
        <div className="flex flex-col items-start gap-2 justify-center">
            <h3 className="text-xl mx-auto">{dayName}</h3>
            <div className={`p-1 rounded-md border-2 border-gray-600 flex flex-col gap-1 ${backgroundColor ? `${backgroundColor}` : ''}`}>
                {tasks.map((task) => (
                    <Task key={task.hour} 
                    hour={`${task.hour}`}
                    title={task.title === "" ? "_________________" : task.title} />
                ))}
            </div>
        </div>
    );
}

export default Day;