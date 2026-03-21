'use client';

import { useState } from 'react';

interface PoiTranslation {
  id: string;
  poiId: string;
  language: string;
  name: string;
  description?: string;
  specialties?: string;
  priceRange?: string;
  imageUrl?: string;
  audioUrl?: string;
}

export default function TranslationsManagement() {
  const [translations, setTranslations] = useState<PoiTranslation[]>([]);
  const [editingTranslation, setEditingTranslation] = useState<PoiTranslation | null>(null);
  const [selectedPoi, setSelectedPoi] = useState<string>('');

  // Mock data
  const mockTranslations: PoiTranslation[] = [
    {
      id: '1',
      poiId: '1',
      language: 'vi',
      name: 'Quán Ốc Ngon',
      description: 'Quán hải sản tươi ngon với các món ốc hấp đặc trưng',
      specialties: 'Ốc hấp, hải sản nướng, canh chua',
      priceRange: '50k-200k',
      imageUrl: '/images/poi1.jpg',
      audioUrl: '/audio/poi1_vi.mp3'
    },
    {
      id: '2',
      poiId: '1',
      language: 'en',
      name: 'Delicious Seafood Restaurant',
      description: 'Fresh seafood restaurant with signature steamed snails',
      specialties: 'Steamed snails, grilled seafood, sour soup',
      priceRange: '$2-8',
      imageUrl: '/images/poi1.jpg'
    }
  ];

  const languages = [
    { code: 'vi', name: 'Tiếng Việt' },
    { code: 'en', name: 'English' },
    { code: 'ko', name: '한국어' },
    { code: 'zh', name: '中文' }
  ];

  const handleCreateTranslation = () => {
    console.log('Create new translation');
  };

  const handleEditTranslation = (translation: PoiTranslation) => {
    setEditingTranslation(translation);
  };

  const handleDeleteTranslation = (id: string) => {
    setTranslations(translations.filter(t => t.id !== id));
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Quản lý Nội dung Đa ngôn ngữ</h1>
          <p className="text-zinc-500">Thêm, sửa bản dịch cho các điểm đến của bạn</p>
        </div>
        <button
          onClick={handleCreateTranslation}
          className="px-6 py-3 bg-orange-500 text-white rounded-full font-semibold hover:bg-orange-600 transition-colors"
        >
          Thêm bản dịch
        </button>
      </div>

      <div className="bg-zinc-900 rounded-[2rem] border border-white/5 overflow-hidden">
        <div className="p-8">
          <div className="mb-6">
            <label className="block text-sm font-medium mb-2">Chọn POI</label>
            <select
              value={selectedPoi}
              onChange={(e) => setSelectedPoi(e.target.value)}
              className="px-4 py-2 bg-zinc-800 rounded-lg border border-white/10"
            >
              <option value="">Tất cả POI</option>
              <option value="1">Quán Ốc Ngon</option>
            </select>
          </div>

          <div className="space-y-6">
            {mockTranslations.map((translation) => (
              <div key={translation.id} className="bg-zinc-800 rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <span className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-sm font-medium">
                      {languages.find(l => l.code === translation.language)?.name || translation.language}
                    </span>
                    <h3 className="font-semibold">{translation.name}</h3>
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleEditTranslation(translation)}
                      className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
                    >
                      Sửa
                    </button>
                    <button
                      onClick={() => handleDeleteTranslation(translation.id)}
                      className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
                    >
                      Xóa
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-zinc-400">Mô tả:</p>
                    <p>{translation.description}</p>
                  </div>
                  <div>
                    <p className="text-zinc-400">Đặc sản:</p>
                    <p>{translation.specialties}</p>
                  </div>
                  <div>
                    <p className="text-zinc-400">Khoảng giá:</p>
                    <p>{translation.priceRange}</p>
                  </div>
                  <div>
                    <p className="text-zinc-400">Media:</p>
                    <div className="flex space-x-2">
                      {translation.imageUrl && <span className="text-green-400">🖼️ Image</span>}
                      {translation.audioUrl && <span className="text-green-400">🎵 Audio</span>}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {editingTranslation && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-zinc-900 rounded-[2rem] p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <h2 className="text-2xl font-bold mb-6">Chỉnh sửa bản dịch</h2>
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Ngôn ngữ</label>
                  <select
                    defaultValue={editingTranslation.language}
                    className="w-full px-4 py-2 bg-zinc-800 rounded-lg border border-white/10"
                  >
                    {languages.map(lang => (
                      <option key={lang.code} value={lang.code}>{lang.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Tên</label>
                  <input
                    type="text"
                    defaultValue={editingTranslation.name}
                    className="w-full px-4 py-2 bg-zinc-800 rounded-lg border border-white/10"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Mô tả</label>
                <textarea
                  defaultValue={editingTranslation.description}
                  rows={3}
                  className="w-full px-4 py-2 bg-zinc-800 rounded-lg border border-white/10"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Đặc sản</label>
                  <input
                    type="text"
                    defaultValue={editingTranslation.specialties}
                    className="w-full px-4 py-2 bg-zinc-800 rounded-lg border border-white/10"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Khoảng giá</label>
                  <input
                    type="text"
                    defaultValue={editingTranslation.priceRange}
                    className="w-full px-4 py-2 bg-zinc-800 rounded-lg border border-white/10"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">URL Hình ảnh</label>
                  <input
                    type="url"
                    defaultValue={editingTranslation.imageUrl}
                    className="w-full px-4 py-2 bg-zinc-800 rounded-lg border border-white/10"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">URL Audio</label>
                  <input
                    type="url"
                    defaultValue={editingTranslation.audioUrl}
                    className="w-full px-4 py-2 bg-zinc-800 rounded-lg border border-white/10"
                  />
                </div>
              </div>

              <div className="flex justify-end space-x-4">
                <button
                  onClick={() => setEditingTranslation(null)}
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