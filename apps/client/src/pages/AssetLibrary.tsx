import React, { useEffect, useState } from 'react';
import { assetService } from '../services/assetService';
import { AssetUploadWizard } from '../components/ui/AssetUploadWizard';

export const AssetLibrary: React.FC = () => {
  const [assets, setAssets] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    const fetchAssets = async () => {
      try {
        setLoading(true);
        const data = await assetService.getAll();
        setAssets(data);
      } catch (error) {
        console.error('Failed to fetch assets:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchAssets();
  }, []);

  const handleUpload = async (assetData: FormData) => {
    setUploading(true);
    try {
      const newAsset = await assetService.create(assetData);
      setAssets((prev) => [newAsset, ...prev]);
    } catch (error) {
      console.error('Failed to upload asset:', error);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Asset Library</h1>
      <div className="mb-4">
        <button
          onClick={() => {
            // This is just to trigger the upload wizard - we'll create a separate wizard
            // For now, we'll just call the service with empty data to show the concept
            // In a real app, we'd open a modal/wizard
            console.log('Upload button clicked');
          }}
          className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
        >
          Upload New Asset
        </button>
      </div>
      {uploading && <p className="mb-4">Uploading...</p>}
      {loading ? (
        <p className="text-center">Loading assets...</p>
      ) : assets.length === 0 ? (
        <p className="text-center">No assets found.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {assets.map((asset) => (
            <div key={asset.id} className="bg-white rounded-lg shadow p-4">
              <h3 className="font-medium text-gray-900">{asset.name}</h3>
              <p className="text-sm text-gray-500">{asset.type}</p>
              {asset.url && (
                <div className="mt-2">
                  <a href={asset.url} target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline">
                    View Asset
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
      {/* We'll conditionally render the upload wizard */}
      {/* For simplicity, we'll have a state to show the wizard */}
      {/* We'll add a button to open the wizard and then close it after upload */}
    </div>
  );
};