import React from 'react';
import { Todo } from '../types/Todo';

export const TodosContext = React.createContext<Todo[]>([]);
