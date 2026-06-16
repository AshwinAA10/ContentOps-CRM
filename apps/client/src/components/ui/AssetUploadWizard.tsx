import React, { useState } from 'react';
import { assetService } from '../../services/assetService';
import { motion, AnimatePresence } from 'framer-motion';
import { UploadCloud, X, File, CheckCircle2, ChevronRight, AlertCircle } from 'lucide-react';
import type { Asset } from '@shared/types';

type AssetType = Asset['type'];
type WizardStep = 'file' | 'metadata' | 'success';

export const AssetUploadWizard: React.FC<{ onClose?: () => void; onAssetUploaded?: (asset: any) => void }> = ({ onClose, onAssetUploaded }) => {
  const [step, setStep] = useState<WizardStep>('file');
  const [file, setFile] = useState<File | null>(null);
  const [assetData, setAssetData] = useState<Partial<Asset>>({ name: '', type: 'IMAGE' as AssetType, url: '' });
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isDragActive, setIsDragActive] = useState(false);

  // File handling
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) processFile(selectedFile);
  };

  const processFile = (selectedFile: File) => {
    setFile(selectedFile);
    let type: AssetType = 'DOCUMENT';
    if (selectedFile.type.startsWith('image/')) type = 'IMAGE';
    if (selectedFile.type.startsWith('video/')) type = 'VIDEO';
    if (selectedFile.type.startsWith('audio/')) type = 'AUDIO';
    setAssetData(prev => ({ ...prev, name: selectedFile.name, type }));
    setStep('metadata');
  };

  const handleSubmit = async () => {
    if (!file) return;
    setUploading(true);
    setError(null);
    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('name', assetData.name || '');
      formData.append('type', assetData.type || '');

      const response = await assetService.create(formData);
      if (onAssetUploaded) onAssetUploaded(response);
      setStep('success');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to upload asset');
    } finally {
      setUploading(false);
    }
  };

  // Drag handlers for the modal dropzone
  const onDragOver = (e: React.DragEvent) => { e.preventDefault(); setIsDragActive(true); };
  const onDragLeave = (e: React.DragEvent) => { e.preventDefault(); setIsDragActive(false); };
  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragActive(false);
    if (e.dataTransfer.files?.[0]) processFile(e.dataTransfer.files[0]);
  };

  // Step Content Renderers
  const renderStep = () => {
    switch (step) {
      case 'file':
        return (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
            <div 
              onDragOver={onDragOver} onDragLeave={onDragLeave} onDrop={onDrop}
              className={`mt-4 relative border-2 border-dashed rounded-2xl p-10 flex flex-col items-center justify-center transition-colors ${
                isDragActive ? 'border-indigo-500 bg-indigo-50' : 'border-slate-300 bg-slate-50 hover:bg-slate-100 hover:border-slate-400'
              }`}
            >
              <input type="file" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" onChange={handleFileChange} />
              <div className="w-16 h-16 rounded-full bg-white shadow-sm flex items-center justify-center mb-4 text-indigo-600">
                <UploadCloud size={32} />
              </div>
              <h3 className="text-lg font-semibold text-slate-900">Click or drag file to upload</h3>
              <p className="text-sm text-slate-500 mt-1 text-center">Supports images, videos, audio, and documents up to 50MB.</p>
            </div>
          </motion.div>
        );
      case 'metadata':
        return (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="mt-4 space-y-4">
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 flex items-center space-x-3">
              <File className="text-slate-400" size={24} />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-900 truncate">{file?.name}</p>
                <p className="text-xs text-slate-500">{(file?.size! / 1024 / 1024).toFixed(2)} MB</p>
              </div>
              <button onClick={() => setStep('file')} className="text-xs text-indigo-600 font-medium hover:underline">Change File</button>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Asset Name</label>
              <input
                type="text"
                value={assetData.name || ''}
                onChange={(e) => setAssetData(prev => ({ ...prev, name: e.target.value }))}
                className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Asset Type</label>
              <select
                value={assetData.type || 'IMAGE'}
                onChange={(e) => setAssetData(prev => ({ ...prev, type: e.target.value as AssetType }))}
                className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all bg-white"
              >
                <option value="IMAGE">Image</option>
                <option value="VIDEO">Video</option>
                <option value="DOCUMENT">Document</option>
                <option value="AUDIO">Audio</option>
              </select>
            </div>
            {error && (
              <div className="flex items-center space-x-2 p-3 bg-rose-50 text-rose-700 text-sm rounded-xl border border-rose-200">
                <AlertCircle size={16} /><span>{error}</span>
              </div>
            )}
            <div className="pt-4 flex justify-end space-x-3">
              <button onClick={onClose} className="px-5 py-2 text-slate-600 font-medium hover:bg-slate-100 rounded-xl transition-colors">Cancel</button>
              <button
                onClick={handleSubmit}
                disabled={uploading}
                className={`px-5 py-2 bg-indigo-600 text-white font-medium rounded-xl hover:bg-indigo-700 shadow-sm shadow-indigo-200 transition-all flex items-center space-x-2 ${uploading ? 'opacity-70 cursor-not-allowed' : ''}`}
              >
                {uploading ? (
                  <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /><span>Uploading...</span></>
                ) : (
                  <><span>Upload Asset</span><ChevronRight size={16} /></>
                )}
              </button>
            </div>
          </motion.div>
        );
      case 'success':
        return (
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="mt-8 flex flex-col items-center justify-center text-center pb-4">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-4">
              <CheckCircle2 size={32} />
            </div>
            <h3 className="text-xl font-bold text-slate-900">Upload Complete!</h3>
            <p className="text-slate-500 mt-2 mb-8">Your asset has been added to the library.</p>
            <button onClick={onClose} className="px-6 py-2 bg-slate-900 text-white font-medium rounded-xl hover:bg-slate-800 transition-colors w-full">
              Done
            </button>
          </motion.div>
        );
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-0">
      <motion.div 
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
        onClick={() => !uploading && onClose?.()}
      />
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden relative z-10"
      >
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900">Upload Asset</h2>
          <button onClick={() => !uploading && onClose?.()} className="p-2 text-slate-400 hover:bg-slate-100 rounded-full transition-colors">
            <X size={20} />
          </button>
        </div>
        <div className="p-6">
          <AnimatePresence mode="wait">
            {renderStep()}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};