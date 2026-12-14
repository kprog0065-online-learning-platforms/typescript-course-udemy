import { View } from "./View";
import { User, UserProps } from "../models/User";
import { UserForm } from "./UserForm";
import { UserShow } from "./UserShow";

export class UserEdit extends View<User, UserProps> {
  regionsMap(): { [key: string]: string } {
    return {
      userShow: ".user-show",
      userForm: ".user-form",
    };
  }

  onRender(): void {
    const userShow = this.regions.userShow;
    const userForm = this.regions.userForm;

    if (!userShow || !userForm) {
      throw new Error("Regions were not mapped. Check regionsMap().");
    }

    new UserShow(userShow, this.model).render();
    new UserForm(userForm, this.model).render();
  }

  template(): string {
    return `
      <div>
        <div class="user-show"></div>
        <div class="user-form"></div>
      </div>
    `;
  }
}
