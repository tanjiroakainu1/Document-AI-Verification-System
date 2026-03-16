export async function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result as string)
    reader.onerror = () => reject(reader.error)
    reader.readAsDataURL(file)
  })
}

export async function extractTextFromPdf(file: File): Promise<string> {
  const pdfjsLib = await import('pdfjs-dist')
  const data = await file.arrayBuffer()
  const pdf = await pdfjsLib.getDocument({ data, disableFontFace: true }).promise
  const numPages = pdf.numPages
  const parts: string[] = []
  for (let i = 1; i <= numPages; i++) {
    const page = await pdf.getPage(i)
    const content = await page.getTextContent()
    const text = content.items
      .map((item: unknown) => (item && typeof item === 'object' && 'str' in item ? (item as { str: string }).str : ''))
      .join(' ')
    parts.push(text)
  }
  return parts.join('\n\n').trim() || '[No text could be extracted from PDF]'
}

export function isPdf(file: File): boolean {
  return file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf')
}

export function isImage(file: File): boolean {
  return /^image\/(png|jpeg|jpg|gif|webp)$/i.test(file.type)
}

export function isSupported(file: File): boolean {
  return isPdf(file) || isImage(file)
}
