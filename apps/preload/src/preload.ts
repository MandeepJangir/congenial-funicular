import { contextBridge } from "electron";

contextBridge.exposeInMainWorld("royalElegance", {
  version: "0.1.0"
});
