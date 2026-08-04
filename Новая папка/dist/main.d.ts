declare let box: HTMLElement | null;
declare let add: HTMLElement | null;
declare let dialogAdd: HTMLDialogElement | null;
declare let formAdd: HTMLFormElement | null;
declare let cancel: HTMLElement | null;
declare let dialogEdit: HTMLDialogElement | null;
declare let formEdit: HTMLFormElement | null;
declare let closeI: HTMLElement | null;
declare let dialogInfo: HTMLDialogElement | null;
declare let infoImage: HTMLImageElement | null;
declare let infoName: HTMLElement | null;
declare let infoDesc: HTMLElement | null;
declare let closeInfo: HTMLElement | null;
declare const url = "https://to-dos-api.softclub.tj/api/to-dos";
declare const image_url = "https://to-dos-api.softclub.tj/images/";
interface IImages {
    "id": number;
    "imageName": string;
}
interface IObj {
    "id": number;
    "isCompleted": boolean;
    "images": IImages[];
    "name": string;
    "description": string;
}
declare function get(): Promise<void>;
declare function addUser(newUser: FormData): Promise<void>;
declare function showUsers(data: IObj[]): void;
declare function showInfo(el: IObj): void;
declare function deleteUser(id: number): Promise<void>;
declare function editUser(edited: IObj): Promise<void>;
//# sourceMappingURL=main.d.ts.map