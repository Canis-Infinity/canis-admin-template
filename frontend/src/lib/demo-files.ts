const databaseName = "admin-studio-demo-files-v1"
function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(databaseName, 1)
    request.onupgradeneeded = () => {
      request.result.createObjectStore("files")
    }
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(new Error("無法開啟本機檔案儲存。"))
    request.onblocked = () =>
      reject(new Error("檔案資料庫被其他分頁占用，請關閉其他分頁後重試。"))
  })
}
export async function loadDemoFiles(): Promise<File[]> {
  const db = await openDatabase()
  try {
    return await new Promise((resolve, reject) => {
      const request = db
        .transaction("files", "readonly")
        .objectStore("files")
        .get("uploads")
      request.onsuccess = () => {
        const result: unknown = request.result
        if (result === undefined) resolve([])
        else if (
          Array.isArray(result) &&
          result.every((file) => file instanceof File) &&
          result.length <= 3
        )
          resolve(result)
        else reject(new Error("本機檔案資料格式錯誤，請至偏好設定重設。"))
      }
      request.onerror = () => reject(new Error("無法讀取本機檔案。"))
    })
  } finally {
    db.close()
  }
}
export async function saveDemoFiles(files: File[]) {
  const db = await openDatabase()
  try {
    await new Promise<void>((resolve, reject) => {
      const transaction = db.transaction("files", "readwrite")
      transaction.objectStore("files").put(files, "uploads")
      transaction.oncomplete = () => resolve()
      transaction.onerror = () =>
        reject(new Error("無法保存檔案，請確認瀏覽器儲存空間。"))
      transaction.onabort = () => reject(new Error("檔案儲存已中止。"))
    })
  } finally {
    db.close()
  }
}
