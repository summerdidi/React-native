import axios from "axios";

const baseURL = "http://10.0.2.2:3001";

const apiClient = axios.create({
  baseURL: baseURL,
});

export interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

export type FilterType = "all" | "completed" | "incompleted";

//GET
export const getTodos = async (filter: FilterType = "all"): Promise<Todo[]> => {
  let url = "/todos";
  if (filter === "completed") {
    url += "?completed=true";
  } else if (filter === "incompleted") {
    url += "?completed=false";
  }
  const { data } = await apiClient.get(url);
  return data;
};

//POST
export const addTodo = async (newTodo: Omit<Todo, "id">): Promise<Todo> => {
  const { data } = await apiClient.post("/todos", newTodo);
  return data;
};

//DELETE
export const deleteTodo = async (id: number): Promise<void> => {
  await apiClient.delete(`/todos/${id}`);
};

//PATCH
export const toggleTodo = async (
  id: number,
  completed: boolean
): Promise<Todo> => {
  const { data } = await apiClient.patch(`/todos/${id}`, { completed });
  return data;
};
