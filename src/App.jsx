import { PDFDocument } from 'pdf-lib'
import React from 'react'

function App() {

  const generatePdf = async (e)=>{
try{
  const files = e.target.files
  const mergePdf = await PDFDocument.create()
  if(files.length < 2)
  {
    alert("choose more files")
    return
  }
   for(const file of files)
   {
    const bytes = await file.arrayBuffer()
    const pdf = await PDFDocument.load(bytes)
    const pages = await mergePdf.copyPages(pdf,pdf.getPageIndices())
    pages.forEach(page=>mergePdf.addPage(page))
   }
    const mergeBytes = await mergePdf.save()
    const blob = new  Blob([mergeBytes],{type:'application/pdf'})
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "merge-pdf.pdf" 
    a.click() 
}catch(err){
alert(err.message)
}

  }

  return (
    <div className='bg-gray-200 h-screen flex items-center justify-center'>
      <div className='bg-white rounded-4xl p-8 shadow-lg w-6/12'>
      <h1 className='text-4xl font-bold'>PDF Merger</h1>
      <button className='relative bg-indigo-600 text-white font-medium px-12 py-3 rounded-lg hover:bg-blue-600 active:scale-80 duration-300 mt-6'>Choose Pdf files
      <input
      type='file'
      multiple
      accept='.pdf'
      className='absolute top-0 left-0 w-full h-full rounded-lg opacity-0'
      onChange={generatePdf}
      />
      </button>
      </div>
    </div>
  )
}

export default App
