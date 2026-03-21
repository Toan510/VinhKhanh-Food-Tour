'use client';

import { useState } from 'react';

interface MediaFile {
  id: string;
  name: string;
  url: string;
  type: 'image' | 'audio';
  size: number;
  uploadedAt: Date;
  poiId?: string;
  menuItemId?: string;
}

export default function MediaManagement() {
  const [mediaFiles, setMediaFiles] = useState<MediaFile[]>([]);
  const [uploading, setUploading] = useState(false);

  // Mock data
  const mockMedia: MediaFile[] = [
    {
      id: '1',
      name: 'poi1_main.jpg',
      url: '/images/poi1.jpg',
      type: 'image',
      size: 2048576,
      uploadedAt: new Date('2024-03-15'),
      poiId: '1'
    },
    {
      id: '2',
      name: 'menu_steamed_snails.jpg',
      url: '/images/menu1.jpg',
      type: 'image',
      size: 1536000,
      uploadedAt: new Date('2024-03-14'),
      menuItemId: '1'
    },
    {
      id: '3',
      name: 'poi1_audio_vi.mp3',
      url: '/audio/poi1_vi.mp3',
      type: 'audio',
      size: 5242880,
      uploadedAt: new Date('2024-03-13'),
      poiId: '1'
    }
  ];

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files) return;

    setUploading(true);
    // Simulate upload
    setTimeout(() => {
      setUploading(false);
      console.log('Files uploaded:', files);
    }, 2000);
  };

  const handleDeleteMedia = (id: string) => {
    setMediaFiles(mediaFiles.filter(file => file.id !== id));
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Quản lý Media</h1>
          <p className="text-zinc-500">Upload và quản lý hình ảnh, audio cho POI và menu</p>
        </div>
        <div className="relative">
          <input
            type="file"
            multiple
            accept="image/*,audio/*"
            onChange={handleFileUpload}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            disabled={uploading}
          />
          <button
            className={`px-6 py-3 bg-orange-500 text-white rounded-full font-semibold hover:bg-orange-600 transition-colors ${
              uploading ? 'opacity-50 cursor-not-allowed' : ''
            }`}
            disabled={uploading}
          >
            {uploading ? 'Đang upload...' : 'Upload Media'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockMedia.map((file) => (
          <div key={file.id} className="bg-zinc-900 rounded-[2rem] border border-white/5 overflow-hidden">
            <div className="aspect-video bg-zinc-800 flex items-center justify-center relative">
              {file.type === 'image' ? (
                <img
                  src={file.url}
                  alt={file.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="text-4xl">🎵</div>
              )}
              <div className="absolute top-2 right-2">
                <button
                  onClick={() => handleDeleteMedia(file.id)}
                  className="w-8 h-8 bg-red-500/80 hover:bg-red-500 rounded-full flex items-center justify-center text-white text-sm"
                >
                  ×
                </button>
              </div>
            </div>
            <div className="p-4">
              <h3 className="font-semibold text-sm mb-1 truncate">{file.name}</h3>
              <div className="flex items-center justify-between text-xs text-zinc-400">
                <span>{formatFileSize(file.size)}</span>
                <span>{file.uploadedAt.toLocaleDateString('vi-VN')}</span>
              </div>
              <div className="mt-2 flex items-center justify-between">
                <span className={`px-2 py-1 rounded-full text-xs ${
                  file.type === 'image' ? 'bg-blue-500/20 text-blue-400' : 'bg-green-500/20 text-green-400'
                }`}>
                  {file.type === 'image' ? 'Hình ảnh' : 'Audio'}
                </span>
                {file.poiId && (
                  <span className="text-xs text-zinc-500">POI: {file.poiId}</span>
                )}
                {file.menuItemId && (
                  <span className="text-xs text-zinc-500">Menu: {file.menuItemId}</span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {mediaFiles.length === 0 && !uploading && (
        <div className="bg-zinc-900 rounded-[2rem] border border-white/5 p-12 text-center">
          <div className="w-16 h-16 bg-zinc-800 rounded-full flex items-center justify-center mx-auto mb-4 opacity-50">
            📁
          </div>
          <p className="text-zinc-500 text-sm">Chưa có file media nào được upload.</p>
          <p className="text-zinc-600 text-xs mt-2">Upload hình ảnh và audio để làm phong phú nội dung của bạn.</p>
        </div>
      )}

      <div className="bg-zinc-900 rounded-[2rem] border border-white/5 p-8">
        <h3 className="font-bold mb-4">Hướng dẫn Upload</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
          <div>
            <h4 className="font-semibold mb-2">Hình ảnh</h4>
            <ul className="text-zinc-400 space-y-1">
              <li>• Định dạng: JPG, PNG, WebP</li>
              <li>• Kích thước tối đa: 5MB</li>
              <li>• Độ phân giải đề nghị: 1920x1080</li>
              <li>• Sử dụng cho POI và menu items</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-2">Audio</h4>
            <ul className="text-zinc-400 space-y-1">
              <li>• Định dạng: MP3, WAV</li>
              <li>• Kích thước tối đa: 10MB</li>
              <li>• Chất lượng đề nghị: 128kbps</li>
              <li>• Sử dụng cho hướng dẫn audio</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}