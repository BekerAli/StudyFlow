export type Session = {
  id: number;
  title: string;
  done: boolean;
};

export type SessionFilter = "All" | "Pending" | "Done";