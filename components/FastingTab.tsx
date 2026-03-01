import { useState, useEffect } from 'react';
import { Clock, Flame, Zap, CheckCircle } from 'lucide-react';

interface FastingTabProps {
    isFasting: boolean;
    fastingStart: number | null;
    toggleFasting: () => void;
    todayCalories: number;
}

export default function FastingTab({ isFasting, fastingStart, toggleFasting, todayCalories }: FastingTabProps) {
    const [timeRemaining, setTimeRemaining] = useState('16:00:00');

    useEffect(() => {
        const updateTimer = () => {
            if (isFasting && fastingStart) {
                const elapsed = Date.now() - fastingStart;
                const totalTime = 16 * 60 * 60 * 1000;
                const remaining = totalTime - elapsed;

                if (remaining <= 0) {
                    setTimeRemaining('断食完成！');
                } else {
                    const hours = Math.floor(remaining / (1000 * 60 * 60));
                    const minutes = Math.floor((remaining % (1000 * 60 * 60)) / (1000 * 60));
                    const seconds = Math.floor((remaining % (1000 * 60)) / 1000);
                    setTimeRemaining(`${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`);
                }
            } else {
                setTimeRemaining('16:00:00');
            }
        };

        updateTimer();
        const interval = setInterval(updateTimer, 1000);
        return () => clearInterval(interval);
    }, [isFasting, fastingStart]);

    return (
        <div className="space-y-6">
            {/* 断食状态卡片 */}
            <div className="glass card-hover rounded-3xl p-8">
                <div className="text-center">
                    <div className="flex items-center justify-center gap-3 mb-6">
                        <div className={`p-3 rounded-full ${isFasting ? 'bg-gradient-to-r from-primary-500 to-primary-600' : 'bg-gray-700'}`}>
                            {isFasting ? '🌙' : '☀️'}
                        </div>
                        <div>
                            <div className={`text-3xl font-bold ${isFasting ? 'gradient-text' : 'text-gray-400'}`}>
                                {isFasting ? '断食进行中' : '准备开始断食'}
                            </div>
                            <div className="text-gray-400">16小时断食 / 8小时进食</div>
                        </div>
                    </div>

                    {/* 时间显示 */}
                    <div className="mb-8">
                        <div className="text-5xl font-mono font-bold gradient-text mb-2">
                            {timeRemaining}
                        </div>
                    </div>

                    {/* 开始/结束按钮 */}
                    <button
                        onClick={toggleFasting}
                        className={`w-full py-4 rounded-2xl font-bold text-lg transition-all duration-300 ${isFasting ? 'btn-secondary' : 'btn-primary'
                            }`}
                    >
                        {isFasting ? (
                            <span className="flex items-center justify-center gap-2">
                                <CheckCircle className="w-5 h-5" />
                                结束断食
                            </span>
                        ) : (
                            <span className="flex items-center justify-center gap-2">
                                <Zap className="w-5 h-5" />
                                开始断食
                            </span>
                        )}
                    </button>
                </div>
            </div>

            {/* 今日统计 */}
            <div className="grid grid-cols-2 gap-4">
                <div className="glass card-hover rounded-2xl p-6">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-gradient-to-br from-orange-500 to-red-500 rounded-lg">
                            <Flame className="w-5 h-5" />
                        </div>
                        <div>
                            <div className="text-sm text-gray-400">今日摄入</div>
                            <div className="text-2xl font-bold gradient-text">{todayCalories}</div>
                        </div>
                    </div>
                    <div className="text-xs text-gray-500">卡路里</div>
                </div>

                <div className="glass card-hover rounded-2xl p-6">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg">
                            <Clock className="w-5 h-5" />
                        </div>
                        <div>
                            <div className="text-sm text-gray-400">目标断食</div>
                            <div className="text-2xl font-bold gradient-text">16h</div>
                        </div>
                    </div>
                    <div className="text-xs text-gray-500">小时</div>
                </div>
            </div>
        </div>
    );
}
