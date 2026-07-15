import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import { useTasks } from '../context/TaskContext';
import { useToast } from '../context/ToastContext';
import TaskCard from './TaskCard';
import EmptyState from './EmptyState';

const TaskList = ({ tasks }) => {
  const { reorderTasks } = useTasks();
  const { addToast } = useToast();

  const onDragEnd = async (result) => {
    if (!result.destination) return;

    const items = Array.from(tasks);
    const [reordered] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reordered);

    try {
      await reorderTasks(items);
    } catch (err) {
      addToast('Failed to reorder tasks', 'error');
    }
  };

  if (tasks.length === 0) {
    return <EmptyState message="No tasks match your filters" />;
  }

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <Droppable droppableId="task-list">
        {(provided) => (
          <div className="task-list" ref={provided.innerRef} {...provided.droppableProps}>
            {tasks.map((task, index) => (
              <Draggable key={task._id} draggableId={task._id} index={index}>
                {(provided) => (
                  <TaskCard task={task} provided={provided} />
                )}
              </Draggable>
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </DragDropContext>
  );
};

export default TaskList;
