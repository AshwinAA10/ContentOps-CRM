import React, { useState, useEffect } from 'react';
import { schedulerService } from '../../services/schedulerService';
import { assetService } from '../../services/assetService';

interface Asset {
  id: string;
  name: string;
  type: string;
}

interface ScheduleFormProps {
  scheduleId?: string;
  onClose: () => void;
  onSave: () => void;
}

export const ScheduleForm: React.FC<ScheduleFormProps> = ({ scheduleId, onClose, onSave }) => {
  const [formData, setFormData] = useState<Partial<any>>({
    name: '',
    assetId: '',
    channelId: '',
    startTime: '',
    endTime: '',
    timezone: 'UTC',
    recurrence: '',
    status: 'PENDING',
  });
  const [assets, setAssets] = useState<Asset[]>([]);
  const [channels, setChannels] = useState<any[]>([]); // We'll fetch channels from a service later
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [initialLoad, setInitialLoad] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [assetsData] = await Promise.all([assetService.getAll()]);
        setAssets(assetsData);
        // We don't have a channel service yet, so we'll leave channels empty for now
        // In a real app, we would fetch channels from a channelService
      } catch (error) {
        console.error('Failed to fetch form data:', error);
      } finally {
        setLoading(false);
        setInitialLoad(false);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    if (scheduleId && !initialLoad) {
      // Fetch the schedule to populate the form
      const fetchSchedule = async () => {
        try {
          setLoading(true);
          const schedules: any = await schedulerService.getAll(); // We don't have a getOne yet
          const found = Array.isArray(schedules)
            ? schedules.find((s: any) => s.id === scheduleId)
            : schedules?.data?.find((s: any) => s.id === scheduleId);
          if (found) {
            setFormData(found);
          }
        } catch (error) {
          console.error('Failed to fetch schedule:', error);
        } finally {
          setLoading(false);
        }
      };

      fetchSchedule();
    }
  }, [scheduleId, initialLoad]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      if (scheduleId) {
        // Update schedule - we don't have an update method yet, so we'll just refetch after create
        // In a real app, we would call an update method
        await schedulerService.create(formData as any); // This is a placeholder
      } else {
        await schedulerService.create(formData as any);
      }
      onSave();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to save schedule');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl p-6">
        <h2 className="text-xl font-bold mb-4">
          {scheduleId ? 'Edit Schedule' : 'New Schedule'}
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Schedule Name
            </label>
            <input
              type="text"
              value={formData.name || ''}
              onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              required
              disabled={loading}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Asset
            </label>
            <select
              value={formData.assetId || ''}
              onChange={(e) => setFormData((prev) => ({ ...prev, assetId: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              required
              disabled={loading}
            >
              <option value="">Select an asset</option>
              {assets.map((asset) => (
                <option key={asset.id} value={asset.id}>
                  {asset.name} ({asset.type})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Channel
            </label>
            <select
              value={formData.channelId || ''}
              onChange={(e) => setFormData((prev) => ({ ...prev, channelId: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              required
              disabled={loading}
            >
              <option value="">Select a channel</option>
              {/* We don't have channel data yet */}
              <option value="">No channels available</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Start Time
              </label>
              <input
                type="datetime-local"
                value={formData.startTime || ''}
                onChange={(e) => setFormData((prev) => ({ ...prev, startTime: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                required
                disabled={loading}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                End Time (optional)
              </label>
              <input
                type="datetime-local"
                value={formData.endTime || ''}
                onChange={(e) => setFormData((prev) => ({ ...prev, endTime: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                disabled={loading}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Timezone
            </label>
            <input
              type="text"
              value={formData.timezone || 'UTC'}
              onChange={(e) => setFormData((prev) => ({ ...prev, timezone: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              disabled={loading}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Recurrence (CRON expression, e.g., "0 9 * * *" for daily at 9 AM)
            </label>
            <input
              type="text"
              value={formData.recurrence || ''}
              onChange={(e) => setFormData((prev) => ({ ...prev, recurrence: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="Leave blank for one-time schedule"
              disabled={loading}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Status
            </label>
            <select
              value={formData.status || 'PENDING'}
              onChange={(e) => setFormData((prev) => ({ ...prev, status: e.target.value as any }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              disabled={loading}
            >
              <option value="PENDING">Pending</option>
              <option value="PROCESSING">Processing</option>
              <option value="PUBLISHED">Published</option>
              <option value="FAILED">Failed</option>
            </select>
          </div>

          {error && (
            <div className="mt-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
              {error}
            </div>
          )}

          <div className="flex justify-end space-x-3 mt-6">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300"
              disabled={loading}
            >
              Cancel
            </button>
            <button
              type="submit"
              className={`px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 ${loading ? 'opacity-50' : ''}`}
              disabled={loading}
            >
              {loading ? 'Saving...' : scheduleId ? 'Update Schedule' : 'Create Schedule'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};