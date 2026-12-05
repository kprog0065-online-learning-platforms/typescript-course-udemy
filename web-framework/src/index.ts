import { UserForm } from "./views/UserForm";

const root = document.getElementById("root");

if (!root) {
  throw new Error("Root element not found");
}

const userForm = new UserForm(root);

userForm.render();
