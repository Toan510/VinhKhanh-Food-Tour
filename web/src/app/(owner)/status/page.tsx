'use client';

import { useState } from 'react';

interface Poi {
  id: string;
  name: string;
  isActive: boolean;
  isHidden: boolean;
  lastUpdated: Date;
  viewCount: number;
  rating: number;
}

export default function StatusManagement() {
  const [pois, setPois] = useState<Poi[]>([]);

  // Mock data
  const mockPois: Poi[] = [
    {
      id: '1',
      name: 'Quán Ốc Ngon',
      isActive: true,
      isHidden: false,
      lastUpdated: new Date('2024-03-15'),
      viewCount: 1250,
      rating: 4.5
    },
    {
      id: '2',
      name: 'Nhà Hàng Hải Sản ABC',
      isActive: false,
      isHidden: true,
      lastUpdated: new Date('2024-03-10'),
      viewCount: 890,
      rating: 4.2
    }
  ];

  const toggleActive = (id: string) => {
    setPois(pois.map(poi =>
      poi.id === id ? { ...poi, isActive: !poi.isActive } : poi
    ));
  };

  const toggleHidden = (id: string) => {
    setPois(pois.map(poi =>
      poi.id === id ? { ...poi, isHidden: !poi.isHidden } : poi
    ));
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Quản lý Trạng thái Hiển thị</h1>
        <p className="text-zinc-500">Bật/tắt hiển thị và ẩn tạm thời các điểm đến của bạn</p>
      </div>

      <div className="bg-zinc-900 rounded-[2rem] border border-white/5 overflow-hidden">
        <div className="p-8">
          <div className="space-y-6">
            {mockPois.map((poi) => (
              <div key={poi.id} className="bg-zinc-800 rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="font-semibold text-lg">{poi.name}</h3>
                    <div className="flex items-center space-x-4 text-sm text-zinc-400 mt-1">
                      <span>Lượt xem: {poi.viewCount.toLocaleString()}</span>
                      <span>Rating: {poi.rating}/5</span>
                      <span>Cập nhật: {poi.lastUpdated.toLocaleDateString('vi-VN')}</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="flex flex-col items-end space-y-2">
                      <div className="flex items-center space-x-2">
                        <span className="text-sm text-zinc-400">Active:</span>
                        <button
                          onClick={() => toggleActive(poi.id)}
                          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                            poi.isActive ? 'bg-green-500' : 'bg-zinc-600'
                          }`}
                        >
                          <span
                            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                              poi.isActive ? 'translate-x-6' : 'translate-x-1'
                            }`}
                          />
                        </button>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm text-zinc-400">Ẩn tạm:</span>
                        <button
                          onClick={() => toggleHidden(poi.id)}
                          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                            poi.isHidden ? 'bg-orange-500' : 'bg-zinc-600'
                          }`}
                        >
                          <span
                            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                              poi.isHidden ? 'translate-x-6' : 'translate-x-1'
                            }`}
                          />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                    poi.isActive
                      ? 'bg-green-500/20 text-green-400'
                      : 'bg-red-500/20 text-red-400'
                  }`}>
                    {poi.isActive ? 'Đang hoạt động' : 'Tạm ngừng'}
                  </div>
                  {poi.isHidden && (
                    <div className="px-3 py-1 rounded-full text-sm font-medium bg-orange-500/20 text-orange-400">
                      Đang ẩn
                    </div>
                  )}
                </div>

                <div className="mt-4 text-sm text-zinc-400">
                  <p>
                    <strong>Trạng thái hiển thị:</strong> {
                      poi.isActive && !poi.isHidden
                        ? 'Hiển thị công khai'
                        : !poi.isActive && !poi.isHidden
                        ? 'Tạm ngừng hoạt động'
                        : 'Đang ẩn khỏi danh sách'
                    }
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-zinc-900 rounded-[2rem] border border-white/5 p-8">
        <h3 className="font-bold mb-4">Giải thích các trạng thái</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-semibold text-green-400 mb-2">Active (Đang hoạt động)</h4>
            <p className="text-sm text-zinc-400">
              POI sẽ hiển thị công khai trên ứng dụng và có thể được tìm thấy bởi người dùng.
              Khách hàng có thể xem thông tin và đặt chỗ.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-red-400 mb-2">Inactive (Tạm ngừng)</h4>
            <p className="text-sm text-zinc-400">
              POI sẽ không hiển thị trên ứng dụng nhưng vẫn giữ nguyên dữ liệu.
              Thường dùng khi quán tạm đóng cửa hoặc bảo trì.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-orange-400 mb-2">Hidden (Ẩn tạm thời)</h4>
            <p className="text-sm text-zinc-400">
              POI bị ẩn khỏi danh sách nhưng vẫn có thể truy cập trực tiếp qua URL.
              Thường dùng cho các chương trình đặc biệt hoặc testing.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-blue-400 mb-2">Soft Delete</h4>
            <p className="text-sm text-zinc-400">
              POI bị đánh dấu xóa nhưng không xóa khỏi database.
              Chỉ admin mới có thể khôi phục hoặc xóa vĩnh viễn.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}