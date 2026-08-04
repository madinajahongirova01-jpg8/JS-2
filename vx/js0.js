import { get } from "./data.js";
import { markOn, showCards } from "./dom.js";

markOn("main");
showCards(document.getElementById("grid"), get());
