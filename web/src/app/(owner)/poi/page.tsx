'use client';

import { useState } from 'react';

interface Poi {
  id: string;
  lat: number;
  lng: number;
  rating?: number;
  isActive: boolean;
  translations: PoiTranslation[];
}

interface PoiTranslation {
  id: string;
  language: string;
  name: string;
  description?: string;
  specialties?: string;
  priceRange?: string;
  imageUrl?: string;
  audioUrl?: string;
}

export default function PoiManagement() {
  const [pois, setPois] = useState<Poi[]>([]);
  const [editingPoi, setEditingPoi] = useState<Poi | null>(null);

  // Mock data for demonstration
  const mockPois: Poi[] = [
    {
      id: '1',
      lat: 10.7769,
      lng: 106.6950,
      rating: 4.5,
      isActive: true,
      translations: [
        {
          id: '1',
          language: 'vi',
          name: 'Quán Ốc Ngon',
          description: 'Quán hải sản tươi ngon',
          specialties: 'Ốc hấp, hải sản nướng',
          priceRange: '50k-200k',
          imageUrl: '/images/poi1.jpg'
        }
      ]
    }
  ];

  const handleCreatePoi = () => {
    // TODO: Implement create POI
    console.log('Create new POI');
  };

  const handleEditPoi = (poi: Poi) => {
    setEditingPoi(poi);
  };

  const handleDeletePoi = (id: string) => {
    // Soft delete
    setPois(pois.map(poi => poi.id === id ? { ...poi, isActive: false } : poi));
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Quản lý Điểm đến (POI)</h1>
          <p className="text-zinc-500">Tạo, sửa, xóa các điểm đến của bạn</p>
        </div>
        <button
          onClick={handleCreatePoi}
          className="px-6 py-3 bg-orange-500 text-white rounded-full font-semibold hover:bg-orange-600 transition-colors"
        >
          Thêm POI mới
        </button>
      </div>

      <div className="bg-zinc-900 rounded-[2rem] border border-white/5 overflow-hidden">
        <div className="p-8">
          <div className="space-y-4">
            {mockPois.map((poi) => (
              <div key={poi.id} className="flex items-center justify-between p-4 bg-zinc-800 rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-zinc-700 rounded-lg flex items-center justify-center">
                    📍
                  </div>
                  <div>
                    <h3 className="font-semibold">{poi.translations[0]?.name || 'Unnamed POI'}</h3>
                    <p className="text-sm text-zinc-400">
                      {poi.lat.toFixed(4)}, {poi.lng.toFixed(4)} • Rating: {poi.rating}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    poi.isActive ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
                  }`}>
                    {poi.isActive ? 'Active' : 'Inactive'}
                  </span>
                  <button
                    onClick={() => handleEditPoi(poi)}
                    className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
                  >
                    Sửa
                  </button>
                  <button
                    onClick={() => handleDeletePoi(poi.id)}
                    className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
                  >
                    Xóa
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {editingPoi && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-zinc-900 rounded-[2rem] p-8 max-w-2xl w-full">
            <h2 className="text-2xl font-bold mb-6">Chỉnh sửa POI</h2>
            {/* Form for editing POI */}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Tên (Tiếng Việt)</label>
                <input
                  type="text"
                  defaultValue={editingPoi.translations[0]?.name}
                  className="w-full px-4 py-2 bg-zinc-800 rounded-lg border border-white/10"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Latitude</label>
                  <input
                    type="number"
                    step="0.0001"
                    defaultValue={editingPoi.lat}
                    className="w-full px-4 py-2 bg-zinc-800 rounded-lg border border-white/10"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Longitude</label>
                  <input
                    type="number"
                    step="0.0001"
                    defaultValue={editingPoi.lng}
                    className="w-full px-4 py-2 bg-zinc-800 rounded-lg border border-white/10"
                  />
                </div>
              </div>
              <div className="flex justify-end space-x-4">
                <button
                  onClick={() => setEditingPoi(null)}
                  className="px-4 py-2 bg-zinc-700 rounded-lg hover:bg-zinc-600 transition-colors"
                >
                  Hủy
                </button>
                <button className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors">
                  Lưu thay đổi
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}