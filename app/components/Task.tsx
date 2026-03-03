import React from 'react';
import { BsApp } from "react-icons/bs";

interface TaskProps {
    hour: string;
    title: string | null;
}

const Task: React.FC<TaskProps> = ({ hour, title }) => {
  return (
    <div className='flex flex-col gap-0 my-0.5'>
        <div className={`my-3 task flex flex-row items-center gap-0.5`}>
            <BsApp size={24} />
            <p>{hour}</p>
        </div>
        <p>{title}</p>
    </div>
  );
};

export default Task;