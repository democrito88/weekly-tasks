'use client';
import { useParams } from "next/navigation";
import Day from "../../components/Day";
import horarios from "../../json/horarios.json";

interface DayProps {
  dayName: string;
  backgroundColor?: string;
}

export default function Home() {
  const params = useParams();
  const id = params.id as string;
  console.log(id, horarios);

  return (
    <main className="h-[210mm] w-[297mm] p-4 border-1 border-gray-600">
      <div className="flex justify-between">
        <h1 className="text-2xl font-bold my-1 mx-auto">Tarefas semanais</h1>
        <img src={(horarios as any)[id]?.avatar} className='w-[50px] h-[50px] rounded' />
        <p>{(horarios as any)[id]?.name}</p>
      </div>
      <div className="flex flex-row gap-3 items-start">
        {(horarios as any)[id]?.days.map((day: any) => (
          <Day key={day.dayName} 
          dayName={day.dayName} 
          backgroundColor={day.backgroundColor} 
          tasks={day.tasks}/>
        ))}
      </div>
    </main>
  );
}
