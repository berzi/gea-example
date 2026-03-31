import {Store} from "@geajs/core";

interface Notification {
  id: string;
  type: "success";
  text: string;
}

type NotificationParameter = Omit<Notification, "id"> & { id?: string };

class NotificationsStore extends Store {
  protected __stack: Notification[] = [
    {id: "test1", type: "success", text: "Test notification 1"},
    {id: "test2", type: "success", text: "Test notification 2"},
  ];

  /**
   * Returns the lifetime of a notification..
   *
   * @return {number} The duration value in milliseconds.
   */
  get duration(): number {
    return 5_000;
  }

  get stack(): Notification[] {
    return this.__stack;
  }

  /**
   * Emit a notification and schedule its automatic removal.
   * The notification's ID, if provided, ensures multiple notifications with the same ID are not queued at the same time.
   *
   * @param {Notification & { id?: string }} notification - The notification object to emit. If an ID is not provided, a unique ID will be generated.
   * @return {void} Does not return a value.
   */
  emit(notification: NotificationParameter): void {
    const id = notification.id ?? crypto.randomUUID();

    this.__stack.push({...notification, id});
    console.log(`added ${id}`, this.__stack);
  }

  remove(id: string): void {
    this.__stack = this.__stack.filter(notification => notification.id !== id);
    console.log(`removed ${id}`, this.__stack);
  }
}

export default new NotificationsStore();
