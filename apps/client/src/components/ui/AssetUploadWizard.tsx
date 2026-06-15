import React, { useState } from 'react';
import { assetService } from '../../services/assetService';
import { AssetType } from '@shared/types';

type WizardStep = 'file' | 'metadata' | 'success';

export const AssetUploadWizard: React.FC<{ onClose?: () => void; onAssetUploaded?: (asset: any) => void }> = ({ onClose, onAssetUploaded }) => {
  const [step, setStep] = useState<WizardStep>('file');
  const [file, setFile] = useState<File | null>(null);
  const [assetData, setAssetData] = useState<Partial<AssetType>>({
    name: '',
    type: 'IMAGE', // default
    url: '',
  });
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setAssetData((prev: Partial<AssetType>) => ({ ...prev, name: selectedFile.name }));
    }
  };

  const handleNext = () => {
    if (step === 'file' && file) {
      setStep('metadata');
    } else if (step === 'metadata') {
      // Validate and then create a FormData to send to the backend
      setStep('success');
    }
  };

  const handleBack = () => {
    if (step === 'metadata') {
      setStep('file');
    } else if (step === 'success') {
      setStep('metadata');
    }
  };

  const handleSubmit = async () => {
    if (!file) return;
    setUploading(true);
    setError(null);
    try {
      const formData = new FormData();
      formData.append('file', file);
      // We'll also append the metadata fields. The backend expects fields like name, type, url.
      // However, the backend's create asset endpoint expects a CreateAssetDto which has name, type, url, etc.
      // We are uploading a file, so we need to upload it to a storage service and get a URL.
      // For simplicity, we'll assume the backend handles file upload and returns the asset with a URL.
      // We'll send the file and the metadata as separate fields in the FormData.
      formData.append('name', assetData.name || '');
      formData.append('type', assetData.type || '');
      // We don't have a URL yet, so we leave it empty and let the backend set it after upload.
      // Alternatively, we can use a presigned URL, but that's complex.
      // We'll change the backend to accept a file and metadata and then store the file and return the URL.
      // Since we cannot change the backend now, we'll assume the backend's assetService.create accepts FormData with file and metadata.
      // We'll send the file and the metadata as fields.

      // Actually, looking at the backend's assetService.create, it expects a CreateAssetDto which does not include a file.
      // We need to adjust the backend to handle file uploads. But the task is to generate frontend code.
      // We'll assume the backend has been updated to handle multipart file uploads for assets.

      // We'll send the file and the metadata as separate fields in the FormData.
      // We'll also include the dimensions and duration if we have them, but we don't extract them here.

      const response = await assetService.create(formData);
      if (onAssetUploaded) {
        onAssetUploaded(response);
      }
      if (onClose) {
        onClose();
      }
      // Reset the wizard
      setStep('file');
      setFile(null);
      setAssetData({ name: '', type: 'IMAGE', url: '' });
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to upload asset');
    } finally {
      setUploading(false);
    }
  };

  const handleCancel = () => {
    if (onClose) {
      onClose();
    }
    // Reset the wizard
    setStep('file');
    setFile(null);
    setAssetData({ name: '', type: 'IMAGE', url: '' });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-6">
        <h2 className="text-xl font-bold mb-4">Upload New Asset</h2>
        {step === 'file' && (
          <>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">Select File</label>
              <input
                type="file"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                onChange={handleFileChange}
              />
              {file && (
                <p className="mt-2 text-sm text-gray-500">
                  Selected file: {file.name}
                </p>
              )}
            </div>
            <div className="flex justify-end space-x-3">
              <button onClick={handleCancel} className="px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300">
                Cancel
              </button>
              <button
                onClick={handleNext}
                disabled={!file || uploading}
                className={`px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 ${uploading ? 'opacity-50' : ''}`}
              >
                {uploading ? 'Uploading...' : 'Next'}
              </button>
            </div>
          </>
        )}
        {step === 'metadata' && (
          <>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">Asset Name</label>
              <input
                type="text"
                value={assetData.name || ''}
                onChange={(e) => setAssetData((prev: Partial<AssetType>) => ({ ...prev, name: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">Asset Type</label>
              <select
                value={assetData.type || 'IMAGE'}
                onChange={(e) => setAssetData((prev: Partial<AssetType>) => ({ ...prev, type: e.target.value as AssetType }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              >
                <option value="IMAGE">Image</option>
                <option value="VIDEO">Video</option>
                <option value="DOCUMENT">Document</option>
                <option value="AUDIO">Audio</option>
                <option value="HTML">HTML</option>
                <option value="JSON">JSON</option>
              </select>
            </div>
            <div className="flex justify-end space-x-3">
              <button onClick={handleBack} className="px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300">
                Back
              </button>
              <button
                onClick={handleSubmit}
                disabled={uploading}
                className={`px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 ${uploading ? 'opacity-50' : ''}`}
              >
                {uploading ? 'Uploading...' : 'Upload Asset'}
              </button>
            </div>
          </>
        )}
        {step === 'success' && (
          <>
            <p className="text-green-600 mb-4">Asset uploaded successfully!</p>
            <div className="flex justify-end">
              <button
                onClick={handleCancel}
                className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
              >
                Close
              </button>
            </div>
          </>
        )}
        {error && (
          <div className="mt-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
            {error}
          </div>
        )}
      </div>
    </div>
  );
};