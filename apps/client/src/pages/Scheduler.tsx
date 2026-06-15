import React, { useEffect, useState } from 'react';
import { schedulerService } from '../services/schedulerService';
import { ScheduleForm } from '../components/ui/ScheduleForm';

export const Scheduler: React.FC = () => {
  const [schedules, setSchedules] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  useEffect(() => {
    const fetchSchedules = async () => {
      try {
        setLoading(true);
        const data = await schedulerService.getAll();
        setSchedules(data);
      } catch (error) {
        console.error('Failed to fetch schedules:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchSchedules();
  }, []);

  const handleCreate = () => {
    setEditingId(null);
    setShowForm(true);
  };

  const handleEdit = (id: string) => {
    setEditingId(id);
    setShowForm(true);
  };

  const handleStatusChange = async (id: string, status: any) => {
    try {
      await schedulerService.updateStatus(id, status);
      // Refetch the schedules to update the status
      const data = await schedulerService.getAll();
      setSchedules(data);
    } catch (error) {
      console.error('Failed to update schedule status:', error);
    }
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingId(null);
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Scheduler</h1>
      <div className="mb-4">
        <button
          onClick={handleCreate}
          className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
        >
          New Schedule
        </button>
      </div>
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-6">
            <ScheduleForm
              scheduleId={editingId}
              onClose={handleCloseForm}
              onSave={() => {
                // Refetch after save
                schedulerService.getAll().then(setSchedules);
                handleCloseForm();
              }}
            />
          </div>
        </div>
      )}
      {loading ? (
        <p className="text-center">Loading schedules...</p>
      ) : schedules.length === 0 ? (
        <p className="text-center">No schedules found.</p>
      ) : (
        <div className="space-y-4">
          {schedules.map((schedule) => (
            <div key={schedule.id} className="bg-white rounded-lg shadow p-4">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-medium text-gray-900">{schedule.name}</h3>
                  <p className="text-sm text-gray-500">
                    Asset ID: {schedule.assetId} | Channel ID: {schedule.channelId}
                  </p>
                  <p className="text-sm text-gray-500">
                    Starts: {new Date(schedule.startTime).toLocaleString()}
                  </p>
                  {schedule.endTime && (
                    <p className="text-sm text-gray-500">
                      Ends: {new Date(schedule.endTime).toLocaleString()}
                    </p>
                  )}
                  {schedule.recurrence && (
                    <p className="text-sm text-gray-500">
                      Recurrence: {schedule.recurrence}
                    </p>
                  )}
                </div>
                <div className="space-x-2">
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    schedule.status === 'PENDING'
                      ? 'bg-yellow-100 text-yellow-800'
                      : schedule.status === 'PROCESSING'
                      ? 'bg-blue-100 text-blue-800'
                      : schedule.status === 'PUBLISHED'
                      ? 'bg-green-100 text-green-800'
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {schedule.status}
                  </span>
                  <button
                    onClick={() => handleEdit(schedule.id)}
                    className="text-indigo-600 hover:text-indigo-800"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => {
                      const newStatus =
                        schedule.status === 'PENDING' ? 'PROCESSING' : 'PENDING';
                      handleStatusChange(schedule.id, newStatus);
                    }}
                    className="text-gray-600 hover:text-gray-800"
                  >
                    Toggle Status
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};