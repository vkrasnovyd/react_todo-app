import { TodoItem } from '../TodoItem';
import { Todo } from '../../types/Todo';
import { StateSetter } from '../../types/StateSetter';

interface Props {
  visibleTodos: Todo[];
  setTodos: StateSetter<Todo[]>;
  setNewTodoFocused: StateSetter<boolean>;
}

export const TodoList: React.FC<Props> = ({
  visibleTodos,
  setTodos,
  setNewTodoFocused,
}) => (
  <section className="todoapp__main" data-cy="TodoList">
    {visibleTodos.map((todo: Todo) => (
      <TodoItem
        key={todo.id}
        todo={todo}
        setTodos={setTodos}
        setNewTodoFocused={setNewTodoFocused}
      />
    ))}
  </section>
);
