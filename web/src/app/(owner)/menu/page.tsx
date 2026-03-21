'use client';

import { useState } from 'react';

interface MenuItem {
  id: string;
  poiId: string;
  name: string;
  description?: string;
  price: number;
  imageUrl?: string;
  isAvailable: boolean;
  category: string;
}

export default function MenuManagement() {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);

  // Mock data
  const mockMenuItems: MenuItem[] = [
    {
      id: '1',
      poiId: '1',
      name: 'Ốc Hấp',
      description: 'Ốc hấp với gừng và rau thơm',
      price: 150000,
      imageUrl: '/images/menu1.jpg',
      isAvailable: true,
      category: 'Hải sản'
    },
    {
      id: '2',
      poiId: '1',
      name: 'Hải sản nướng',
      description: 'Tôm, cá, mực nướng trên than hoa',
      price: 200000,
      isAvailable: true,
      category: 'Hải sản'
    }
  ];

  const handleCreateItem = () => {
    console.log('Create new menu item');
  };

  const handleEditItem = (item: MenuItem) => {
    setEditingItem(item);
  };

  const handleDeleteItem = (id: string) => {
    setMenuItems(menuItems.filter(item => item.id !== id));
  };

  const toggleAvailability = (id: string) => {
    setMenuItems(menuItems.map(item =>
      item.id === id ? { ...item, isAvailable: !item.isAvailable } : item
    ));
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Quản lý Menu</h1>
          <p className="text-zinc-500">Thêm, sửa, xóa các món ăn trong menu của bạn</p>
        </div>
        <button
          onClick={handleCreateItem}
          className="px-6 py-3 bg-orange-500 text-white rounded-full font-semibold hover:bg-orange-600 transition-colors"
        >
          Thêm món mới
        </button>
      </div>

      <div className="bg-zinc-900 rounded-[2rem] border border-white/5 overflow-hidden">
        <div className="p-8">
          <div className="space-y-4">
            {mockMenuItems.map((item) => (
              <div key={item.id} className="flex items-center justify-between p-4 bg-zinc-800 rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-zinc-700 rounded-lg flex items-center justify-center overflow-hidden">
                    {item.imageUrl ? (
                      <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
                    ) : (
                      '🍽️'
                    )}
                  </div>
                  <div>
                    <h3 className="font-semibold">{item.name}</h3>
                    <p className="text-sm text-zinc-400">
                      {item.category} • {item.price.toLocaleString('vi-VN')} VND
                    </p>
                    {item.description && (
                      <p className="text-xs text-zinc-500 mt-1">{item.description}</p>
                    )}
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => toggleAvailability(item.id)}
                    className={`px-3 py-1 rounded text-xs font-medium ${
                      item.isAvailable
                        ? 'bg-green-500/20 text-green-400'
                        : 'bg-red-500/20 text-red-400'
                    }`}
                  >
                    {item.isAvailable ? 'Có sẵn' : 'Hết'}
                  </button>
                  <button
                    onClick={() => handleEditItem(item)}
                    className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
                  >
                    Sửa
                  </button>
                  <button
                    onClick={() => handleDeleteItem(item.id)}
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

      {editingItem && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-zinc-900 rounded-[2rem] p-8 max-w-2xl w-full">
            <h2 className="text-2xl font-bold mb-6">Chỉnh sửa món ăn</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Tên món</label>
                <input
                  type="text"
                  defaultValue={editingItem.name}
                  className="w-full px-4 py-2 bg-zinc-800 rounded-lg border border-white/10"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Mô tả</label>
                <textarea
                  defaultValue={editingItem.description}
                  rows={3}
                  className="w-full px-4 py-2 bg-zinc-800 rounded-lg border border-white/10"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Giá (VND)</label>
                  <input
                    type="number"
                    defaultValue={editingItem.price}
                    className="w-full px-4 py-2 bg-zinc-800 rounded-lg border border-white/10"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Danh mục</label>
                  <input
                    type="text"
                    defaultValue={editingItem.category}
                    className="w-full px-4 py-2 bg-zinc-800 rounded-lg border border-white/10"
                  />
                </div>
              </div>
              <div className="flex justify-end space-x-4">
                <button
                  onClick={() => setEditingItem(null)}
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