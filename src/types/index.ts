export interface Task {
  _id: string;
  title: String;
  description: String;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate: Date;
}

export enum TaskStatus {
  TODO = "Todo",
  IN_PROGRESS = "In Progress",
  DONE = "Done",
}

export enum TaskPriority {
  LOW = "Low",
  MEDIUM = "Medium",
  HIGH = "High",
}
