import { useState } from 'react';
import { Plus, Trash2, Camera, X } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell, ReferenceLine } from 'recharts';

interface MealsTabProps {
    meals: any[];
    setMeals: (meals: any[]) => void;
    todayCalories: number;
}

export default function MealsTab({ meals, setMeals, todayCalories }: MealsTabProps) {
    const [showModal, setShowModal] = useState(false);
    const [form, setForm] = useState({ calories: '', note: '', photoBase64: '' });

    const dailyGoal = 2000;
    const remainingCals = Math.max(0, dailyGoal - todayCalories);

    // Create data for Bar Chart
    const chartData = [
        { name: '已摄入', value: todayCalories, fill: '#f59e0b' },
        { name: '剩余', value: remainingCals, fill: '#10b981' }
    ];

    const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setForm(f => ({ ...f, photoBase64: reader.result as string }));
            };
            reader.readAsDataURL(file);
        }
    };

    return (
        <div className="space-y-6">
            <div className="glass card-hover rounded-2xl p-6">
                <div className="text-center mb-6">
                    <div className="text-3xl font-bold gradient-text">{todayCalories} kcal</div>
                    <div className="text-gray-400">今日摄入 (目标: {dailyGoal} kcal)</div>
                </div>

                {/* Advanced Bar Chart - vs Daily Goal */}
                <div className="h-40 w-full mt-4 flex items-center justify-center">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart layout="vertical" data={chartData} margin={{ top: 0, right: 30, left: 30, bottom: 0 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" horizontal={false} />
                            <XAxis type="number" hide domain={[0, dailyGoal > todayCalories ? dailyGoal : 'dataMax']} />
                            <YAxis type="category" dataKey="name" stroke="#ffffff80" axisLine={false} tickLine={false} width={60} />
                            <Tooltip
                                cursor={{ fill: 'transparent' }}
                                contentStyle={{ backgroundColor: '#1a1b23', borderColor: '#ffffff20', borderRadius: '12px', color: '#fff' }}
                            />
                            <ReferenceLine x={dailyGoal} stroke="#ef4444" strokeDasharray="3 3" label={{ position: 'top', value: '目标', fill: '#ef4444', fontSize: 12 }} />
                            <Bar dataKey="value" radius={[0, 8, 8, 0]} barSize={24}>
                                {chartData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.fill} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            <button onClick={() => setShowModal(true)} className="w-full btn-primary flex items-center justify-center gap-2">
                <Plus className="w-5 h-5" />
                添加饮食记录
            </button>

            {meals.length === 0 ? (
                <div className="glass rounded-2xl p-8 text-center">
                    <div className="text-5xl mb-4">🍽️</div>
                    <div className="text-gray-400">暂无饮食记录</div>
                </div>
            ) : (
                <div className="space-y-4">
                    {meals.map((meal, index) => (
                        <div key={index} className="glass card-hover rounded-2xl p-5">
                            <div className="flex justify-between items-center">
                                <div className="flex items-center gap-4">
                                    {meal.photoBase64 && (
                                        <img src={meal.photoBase64} alt="Food" className="w-16 h-16 rounded-xl object-cover bg-dark-bg" />
                                    )}
                                    <div>
                                        <div className="text-xl font-bold gradient-text">{meal.calories} kcal</div>
                                        <div className="text-sm text-gray-400">{meal.note || '无备注'}</div>
                                    </div>
                                </div>
                                <button onClick={() => setMeals(meals.filter((_, i) => i !== index))} className="p-2 text-gray-400 hover:text-red-400">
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
                            <h3 className="text-xl font-bold">添加饮食记录</h3>
                            <button onClick={() => setShowModal(false)} className="p-2 text-gray-400 hover:text-white">
                                <X className="w-6 h-6" />
                            </button>
                        </div>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm text-gray-400 mb-1">卡路里 (kcal)</label>
                                <input
                                    type="number"
                                    value={form.calories}
                                    onChange={e => setForm(f => ({ ...f, calories: e.target.value }))}
                                    className="w-full bg-dark-bg/50 border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-secondary-500"
                                    placeholder="例如: 500"
                                />
                            </div>
                            <div>
                                <label className="block text-sm text-gray-400 mb-1">备注</label>
                                <input
                                    type="text"
                                    value={form.note}
                                    onChange={e => setForm(f => ({ ...f, note: e.target.value }))}
                                    className="w-full bg-dark-bg/50 border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-secondary-500"
                                    placeholder="例如: 鸡胸肉沙拉"
                                />
                            </div>
                            <div>
                                <label className="block text-sm text-gray-400 mb-1">照片 (可选)</label>
                                <div className="flex items-center gap-4">
                                    <label className="flex flex-col items-center justify-center bg-dark-bg/50 border border-white/10 border-dashed rounded-xl cursor-pointer hover:bg-dark-bg/80 transition-all w-24 h-24 overflow-hidden">
                                        {form.photoBase64 ? (
                                            <img src={form.photoBase64} alt="Preview" className="w-full h-full object-cover" />
                                        ) : (
                                            <Camera className="w-8 h-8 text-gray-400" />
                                        )}
                                        <input type="file" accept="image/*" capture="environment" className="hidden" onChange={handlePhotoUpload} />
                                    </label>
                                    <div className="text-xs text-gray-500">点击拍照或上传图片</div>
                                </div>
                            </div>
                            <button
                                onClick={() => {
                                    if (form.calories) {
                                        setMeals([...meals, { calories: Number(form.calories), note: form.note, photoBase64: form.photoBase64 }]);
                                        setForm({ calories: '', note: '', photoBase64: '' });
                                        setShowModal(false);
                                    }
                                }}
                                className="w-full btn-primary py-3 rounded-xl font-bold mt-4"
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
