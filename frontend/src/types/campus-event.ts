export type Category = "Seminer" | "Atölye" | "Söyleşi" | "Yarışma";

export const CATEGORIES: Category[] = ["Seminer", "Atölye", "Söyleşi", "Yarışma"];

export interface CampusEvent {
  _id: string;
  title: string;
  category: Category;
  date: string;
  time: string;
  location: string;
  description: string;
  capacity: number;
  owner: string;
}
