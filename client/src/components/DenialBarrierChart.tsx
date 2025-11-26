import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';
import { AlertCircle, CheckCircle } from 'lucide-react';

export default function DenialBarrierChart() {
  const data = [
    {
      stage: 'Year 1',
      approvalRate: 5,
      denialRate: 95,
    },
    {
      stage: 'Year 2',
      approvalRate: 15,
      denialRate: 85,
    },
    {
      stage: 'Year 3+',
      approvalRate: 75,
      denialRate: 25,
    },
    {
      stage: 'With Shelf Corp',
      approvalRate: 80,
      denialRate: 20,
    },
  ];

  return (
    <div className="w-full space-y-8">
      {/* Chart */}
      <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis 
              dataKey="stage" 
              tick={{ fill: '#666', fontSize: 12 }}
              axisLine={{ stroke: '#d1d5db' }}
            />
            <YAxis 
              label={{ value: 'Approval Rate (%)', angle: -90, position: 'insideLeft' }}
              tick={{ fill: '#666', fontSize: 12 }}
              axisLine={{ stroke: '#d1d5db' }}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#fff', 
                border: '1px solid #d1d5db',
                borderRadius: '8px'
              }}
              formatter={(value) => `${value}%`}
            />
            <Legend 
              wrapperStyle={{ paddingTop: '20px' }}
              iconType="square"
            />
            <Bar dataKey="approvalRate" fill="#c7a86d" name="Approval Rate" radius={[8, 8, 0, 0]} />
            <Bar dataKey="denialRate" fill="#ef4444" name="Denial Rate" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Key Insights */}
      <div className="space-y-4">
        {/* Problem */}
        <div className="flex gap-4 p-4 bg-red-50 rounded-lg border border-red-200">
          <AlertCircle className="h-6 w-6 text-red-600 flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold text-red-900 mb-1">The Time-In-Business Barrier</h3>
            <p className="text-red-800 text-sm">
              New businesses face a 95% denial rate. Lenders require 2-3 years of history before considering unsecured credit.
            </p>
          </div>
        </div>

        {/* Solution */}
        <div className="flex gap-4 p-4 bg-green-50 rounded-lg border border-green-200">
          <CheckCircle className="h-6 w-6 text-green-600 flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold text-green-900 mb-1">The Shelf Corporation Solution</h3>
            <p className="text-green-800 text-sm">
              An aged shelf corporation instantly gives you the time-in-business lenders require, jumping your approval rate to 80%+ immediately.
            </p>
          </div>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-gradient-to-br from-[#f3f3f3] to-white p-4 rounded-lg border border-gray-200">
          <div className="text-3xl font-bold text-red-600 mb-1">95%</div>
          <p className="text-sm text-gray-700 font-semibold">Denial Rate for New Businesses</p>
        </div>
        <div className="bg-gradient-to-br from-[#c7a86d]/10 to-white p-4 rounded-lg border border-[#c7a86d]/30">
          <div className="text-3xl font-bold text-[#c7a86d] mb-1">80%+</div>
          <p className="text-sm text-gray-700 font-semibold">Approval Rate with Shelf Corp</p>
        </div>
      </div>
    </div>
  );
}
