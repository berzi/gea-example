import {Component} from "@geajs/core";
import "./ItemInput.css";
import ItemsStore from "../items-store";
import {addAnimationClass} from "../style-utils";


export default class ItemInput extends Component {
  itemTextarea: HTMLTextAreaElement | null = null;

  template(): string {
    return (
      <section class="send-item-panel">
        <textarea ref={this.itemTextarea} class="send-item-textarea" placeholder="What's on your mind?" autofocus onkeydown={(e: KeyboardEvent) => {
          if (e.key === "Enter" && e.ctrlKey) {
            e.preventDefault();
            this.trySubmitItem();
          }
        }} />

        <div class="actions">
          <button class="button-primary send-item-button" onclick={this.trySubmitItem}>
            Capture
          </button>
        </div>
      </section>
    );
  }

  trySubmitItem(): void {
    if (!this.itemTextarea) return;

    this.itemTextarea.focus();

    if (!this.itemTextarea.value.match(/\w/)) {
      addAnimationClass(this.itemTextarea, "error");
      return;
    }

    ItemsStore.submitItem(this.itemTextarea.value.trim());
    addAnimationClass(this.itemTextarea, "success", (element) => {
      element.value = "";
    });
  }
}
