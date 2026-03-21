'use client';

import { useState } from 'react';

interface StatData {
  period: string;
  views: number;
  ratings: number;
  avgRating: number;
  reviews: number;
}

export default function StatisticsView() {
  const [selectedPeriod, setSelectedPeriod] = useState<'week' | 'month' | 'year'>('month');

  // Mock data
  const mockStats: StatData[] = [
    { period: 'Tuần 1', views: 1250, ratings: 45, avgRating: 4.5, reviews: 12 },
    { period: 'Tuần 2', views: 1380, ratings: 52, avgRating: 4.6, reviews: 15 },
    { period: 'Tuần 3', views: 1120, ratings: 38, avgRating: 4.4, reviews: 9 },
    { period: 'Tuần 4', views: 1450, ratings: 61, avgRating: 4.7, reviews: 18 }
  ];

  const totalStats = mockStats.reduce(
    (acc, stat) => ({
      views: acc.views + stat.views,
      ratings: acc.ratings + stat.ratings,
      reviews: acc.reviews + stat.reviews,
      avgRating: acc.avgRating + stat.avgRating
    }),
    { views: 0, ratings: 0, reviews: 0, avgRating: 0 }
  );
  totalStats.avgRating = totalStats.avgRating / mockStats.length;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Thống kê Cơ bản</h1>
        <p className="text-zinc-500">Xem lượt xem, đánh giá và phản hồi cho các điểm đến của bạn</p>
      </div>

      <div className="flex items-center space-x-4">
        <span className="text-sm font-medium">Chọn khoảng thời gian:</span>
        <div className="flex bg-zinc-800 rounded-lg p-1">
          {[
            { key: 'week', label: 'Tuần' },
            { key: 'month', label: 'Tháng' },
            { key: 'year', label: 'Năm' }
          ].map((period) => (
            <button
              key={period.key}
              onClick={() => setSelectedPeriod(period.key as any)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                selectedPeriod === period.key
                  ? 'bg-orange-500 text-white'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              {period.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-zinc-900 rounded-[2rem] border border-white/5 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-zinc-500 text-sm font-medium">Tổng lượt xem</p>
              <h3 className="text-2xl font-bold mt-1">{totalStats.views.toLocaleString()}</h3>
            </div>
            <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center">
              👁️
            </div>
          </div>
        </div>

        <div className="bg-zinc-900 rounded-[2rem] border border-white/5 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-zinc-500 text-sm font-medium">Đánh giá trung bình</p>
              <h3 className="text-2xl font-bold mt-1">{totalStats.avgRating.toFixed(1)}/5</h3>
            </div>
            <div className="w-12 h-12 bg-yellow-500/20 rounded-full flex items-center justify-center">
              ⭐
            </div>
          </div>
        </div>

        <div className="bg-zinc-900 rounded-[2rem] border border-white/5 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-zinc-500 text-sm font-medium">Tổng đánh giá</p>
              <h3 className="text-2xl font-bold mt-1">{totalStats.ratings}</h3>
            </div>
            <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center">
              📊
            </div>
          </div>
        </div>

        <div className="bg-zinc-900 rounded-[2rem] border border-white/5 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-zinc-500 text-sm font-medium">Bình luận</p>
              <h3 className="text-2xl font-bold mt-1">{totalStats.reviews}</h3>
            </div>
            <div className="w-12 h-12 bg-purple-500/20 rounded-full flex items-center justify-center">
              💬
            </div>
          </div>
        </div>
      </div>

      <div className="bg-zinc-900 rounded-[2rem] border border-white/5 overflow-hidden">
        <div className="p-8">
          <h3 className="font-bold text-lg mb-6">Chi tiết theo thời gian</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left py-3 px-4 font-medium text-zinc-400">Thời gian</th>
                  <th className="text-left py-3 px-4 font-medium text-zinc-400">Lượt xem</th>
                  <th className="text-left py-3 px-4 font-medium text-zinc-400">Đánh giá</th>
                  <th className="text-left py-3 px-4 font-medium text-zinc-400">TB Rating</th>
                  <th className="text-left py-3 px-4 font-medium text-zinc-400">Bình luận</th>
                </tr>
              </thead>
              <tbody>
                {mockStats.map((stat, index) => (
                  <tr key={index} className="border-b border-white/5">
                    <td className="py-3 px-4 font-medium">{stat.period}</td>
                    <td className="py-3 px-4">{stat.views.toLocaleString()}</td>
                    <td className="py-3 px-4">{stat.ratings}</td>
                    <td className="py-3 px-4">{stat.avgRating}/5</td>
                    <td className="py-3 px-4">{stat.reviews}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="bg-zinc-900 rounded-[2rem] border border-white/5 p-8">
        <h3 className="font-bold text-lg mb-6">Phân tích hiệu suất</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h4 className="font-semibold mb-4">Top POI theo lượt xem</h4>
            <div className="space-y-3">
              {[
                { name: 'Quán Ốc Ngon', views: 1250, percentage: 35 },
                { name: 'Nhà Hàng Hải Sản ABC', views: 890, percentage: 25 },
                { name: 'Quán Bún Riêu Cua', views: 650, percentage: 18 }
              ].map((poi, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <span className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center text-xs font-bold">
                      {index + 1}
                    </span>
                    <span className="font-medium">{poi.name}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-20 bg-zinc-700 rounded-full h-2">
                      <div
                        className="bg-orange-500 h-2 rounded-full"
                        style={{ width: `${poi.percentage}%` }}
                      />
                    </div>
                    <span className="text-sm text-zinc-400 w-16 text-right">{poi.views}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Phân bố đánh giá</h4>
            <div className="space-y-2">
              {[5, 4, 3, 2, 1].map((rating) => (
                <div key={rating} className="flex items-center space-x-3">
                  <span className="text-sm w-8">{rating}⭐</span>
                  <div className="flex-1 bg-zinc-700 rounded-full h-2">
                    <div
                      className="bg-yellow-500 h-2 rounded-full"
                      style={{ width: `${rating === 5 ? 60 : rating === 4 ? 30 : rating === 3 ? 8 : 2}%` }}
                    />
                  </div>
                  <span className="text-sm text-zinc-400 w-8 text-right">
                    {rating === 5 ? 24 : rating === 4 ? 12 : rating === 3 ? 3 : 1}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}