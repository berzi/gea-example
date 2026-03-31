import { Store } from "@geajs/core";
import NotificationsStore from "./notifications-store";

class ItemsStore extends Store {
  items: string[] = [];

  submitThought(thought: string) {
    this.items.push(thought);

    NotificationsStore.emit({
      type: "success",
      text: "Saved!",
    });
  }
}

export default new ItemsStore();
