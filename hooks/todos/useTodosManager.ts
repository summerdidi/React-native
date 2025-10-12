import { useTodoStore } from "@/store/todoStore";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import * as api from "../../api";
import { Todo } from "../../api";

export const useTodosManager = () => {
  const queryClient = useQueryClient();
  const { filter, setFilter } = useTodoStore();

  const {
    data: todos = [],
    isLoading,
    isError,
    error,
  } = useQuery<Todo[], Error>({
    queryKey: ["todos", filter],
    queryFn: () => api.getTodos(filter),
  });

  const { mutate: addTodo, isPending: isAdding } = useMutation<
    Todo,
    Error,
    Omit<Todo, "id">
  >({
    mutationFn: api.addTodo,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
    },
  });

  const { mutate: deleteTodo, isPending: isDeleting } = useMutation<
    void,
    Error,
    number
  >({
    mutationFn: api.deleteTodo,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
    },
  });

  const { mutate: toggleTodo, isPending: isToggling } = useMutation<
    Todo,
    Error,
    { id: number; completed: boolean }
  >({
    mutationFn: ({ id, completed }) => api.toggleTodo(id, completed),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
    },
  });

  return {
    todos,
    isLoading,
    isError,
    error,

    addTodo,
    isAdding,

    deleteTodo,
    isDeleting,
    toggleTodo,
    isToggling,

    filter,
    setFilter,
  };
};
