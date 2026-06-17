import React, { useEffect, useState, useCallback } from 'react';
import { assetService } from '../services/assetService';
import { AssetToolbar, ViewType } from '../components/assets/AssetToolbar';
import { AssetCard } from '../components/assets/AssetCard';
import { AssetListView } from '../components/assets/AssetListView';
import { AssetSidebar } from '../components/assets/AssetSidebar';
import { BulkActionsBar } from '../components/assets/BulkActionsBar';
import { AssetUploadWizard } from '../components/ui/AssetUploadWizard';
import { VideoMetadataSidebar } from '../components/assets/VideoMetadataSidebar';
import { motion, AnimatePresence } from 'framer-motion';
import { UploadCloud, Plus } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { useToast } from '../components/ui/Toast';
import { Skeleton } from '../components/ui/Skeleton';
import { useSearchParams } from 'react-router-dom';

export const AssetLibrary: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [assets, setAssets] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Read view from URL, default to 'grid'
  const urlView = (searchParams.get('view') as ViewType) || 'grid';
  const [view, setView] = useState<ViewType>(urlView);

  // Sync view to URL when it changes
  const handleViewChange = (newView: ViewType) => {
    setView(newView);
    setSearchParams(prev => {
      prev.set('view', newView);
      return prev;
    });
  };

  const [isWizardOpen, setIsWizardOpen] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [activeFolder, setActiveFolder] = useState('All Assets');
  const [sidebarAsset, setSidebarAsset] = useState<any | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (searchParams.get('upload') === 'true') {
      setIsWizardOpen(true);
      setSearchParams(prev => {
        prev.delete('upload');
        return prev;
      }, { replace: true });
    }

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

  // Selection handlers
  const handleToggleSelect = (id: string) => {
    setSelectedIds(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const handleSelectAll = (ids: string[]) => {
    setSelectedIds(ids);
  };

  // Drag and drop handlers
  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    if (!isDragging) setIsDragging(true);
  }, [isDragging]);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      setIsWizardOpen(true);
    }
  }, []);

  return (
    <div className="flex h-[calc(100vh-80px)] overflow-hidden bg-white rounded-2xl border border-premium-border shadow-premium-sm">
      {/* Sidebar - Left Pane */}
      <AssetSidebar activeFolder={activeFolder} onSelectFolder={setActiveFolder} />

      {/* Main Content - Right Pane */}
      <div 
        className="flex-1 flex flex-col relative overflow-hidden"
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        {/* Header & Toolbar */}
        <div className="p-6 pb-0 shrink-0">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h1 className="text-2xl font-bold text-slate-900 tracking-tight">{activeFolder}</h1>
              <p className="text-sm text-slate-500 mt-1">Manage, organize, and enhance your digital media</p>
            </div>
            <Button 
              variant="primary" 
              leftIcon={<Plus size={18} />} 
              onClick={() => {
                toast('Opening asset uploader...', 'info');
                setIsWizardOpen(true);
              }}
              className="shadow-lg shadow-indigo-200"
            >
              Upload Assets
            </Button>
          </div>

          <AssetToolbar 
            view={view} 
            onViewChange={handleViewChange} 
            onUploadClick={() => setIsWizardOpen(true)} 
          />
        </div>

        {/* Scrollable Asset Area */}
        <div className="flex-1 overflow-y-auto custom-scrollbar p-6 pt-0">
          {loading ? (
            <div className={`grid gap-6 ${view === 'grid' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5' : 'grid-cols-1'}`}>
              {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                <div key={i} className="flex flex-col space-y-3">
                  <Skeleton className={view === 'list' ? 'h-16 w-full' : 'aspect-square w-full'} />
                  {view !== 'list' && (
                    <div className="space-y-2">
                      <Skeleton variant="text" className="w-3/4" />
                      <Skeleton variant="text" className="w-1/2" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <AnimatePresence mode="wait">
              <motion.div
                key={view}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="pb-24" // Extra padding for bulk actions bar
              >
                {view === 'list' ? (
                  <AssetListView 
                    data={assets} 
                    selectedIds={selectedIds}
                    onToggleSelect={handleToggleSelect}
                    onSelectAll={handleSelectAll}
                  />
                ) : (
                  <div className={`grid gap-6 ${view === 'grid' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5' : 'columns-1 sm:columns-2 lg:columns-3 xl:columns-4 2xl:columns-5 gap-6 space-y-6'}`}>
                    {assets.map((asset) => (
                      <div key={asset.id} className={view === 'masonry' ? 'break-inside-avoid' : ''}>
                        <AssetCard 
                          asset={asset} 
                          isSelected={selectedIds.includes(asset.id)}
                          onToggleSelect={handleToggleSelect}
                          onClick={() => setSidebarAsset(asset)}
                        />
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          )}
        </div>

        {/* Floating Components */}
        <BulkActionsBar 
          selectedCount={selectedIds.length} 
          onClearSelection={() => setSelectedIds([])} 
        />

        {/* Drag & Drop Overlay */}
        <AnimatePresence>
          {isDragging && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-50 bg-indigo-500/10 backdrop-blur-sm border-2 border-dashed border-indigo-500 flex flex-col items-center justify-center m-6 rounded-2xl"
            >
              <div className="bg-white p-6 rounded-full shadow-2xl mb-4 text-indigo-600 animate-bounce">
                <UploadCloud size={48} />
              </div>
              <h2 className="text-2xl font-bold text-indigo-700">Drop files to upload</h2>
              <p className="text-indigo-600/80 font-medium mt-2">Any image, video, or document</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Upload Modal */}
      {isWizardOpen && (
        <AssetUploadWizard 
          onClose={() => setIsWizardOpen(false)} 
          onAssetUploaded={(newAsset) => setAssets(prev => [newAsset, ...prev])}
        />
      )}

      {/* Video Metadata Sidebar */}
      <VideoMetadataSidebar 
        asset={sidebarAsset} 
        onClose={() => setSidebarAsset(null)} 
      />
    </div>
  );
};