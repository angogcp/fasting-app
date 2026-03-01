import { useState } from 'react';
import { Plus, Trash2, X } from 'lucide-react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';

interface BpTabProps {
    bpRecords: any[];
    setBpRecords: (records: any[]) => void;
}

export default function BpTab({ bpRecords, setBpRecords }: BpTabProps) {
    const [showModal, setShowModal] = useState(false);
    const [form, setForm] = useState({ systolic: '', diastolic: '', heartRate: '' });

    return (
        <div className="space-y-6">
            <button onClick={() => setShowModal(true)} className="w-full btn-primary flex items-center justify-center gap-2">
                <Plus className="w-5 h-5" />
                添加血压记录
            </button>

            {bpRecords.length > 0 && (
                <div className="glass card-hover rounded-2xl p-4 h-64 mb-6">
                    <h3 className="text-sm font-bold text-gray-400 mb-4 px-2">血压趋势</h3>
                    <ResponsiveContainer width="100%" height="80%">
                        <LineChart data={bpRecords.map((r, i) => ({ name: `次 ${i + 1}`, 高压: r.systolic, 低压: r.diastolic, 心率: r.heartRate }))}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                            <XAxis dataKey="name" stroke="#ffffff80" fontSize={12} tickLine={false} axisLine={false} />
                            <YAxis stroke="#ffffff80" fontSize={12} tickLine={false} axisLine={false} domain={['auto', 'auto']} width={30} />
                            <Tooltip
                                contentStyle={{ backgroundColor: '#1a1b23', borderColor: '#ffffff20', borderRadius: '12px' }}
                                itemStyle={{ color: '#fff' }}
                            />
                            <Line type="monotone" dataKey="高压" stroke="#f43f5e" strokeWidth={3} dot={{ r: 4, fill: '#f43f5e' }} activeDot={{ r: 6 }} />
                            <Line type="monotone" dataKey="低压" stroke="#3b82f6" strokeWidth={3} dot={{ r: 4, fill: '#3b82f6' }} activeDot={{ r: 6 }} />
                            <Line type="monotone" dataKey="心率" stroke="#10b981" strokeWidth={3} dot={{ r: 4, fill: '#10b981' }} activeDot={{ r: 6 }} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            )}

            {bpRecords.length === 0 ? (
                <div className="glass rounded-2xl p-8 text-center">
                    <div className="text-5xl mb-4">💓</div>
                    <div className="text-gray-400">暂无血压记录</div>
                </div>
            ) : (
                <div className="space-y-4">
                    {bpRecords.map((record, index) => (
                        <div key={index} className="glass card-hover rounded-2xl p-5">
                            <div className="flex justify-between items-center">
                                <div>
                                    <div className="text-xl font-bold gradient-text">
                                        {record.systolic}/{record.diastolic}
                                        {record.heartRate && <span className="ml-2 text-emerald-400 text-lg">♥ {record.heartRate}</span>}
                                    </div>
                                    <div className="text-sm text-gray-400">血压{record.heartRate && '与心率'}</div>
                                </div>
                                <button onClick={() => setBpRecords(bpRecords.filter((_, i) => i !== index))} className="p-2 text-gray-400 hover:text-red-400">
                                    <Trash2 className="w-5 h-5" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Modal */}
            {showModal && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
                    <div className="glass rounded-3xl p-6 w-full max-w-md animate-slide-up border border-white/20">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-xl font-bold">添加血压记录</h3>
                            <button onClick={() => setShowModal(false)} className="p-2 text-gray-400 hover:text-white">
                                <X className="w-6 h-6" />
                            </button>
                        </div>
                        <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm text-gray-400 mb-1">收缩压 (高压)</label>
                                    <input
                                        type="number"
                                        value={form.systolic}
                                        onChange={e => setForm(f => ({ ...f, systolic: e.target.value }))}
                                        className="w-full bg-dark-bg/50 border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-purple-500"
                                        placeholder="120"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm text-gray-400 mb-1">舒张压 (低压)</label>
                                    <input
                                        type="number"
                                        value={form.diastolic}
                                        onChange={e => setForm(f => ({ ...f, diastolic: e.target.value }))}
                                        className="w-full bg-dark-bg/50 border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-purple-500"
                                        placeholder="80"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm text-gray-400 mb-1">心率 (bpm) - 可选</label>
                                <input
                                    type="number"
                                    value={form.heartRate}
                                    onChange={e => setForm(f => ({ ...f, heartRate: e.target.value }))}
                                    className="w-full bg-dark-bg/50 border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-purple-500"
                                    placeholder="例如: 75"
                                />
                            </div>
                            <button
                                onClick={() => {
                                    if (form.systolic && form.diastolic) {
                                        setBpRecords([...bpRecords, {
                                            systolic: Number(form.systolic),
                                            diastolic: Number(form.diastolic),
                                            heartRate: form.heartRate ? Number(form.heartRate) : undefined
                                        }]);
                                        setForm({ systolic: '', diastolic: '', heartRate: '' });
                                        setShowModal(false);
                                    }
                                }}
                                className="w-full py-3 rounded-xl font-bold mt-4 bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 shadow-lg"
                            >
                                保存记录
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
