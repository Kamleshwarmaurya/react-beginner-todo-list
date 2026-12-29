export interface Todo {
  /** Stable, unique id used as the React key (never the array index). */
  id: string;
  text: string;
  done: boolean;
}
