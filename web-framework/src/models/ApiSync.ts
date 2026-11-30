import axios, { AxiosPromise } from "axios";

// Interface to ensure that the generic type T has an id property
// This is necessary for the Sync class to work correctly with objects that may or may not have an id hence the optional id property in the HasId interface.
interface HasId {
  id?: number;
}

export class ApiSync<T extends HasId> {
  constructor(public rootUrl: string) {}

  fetch(id: number): AxiosPromise {
    return axios.get(`${this.rootUrl}/${id}`);
  }

  save(data: T): AxiosPromise {
    const { id } = data;

    if (id) {
      return axios.put(`${this.rootUrl}/${id}`, data);
    } else {
      return axios.post(this.rootUrl, data);
    }
  }
}
