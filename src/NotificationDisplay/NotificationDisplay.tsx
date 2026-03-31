import {Component} from "@geajs/core";
import NotificationsStore from "../notifications-store";
import "./NotificationDisplay.css";

export default class NotificationDisplay extends Component {
  template() {
      return (
        <div class="notification-stack">
          {NotificationsStore.stack.map((notification) => (
            <div key={notification.id}
                 data-id={notification.id}
                 class={`notification ${notification.type}`}
                 data-duration={NotificationsStore.duration}>
              {notification.text}
            </div>
          ))}
        </div>
      );
  }

  onAfterRender() {
    super.onAfterRender();

    document.querySelectorAll(".notification").forEach((notification) => {
      notification.addEventListener("animationend", () => {
        if (!(notification instanceof HTMLElement) || notification.dataset.id === undefined) return;

        NotificationsStore.remove(notification.dataset.id)
        notification.remove();
      })
    })
  }
}
