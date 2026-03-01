'use client';

import { useState } from 'react';
import { Clock, Utensils, Activity, Pill, Flame } from 'lucide-react';
import { useLocalStorage } from '@/hooks/useLocalStorage';

// Components
import FastingTab from '@/components/FastingTab';
import MealsTab from '@/components/MealsTab';
import BpTab from '@/components/BpTab';
import MedsTab from '@/components/MedsTab';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'fasting' | 'meals' | 'bp' | 'meds'>('fasting');
  const [isFasting, setIsFasting, isHydrated] = useLocalStorage('app_isFasting', false);
  const [fastingStart, setFastingStart] = useLocalStorage<number | null>('app_fastingStart', null);

  const [meals, setMeals] = useLocalStorage<any[]>('app_meals', []);
  const [bpRecords, setBpRecords] = useLocalStorage<any[]>('app_bpRecords', []);
  const [medications, setMedications] = useLocalStorage<any[]>('app_medications', []);

  const toggleFasting = () => {
    if (isFasting) {
      setIsFasting(false);
      setFastingStart(null);
    } else {
      setIsFasting(true);
      setFastingStart(Date.now());
    }
  };

  const todayCalories = meals.reduce((sum, m) => sum + (m.calories || 0), 0);

  if (!isHydrated) return null; // 避免 SSR/hydration 不匹配

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-bg via-dark-card to-dark-bg text-white">
      {/* Header */}
      <header className="glass sticky top-0 z-50 p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-xl">
              <Flame className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold gradient-text">168 断食管理</h1>
              <p className="text-sm text-gray-400">健康生活，从断食开始</p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm text-gray-400">今日摄入</div>
            <div className="text-xl font-bold gradient-text">{todayCalories} kcal</div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="p-6 pb-32">
        {/* Top Navigation Row */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
          <button
            onClick={() => setActiveTab('fasting')}
            className={`flex-1 min-w-[80px] flex flex-col items-center p-4 rounded-2xl transition-all duration-300 ${activeTab === 'fasting'
                ? 'bg-gradient-to-r from-primary-500 to-primary-600 shadow-lg shadow-primary-500/20'
                : 'bg-dark-surface hover:bg-dark-card'
              }`}
          >
            <Clock className={`w-6 h-6 ${activeTab === 'fasting' ? 'text-white' : 'text-gray-400'}`} />
            <span className={`text-sm mt-2 font-medium ${activeTab === 'fasting' ? 'text-white' : 'text-gray-400'}`}>
              断食
            </span>
          </button>

          <button
            onClick={() => setActiveTab('meals')}
            className={`flex-1 min-w-[80px] flex flex-col items-center p-4 rounded-2xl transition-all duration-300 ${activeTab === 'meals'
                ? 'bg-gradient-to-r from-secondary-500 to-secondary-600 shadow-lg shadow-secondary-500/20'
                : 'bg-dark-surface hover:bg-dark-card'
              }`}
          >
            <Utensils className={`w-6 h-6 ${activeTab === 'meals' ? 'text-white' : 'text-gray-400'}`} />
            <span className={`text-sm mt-2 font-medium ${activeTab === 'meals' ? 'text-white' : 'text-gray-400'}`}>
              饮食
            </span>
          </button>

          <button
            onClick={() => setActiveTab('bp')}
            className={`flex-1 min-w-[80px] flex flex-col items-center p-4 rounded-2xl transition-all duration-300 ${activeTab === 'bp'
                ? 'bg-gradient-to-r from-purple-500 to-purple-600 shadow-lg shadow-purple-500/20'
                : 'bg-dark-surface hover:bg-dark-card'
              }`}
          >
            <Activity className={`w-6 h-6 ${activeTab === 'bp' ? 'text-white' : 'text-gray-400'}`} />
            <span className={`text-sm mt-2 font-medium ${activeTab === 'bp' ? 'text-white' : 'text-gray-400'}`}>
              健康
            </span>
          </button>

          <button
            onClick={() => setActiveTab('meds')}
            className={`flex-1 min-w-[80px] flex flex-col items-center p-4 rounded-2xl transition-all duration-300 ${activeTab === 'meds'
                ? 'bg-gradient-to-r from-pink-500 to-pink-600 shadow-lg shadow-pink-500/20'
                : 'bg-dark-surface hover:bg-dark-card'
              }`}
          >
            <Pill className={`w-6 h-6 ${activeTab === 'meds' ? 'text-white' : 'text-gray-400'}`} />
            <span className={`text-sm mt-2 font-medium ${activeTab === 'meds' ? 'text-white' : 'text-gray-400'}`}>
              药物
            </span>
          </button>
        </div>

        {/* Tab Views Container */}
        <div className="animate-fade-in">
          {activeTab === 'fasting' && (
            <FastingTab
              isFasting={isFasting}
              fastingStart={fastingStart}
              toggleFasting={toggleFasting}
              todayCalories={todayCalories}
            />
          )}

          {activeTab === 'meals' && (
            <MealsTab
              meals={meals}
              setMeals={setMeals}
              todayCalories={todayCalories}
            />
          )}

          {activeTab === 'bp' && (
            <BpTab
              bpRecords={bpRecords}
              setBpRecords={setBpRecords}
            />
          )}

          {activeTab === 'meds' && (
            <MedsTab
              medications={medications}
              setMedications={setMedications}
            />
          )}
        </div>
      </main>

      {/* Bottom Sticky Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 glass border-t border-white/10 pb-safe">
        <div className="flex justify-around py-3">
          <button
            onClick={() => setActiveTab('fasting')}
            className={`flex flex-col items-center p-2 transition-all duration-200 ${activeTab === 'fasting' ? 'text-primary-400 scale-110' : 'text-gray-400 hover:text-gray-300'
              }`}
          >
            <div className={`p-2 rounded-full ${activeTab === 'fasting' ? 'bg-primary-500/10' : ''}`}>
              <Clock size={22} />
            </div>
            <span className="text-xs mt-1 font-medium">断食</span>
          </button>

          <button
            onClick={() => setActiveTab('meals')}
            className={`flex flex-col items-center p-2 transition-all duration-200 ${activeTab === 'meals' ? 'text-primary-400 scale-110' : 'text-gray-400 hover:text-gray-300'
              }`}
          >
            <div className={`p-2 rounded-full ${activeTab === 'meals' ? 'bg-primary-500/10' : ''}`}>
              <Utensils size={22} />
            </div>
            <span className="text-xs mt-1 font-medium">饮食</span>
          </button>

          <button
            onClick={() => setActiveTab('bp')}
            className={`flex flex-col items-center p-2 transition-all duration-200 ${activeTab === 'bp' ? 'text-primary-400 scale-110' : 'text-gray-400 hover:text-gray-300'
              }`}
          >
            <div className={`p-2 rounded-full ${activeTab === 'bp' ? 'bg-primary-500/10' : ''}`}>
              <Activity size={22} />
            </div>
            <span className="text-xs mt-1 font-medium">健康</span>
          </button>

          <button
            onClick={() => setActiveTab('meds')}
            className={`flex flex-col items-center p-2 transition-all duration-200 ${activeTab === 'meds' ? 'text-primary-400 scale-110' : 'text-gray-400 hover:text-gray-300'
              }`}
          >
            <div className={`p-2 rounded-full ${activeTab === 'meds' ? 'bg-primary-500/10' : ''}`}>
              <Pill size={22} />
            </div>
            <span className="text-xs mt-1 font-medium">药物</span>
          </button>
        </div>
      </nav>
    </div>
  );
}