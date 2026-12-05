export class UserForm {
  constructor(public parent: Element) {}

  eventsMap(): { [key: string]: () => void } {
    return {
      "click:button": this.onButtonClick,
      "mouseenter:h1": this.onHeaderHover
    };
  }

  onHeaderHover(): void {
    console.log("Header was hovered");
  }

  onButtonClick(): void {
    console.log("Button was clicked");
  }

  template(): string {
    return `
      <div>
        <h1>User Form</h1>
        <input />
        <button>Save</button>
      </div>
    `;
  }

  bindEvents(fragmment: DocumentFragment): void {
    const eventsMap = this.eventsMap();

    for (let eventKey in eventsMap) {
      const [eventName, selector] = eventKey.split(":");

      fragmment.querySelectorAll(selector).forEach((element) => {
        element.addEventListener(eventName, eventsMap[eventKey]);
      });
    }
  }

  render(): void {
    const templateElement = document.createElement("template");
    templateElement.innerHTML = this.template();

    this.bindEvents(templateElement.content);

    this.parent.append(templateElement.content);
  }
}
