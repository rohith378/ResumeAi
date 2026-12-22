import { getDocument, GlobalWorkerOptions } from 'pdfjs-dist'
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url'

GlobalWorkerOptions.workerSrc = workerUrl

export default async function pdfToText(file) {
  const task = getDocument({ data: await file.arrayBuffer() })
  try {
    const pdf = await task.promise
    const pages = []
    for (let number = 1; number <= pdf.numPages; number++) {
      const page = await pdf.getPage(number)
      const { items } = await page.getTextContent()
      pages.push(items.map(item => item.str || '').join(' '))
      page.cleanup()
    }
    const text = pages.join('\n').trim()
    if (!text) throw new Error('Choose a PDF with selectable text. Scanned pages need text recognition first.')
    return text
  } finally {
    await task.destroy()
  }
}
