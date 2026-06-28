import React, { useEffect, useMemo, useRef, useState } from 'react';
import classNames from 'classnames';

import {
  isTodoStatusOption,
  TodoStatusOption,
  TodoStatusOptions,
} from './types/TodoStatusOption';
import { Todo } from './types/Todo';

import { Footer } from './components/Footer';
import { TodoList } from './components/TodoList';
import { NewTodoForm } from './components/NewTodoForm';
import { usePersistantState } from './util/usePersistantState';

export const App: React.FC = () => {
  const [todos, setTodos] = usePersistantState<Todo[]>('all-todos', []);
  const [filter, setFilter] = useState<TodoStatusOption>(TodoStatusOptions.ALL);
  const [error, setError] = useState('');
  const [newTodoFocused, setNewTodoFocused] = useState(true);
  const newTodoField = useRef<HTMLInputElement>(null);

  const setDisappearingError = (msg: string, timeout: number = 3000) => {
    setError(msg);
    setTimeout(() => setError(''), timeout);
  };

  const handleToggleAll = () => {
    setTodos(current => {
      const newCompleted = current.every(todo => todo.completed) ? false : true;

      return current.map(todo =>
        todo.completed == newCompleted
          ? todo
          : { ...todo, completed: newCompleted },
      );
    });
  };

  const getWindowHash = (): TodoStatusOption => {
    const hash = window.location.hash.slice(2);

    return isTodoStatusOption(hash)
      ? (hash as TodoStatusOption)
      : TodoStatusOptions.ALL;
  };

  useEffect(() => {
    const handleHashChange = () => setFilter(getWindowHash());

    window.addEventListener('hashchange', handleHashChange);
    setFilter(getWindowHash());

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    if (newTodoFocused) {
      newTodoField.current?.focus();
    }
  }, [newTodoFocused, todos.length]);

  const visibleTodos = useMemo(() => {
    switch (filter) {
      case TodoStatusOptions.ACTIVE:
        return todos.filter(t => !t.completed);
      case TodoStatusOptions.COMPLETED:
        return todos.filter(t => t.completed);
      default:
        return todos;
    }
  }, [todos, filter]);

  const toggleButtonActive = useMemo(() => {
    return todos.length === todos.filter(t => t.completed).length;
  }, [todos]);
  const renderTodosList = !!todos.length;

  return (
    <div className="todoapp">
      <h1 className="todoapp__title">todos</h1>

      <div className="todoapp__content">
        <header className="todoapp__header">
          {renderTodosList && (
            <button
              type="button"
              onClick={handleToggleAll}
              className={classNames('todoapp__toggle-all', {
                active: toggleButtonActive,
              })}
              data-cy="ToggleAllButton"
            />
          )}

          <NewTodoForm
            setTodos={setTodos}
            setError={setError}
            setDisappearingError={setDisappearingError}
            newTodoRef={newTodoField}
          />
        </header>

        <TodoList
          visibleTodos={visibleTodos}
          setTodos={setTodos}
          setNewTodoFocused={setNewTodoFocused}
        />

        {!!todos.length && (
          <Footer allTodos={todos} setTodos={setTodos} currentFilter={filter} />
        )}
      </div>

      <div
        data-cy="ErrorNotification"
        className={classNames(
          'notification is-danger is-light has-text-weight-normal',
          { hidden: !error },
        )}
      >
        <button
          data-cy="HideErrorButton"
          type="button"
          className="delete"
          onClick={() => setError('')}
        />
        {error}
      </div>
    </div>
  );
};
