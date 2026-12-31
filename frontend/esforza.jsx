import React from "react";
import { createRoot } from "react-dom/client";
import configureStore from "./store/store";
import Root from "./components/root";

document.addEventListener("DOMContentLoaded", () => {
  let store;
  if (window.currentUser) {
    const { currentUser } = window;
    store = configureStore({
      entities: { users: { [currentUser.id]: currentUser } },
      session: { id: currentUser.id },
    });
    delete window.currentUser;
  } else {
    store = configureStore();
  }

  createRoot(document.getElementById("root")).render(<Root store={store} />);
});
