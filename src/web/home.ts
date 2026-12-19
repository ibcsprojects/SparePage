// Scripts for the homepage: the file drop, which hands a Word or PDF file to its tool page
// (the file stays in this browser), smoothed wheel scrolling and the scroll sequence.

import { putFile } from './handoff'
import { mountScrollSequence } from './scrollSequence'
import { smoothWheel } from './smoothScroll'

const drop = document.getElementById('drop')!
const input = document.getElementById('file') as HTMLInputElement
const status = document.getElementById('status')!

async function handleFile(file: File | undefined) {
  if (!file) return
  const tool = /\.docx$/i.test(file.name) ? 'docx-fix/' : /\.pdf$/i.test(file.name) || file.type === 'application/pdf' ? 'pdf-check/' : null
  if (!tool) {
    status.classList.add('is-error')
    status.textContent = /\.doc$/i.test(file.name)
      ? 'That is an older .doc file. In Word, choose File, then Save As, and pick the .docx format.'
      : 'Please choose a Word (.docx) or PDF file.'
    return
  }
  status.classList.remove('is-error')
  status.textContent = `Opening ${file.name}…`
  try {
    await putFile(file)
    location.href = tool + '?from=home'
  } catch {
    // ponytail: no IndexedDB (rare); the tool page has its own file picker.
    location.href = tool
  }
}

input.addEventListener('change', () => void handleFile(input.files?.[0]))
for (const type of ['dragenter', 'dragover']) {
  drop.addEventListener(type, (e) => {
    e.preventDefault()
    drop.classList.add('is-over')
  })
}
for (const type of ['dragleave', 'drop']) drop.addEventListener(type, () => drop.classList.remove('is-over'))
drop.addEventListener('drop', (e) => {
  e.preventDefault()
  void handleFile((e as DragEvent).dataTransfer?.files?.[0])
})

smoothWheel()
mountScrollSequence(document.getElementById('about')!)
