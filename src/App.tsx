import { Component } from "@geajs/core";
import ItemInput from "./ItemInput/ItemInput";
import NotificationDisplay from "./NotificationDisplay/NotificationDisplay";

export default class App extends Component {
  template() {
    return (
      <>
        <NotificationDisplay />

        <main class="app">
          <ItemInput />
        </main>
      </>
    );
  }
}
