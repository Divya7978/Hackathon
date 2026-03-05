import React, { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Upload, File, X } from 'lucide-react'

function ImageUploadZone({ onFileSelected, preview }) {
  const fileInputRef = useRef(null)
  const [isDragActive, setIsDragActive] = useState(false)

  const handleDrag = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setIsDragActive(true)
    } else if (e.type === "dragleave") {
      setIsDragActive(false)
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragActive(false)

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      onFileSelected(e.dataTransfer.files[0])
    }
  }

  return (
    <motion.div
      onDragEnter={handleDrag}
      onDragLeave={handleDrag}
      onDragOver={handleDrag}
      onDrop={handleDrop}
      animate={{ scale: isDragActive ? 1.02 : 1 }}
      className={`border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition-all ${
        isDragActive
          ? 'border-blue-500 bg-blue-500 bg-opacity-10'
          : 'border-slate-600 hover:border-blue-500'
      }`}
      onClick={() => fileInputRef.current?.click()}
    >
      <Upload size={48} className="mx-auto mb-4 text-blue-500" />
      <h3 className="text-xl font-semibold mb-2">Drop image here or click to upload</h3>
      <p className="text-gray-400 text-sm mb-4">Supported formats: JPG, PNG, WebP (Max 10MB)</p>

      {preview && (
        <div className="mt-6 relative inline-block">
          <img src={preview} alt="Preview" className="max-w-xs rounded-lg shadow-lg" />
          <button
            onClick={(e) => {
              e.stopPropagation()
              onFileSelected(null)
            }}
            className="absolute top-2 right-2 bg-red-500 p-2 rounded-lg hover:bg-red-600"
          >
            <X size={20} />
          </button>
        </div>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={(e) => e.target.files && onFileSelected(e.target.files[0])}
        className="hidden"
      />
    </motion.div>
  )
}

export default ImageUploadZone