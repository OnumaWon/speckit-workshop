import React, { useState, useRef } from 'react'
import { Upload, X } from 'lucide-react'
import './PhotoUpload.css'

const PhotoUpload = ({ onUpload }) => {
  const [isDragOver, setIsDragOver] = useState(false)
  const [selectedFiles, setSelectedFiles] = useState([])
  const fileInputRef = useRef(null)

  const handleDragOver = (e) => {
    e.preventDefault()
    setIsDragOver(true)
  }

  const handleDragLeave = (e) => {
    e.preventDefault()
    setIsDragOver(false)
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setIsDragOver(false)
    const files = Array.from(e.dataTransfer.files)
    handleFiles(files)
  }

  const handleFileSelect = (e) => {
    const files = Array.from(e.target.files)
    handleFiles(files)
  }

  const handleFiles = (files) => {
    const validFiles = files.filter(file => file.type.startsWith('image/'))
    setSelectedFiles(validFiles)
    
    // Process files for upload
    validFiles.forEach(file => {
      const reader = new FileReader()
      reader.onload = (e) => {
        const photo = {
          id: `upload-${Date.now()}-${Math.random()}`,
          title: file.name.replace(/\.[^/.]+$/, ''),
          url: e.target.result,
          date: new Date().toISOString().slice(0, 7), // YYYY-MM format
          file: file
        }
        onUpload(photo)
      }
      reader.readAsDataURL(file)
    })
  }

  const removeFile = (index) => {
    setSelectedFiles(prev => prev.filter((_, i) => i !== index))
  }

  const openFileDialog = () => {
    fileInputRef.current.click()
  }

  return (
    <div className="photo-upload">
      <input
        type="file"
        ref={fileInputRef}
        multiple
        accept="image/*"
        onChange={handleFileSelect}
        style={{ display: 'none' }}
      />
      
      <div
        className={`upload-area ${isDragOver ? 'drag-over' : ''}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={openFileDialog}
      >
        <Upload size={48} className="upload-icon" />
        <p>Drag & drop photos here or click to browse</p>
        <p className="upload-hint">Supports JPG, PNG, GIF files</p>
      </div>

      {selectedFiles.length > 0 && (
        <div className="selected-files">
          <h4>Selected Files ({selectedFiles.length})</h4>
          <div className="file-list">
            {selectedFiles.map((file, index) => (
              <div key={index} className="file-item">
                <span className="file-name">{file.name}</span>
                <span className="file-size">{(file.size / 1024 / 1024).toFixed(2)} MB</span>
                <button
                  className="remove-file"
                  onClick={(e) => {
                    e.stopPropagation()
                    removeFile(index)
                  }}
                >
                  <X size={16} />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default PhotoUpload