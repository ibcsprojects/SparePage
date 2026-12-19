// Passes a file dropped on the homepage to the Word or PDF tool page. The file waits in this
// browser's IndexedDB until the next page takes it, and is deleted as it is taken. It never
// leaves the computer. (site/pdf-check/app.js has its own copy of takeFile.)

function withStore<T>(mode: IDBTransactionMode, use: (store: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    const open = indexedDB.open('sparepage-handoff', 1)
    open.onupgradeneeded = () => open.result.createObjectStore('files')
    open.onerror = () => reject(open.error)
    open.onsuccess = () => {
      const db = open.result
      const tx = db.transaction('files', mode)
      const req = use(tx.objectStore('files'))
      // Resolve on commit, not on the request, so a page change right after cannot lose the write.
      tx.oncomplete = () => {
        db.close()
        resolve(req.result)
      }
      tx.onerror = tx.onabort = () => {
        db.close()
        reject(tx.error)
      }
    }
  })
}

export const putFile = (file: File) => withStore('readwrite', (s) => s.put(file, 'file'))

/** The file the homepage left for this page, if it sent the visitor here (`?from=home`). */
export async function takeFile(): Promise<File | undefined> {
  if (new URLSearchParams(location.search).get('from') !== 'home') return undefined
  history.replaceState(null, '', location.pathname + location.hash)
  return withStore<File | undefined>('readwrite', (s) => {
    const req = s.get('file')
    s.delete('file')
    return req
  })
}
