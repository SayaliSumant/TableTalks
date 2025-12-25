import type { Menu } from "../../components/Menu/Menu.types";

export interface MenuPageProps {
  menu: Menu[];
//   onEditCategory?: (category: string) => void;
//   onDeleteCategory?: (category: string) => void;
//   onEditDish?: (category: string, dishName: string) => void;
//   onDeleteDish?: (category: string, dishName: string) => void;
}

export type Action = {
    type: 'MENU_FETCHED',
    menu: Menu[];
}
