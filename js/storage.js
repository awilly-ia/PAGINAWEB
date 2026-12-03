const STORAGE_KEY = "maison-wm-catalog";

export function saveList(dataList) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(dataList));
}

export function loadList() {
    const rawData = localStorage.getItem(STORAGE_KEY);
    return rawData ? JSON.parse(rawData) : null;
}