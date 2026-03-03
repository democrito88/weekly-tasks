import React from 'react';
import horarios from "./json/horarios.json";

const Home = () => {
    return (
        <div className="w-full h-[100%] mx-auto p-4 bg-gray-400">
            <main className="container mx-auto p-4 bg-white rounded-b-md">
                    <h1 className="text-2xl font-bold my-1 mx-auto">Tarefas semanais</h1>
                <div className="flex flex-col gap-3 items-start">
                    {horarios.map((horario: any, index: number) => (
                        <div className='flex flex-row gap-1 items-center justify-center'>
                            <a href={`/tabelas/${index}`} key={horario.id} className="flex flex-col items-center">
                                <img src={horario.avatar} className='w-[50px] h-[50px] rounded' />
                                <p className='text-wrap'>{horario.name}</p>
                            </a>
                            <h5 className='text-gray-700'>{`${horario.days.reduce((acc: any, day: any) => acc + day.tasks.length, 0)} tarefas`}</h5>
                        </div>
                    ))}
                </div>
            </main>
        </div>
)};

export default Home;