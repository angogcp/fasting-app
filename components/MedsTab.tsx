import { useState } from 'react';
import { Plus, Trash2, X, Download } from 'lucide-react';

interface MedsTabProps {
    medications: any[];
    setMedications: (meds: any[]) => void;
}

export default function MedsTab({ medications, setMedications }: MedsTabProps) {
    const [showModal, setShowModal] = useState(false);
    const [form, setForm] = useState({ name: '', dosage: '' });

    const handleImportPrescription = () => {
        const presMeds = [
            { name: '华法林 1mg (周一至周五)', dosage: '每日1次，每次3片 (就寝前)' },
            { name: '奥美沙坦酯OD 40mg (降压)', dosage: '每日1次，每次1片 (朝食后/早饭后)' },
            { name: '硝苯地平CR片 20mg (降压)', dosage: '每日1次，每次1片 (朝食后/早饭后)' },
            { name: '辛伐他汀 10mg (降脂)', dosage: '每日1次，每次1片 (就寝前)' },
            { name: '多沙唑嗪 2mg (降压/前列腺)', dosage: '每日1次，每次1片 (就寝前)' },
            { name: '硝苯地平CR片 40mg (降压)', dosage: '每日1次，每次1片 (就寝前)' },
            { name: '华法林 2.5mg (周六周日)', dosage: '每日1次，1mg两片+0.5mg一片 (就寝前)' },
            { name: '富马酸比索洛尔 0.625mg', dosage: '每日2次，每次0.5片 (朝食后、就寝前)' },
            { name: '阿夫罗喹酮 20mg (Aloft)', dosage: '每日3次，每次1片 (每餐后)' }
        ];

        const existingNames = new Set(medications.map(m => m.name));
        const newMeds = presMeds.filter(m => !existingNames.has(m.name));
        setMedications([...medications, ...newMeds]);
    };

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
                <button onClick={() => setShowModal(true)} className="w-full btn-primary flex items-center justify-center gap-2">
                    <Plus className="w-5 h-5" />
                    手动添加
                </button>
                <button onClick={handleImportPrescription} className="w-full bg-dark-card hover:bg-dark-surface border border-white/10 p-3 rounded-2xl font-bold transition-all text-white flex items-center justify-center gap-2 shadow-lg">
                    <Download className="w-5 h-5" />
                    从图片导入药单
                </button>
            </div>

            {medications.length === 0 ? (
                <div className="glass rounded-2xl p-8 text-center">
                    <div className="text-5xl mb-4">💊</div>
                    <div className="text-gray-400">暂无药物记录</div>
                </div>
            ) : (
                <div className="space-y-4">
                    {medications.map((med, index) => (
                        <div key={index} className="glass card-hover rounded-2xl p-5">
                            <div className="flex justify-between items-center">
                                <div>
                                    <div className="font-medium">{med.name}</div>
                                    <div className="text-sm text-gray-400">{med.dosage}</div>
                                </div>
                                <button onClick={() => setMedications(medications.filter((_, i) => i !== index))} className="p-2 text-gray-400 hover:text-red-400">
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
                            <h3 className="text-xl font-bold">添加药物</h3>
                            <button onClick={() => setShowModal(false)} className="p-2 text-gray-400 hover:text-white">
                                <X className="w-6 h-6" />
                            </button>
                        </div>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm text-gray-400 mb-1">药物名称</label>
                                <input
                                    type="text"
                                    value={form.name}
                                    onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                                    className="w-full bg-dark-bg/50 border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-pink-500"
                                    placeholder="如: 维生素 C"
                                />
                            </div>
                            <div>
                                <label className="block text-sm text-gray-400 mb-1">剂量 / 频率</label>
                                <input
                                    type="text"
                                    value={form.dosage}
                                    onChange={e => setForm(f => ({ ...f, dosage: e.target.value }))}
                                    className="w-full bg-dark-bg/50 border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-pink-500"
                                    placeholder="如: 每日1片"
                                />
                            </div>
                            <button
                                onClick={() => {
                                    if (form.name) {
                                        setMedications([...medications, { name: form.name, dosage: form.dosage }]);
                                        setForm({ name: '', dosage: '' });
                                        setShowModal(false);
                                    }
                                }}
                                className="w-full py-3 rounded-xl font-bold mt-4 bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 shadow-lg"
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
