export type DeviceSignals = { reduced:boolean; fine:boolean; desktop:boolean; cores:number; memory?:number; saveData?:boolean };
export function performanceMode(d:DeviceSignals) {
 const lite=d.reduced||d.cores<=4||(d.memory!==undefined&&d.memory<=4)||!!d.saveData;
 return {lite,smooth:!lite&&d.fine,parallax:!lite&&d.fine&&d.desktop,cursor:!lite&&d.fine&&d.desktop};
}
