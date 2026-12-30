import { useEffect, useState } from 'react';
import AuthView from './components/AuthView';
import LandingView from './components/LandingView';
import WorkspaceShell from './components/WorkspaceShell';
import ChatView from './components/views/ChatView';
import DashboardView from './components/views/DashboardView';
import DiseaseLabView from './components/views/DiseaseLabView';
import FarmPlanView from './components/views/FarmPlanView';
import FinanceView from './components/views/FinanceView';
import JournalView from './components/views/JournalView';
import LocalSupportView from './components/views/LocalSupportView';
import MarketView from './components/views/MarketView';
import RentalsView from './components/views/RentalsView';
import SchemesView from './components/views/SchemesView';
import SettingsView from './components/views/SettingsView';
import SoilLabView from './components/views/SoilLabView';
import WeatherView from './components/views/WeatherView';
import {
  DEFAULT_FINANCE,
  DEFAULT_PROFILE,
  INITIAL_CROP_PLANS,
  INITIAL_JOURNAL,
  LANGUAGE_OPTIONS,
} from './data/krishiData';
import type {
  CropPlan,
  FarmTask,
  FarmerProfile,
  FinanceInputs,
  JournalEntry,
  Language,
  RentalDraftRequest,
  ThemeMode,
  ViewId,
} from './types';

const STORAGE_KEY = 'krishi_mithra_redesign_v1';

interface StoredState {
  profile: FarmerProfile;
  plans: Record<string, CropPlan>;
  activeCropId: string;
  journal: JournalEntry[];
  rentalDrafts: RentalDraftRequest[];
  finance: FinanceInputs;
  language: Language;
  theme: ThemeMode;
}

function loadInitialState(): StoredState {
  const defaults: StoredState = {
    profile: DEFAULT_PROFILE,
    plans: INITIAL_CROP_PLANS,
    activeCropId: 'paddy',
    journal: INITIAL_JOURNAL,
    rentalDrafts: [],
    finance: DEFAULT_FINANCE,
    language: 'en',
    theme: 'light',
  };

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as Partial<StoredState>;
    return {
      profile: { ...defaults.profile, ...(parsed.profile ?? {}) },
      plans: parsed.plans ?? defaults.plans,
      activeCropId: parsed.activeCropId ?? defaults.activeCropId,
      journal: Array.isArray(parsed.journal) ? parsed.journal : defaults.journal,
      rentalDrafts: Array.isArray(parsed.rentalDrafts)
        ? parsed.rentalDrafts
        : defaults.rentalDrafts,
      finance: parsed.finance ?? defaults.finance,
      language: LANGUAGE_OPTIONS.some((opt) => opt.id === parsed.language)
        ? (parsed.language as Language)
        : 'en',
      theme:
        parsed.theme === 'dark' || parsed.theme === 'sunset'
          ? parsed.theme
          : 'light',
    };
  } catch {
    return defaults;
  }
}

export default function App() {
  const [view, setView] = useState<ViewId>('landing');
  const [planStartMode, setPlanStartMode] = useState<'active' | 'new'>('active');
  const [isDemo, setIsDemo] = useState(true);
  const [state, setState] = useState<StoredState>(loadInitialState);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = state.theme;
    if (state.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [state.theme]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota or private-mode errors safely.
    }
  }, [state]);

  const activePlan =
    state.plans[state.activeCropId] ??
    state.plans.paddy ??
    Object.values(state.plans)[0];

  const handleToggleTask = (cropId: string, taskId: string) => {
    setState((prev) => {
      const target = prev.plans[cropId];
      if (!target) return prev;
      return {
        ...prev,
        plans: {
          ...prev.plans,
          [cropId]: {
            ...target,
            tasks: target.tasks.map((task) =>
              task.id === taskId ? { ...task, completed: !task.completed } : task
            ),
          },
        },
      };
    });
  };

  const handleAddTask = (cropId: string, task: Omit<FarmTask, 'id'>) => {
    setState((prev) => {
      const target = prev.plans[cropId];
      if (!target) return prev;
      return {
        ...prev,
        plans: {
          ...prev.plans,
          [cropId]: {
            ...target,
            tasks: [...target.tasks, { ...task, id: `task-${Date.now()}` }],
          },
        },
      };
    });
  };

  const handleDeleteTask = (cropId: string, taskId: string) => {
    setState((prev) => {
      const target = prev.plans[cropId];
      if (!target) return prev;
      return {
        ...prev,
        plans: {
          ...prev.plans,
          [cropId]: {
            ...target,
            tasks: target.tasks.filter((task) => task.id !== taskId),
          },
        },
      };
    });
  };

  const handleAddJournal = (entry: Omit<JournalEntry, 'id'>) => {
    setState((prev) => ({
      ...prev,
      journal: [{ ...entry, id: `j-${Date.now()}` }, ...prev.journal],
    }));
  };

  const handleDeleteJournal = (id: string) => {
    setState((prev) => ({
      ...prev,
      journal: prev.journal.filter((entry) => entry.id !== id),
    }));
  };

  const handleSaveRentalDraft = (draft: Omit<RentalDraftRequest, 'id'>) => {
    setState((prev) => ({
      ...prev,
      rentalDrafts: [{ ...draft, id: `rd-${Date.now()}` }, ...prev.rentalDrafts],
    }));
  };

  const handleDeleteRentalDraft = (id: string) => {
    setState((prev) => ({
      ...prev,
      rentalDrafts: prev.rentalDrafts.filter((item) => item.id !== id),
    }));
  };

  const handleResetDemoData = () => {
    setState({
      profile: DEFAULT_PROFILE,
      plans: INITIAL_CROP_PLANS,
      activeCropId: 'paddy',
      journal: INITIAL_JOURNAL,
      rentalDrafts: [],
      finance: DEFAULT_FINANCE,
      language: state.language,
      theme: state.theme,
    });
  };

  const handleCreatePlan = (newPlan: CropPlan) => {
    setState((prev) => ({
      ...prev,
      plans: { ...prev.plans, [newPlan.cropId]: newPlan },
      activeCropId: newPlan.cropId,
    }));
    setPlanStartMode('active');
  };

  const handleNavigate = (next: ViewId) => {
    if (next === 'plan') {
      setPlanStartMode('active');
    }
    setView(next);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleOpenNewPlan = () => {
    setPlanStartMode('new');
    setView('plan');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  if (view === 'landing') {
    return (
      <LandingView
        language={state.language}
        onNavigate={(next) => {
          if (next === 'dashboard') {
            setIsDemo(true);
          }
          handleNavigate(next);
        }}
      />
    );
  }

  if (view === 'auth') {
    return (
      <AuthView
        profile={state.profile}
        onStartDemo={() => {
          setIsDemo(true);
          handleNavigate('dashboard');
        }}
        onEnterPreview={(name, districtId) => {
          setIsDemo(false);
          setState((prev) => ({
            ...prev,
            profile: { ...prev.profile, name, districtId, taluk: '' },
          }));
          handleNavigate('dashboard');
        }}
        onBack={() => handleNavigate('landing')}
      />
    );
  }

  const cycleTheme = () => {
    setState((prev) => ({
      ...prev,
      theme:
        prev.theme === 'light'
          ? 'dark'
          : prev.theme === 'dark'
            ? 'sunset'
            : 'light',
    }));
  };

  return (
    <WorkspaceShell
      activeView={view}
      onNavigate={handleNavigate}
      language={state.language}
      onSelectLanguage={(language) => setState((prev) => ({ ...prev, language }))}
      theme={state.theme}
      onToggleTheme={cycleTheme}
      profile={state.profile}
      activeCropName={activePlan.cropName}
      isDemo={isDemo}
      onExitDemo={() => handleNavigate('landing')}
    >
      {view === 'dashboard' && (
        <DashboardView
          language={state.language}
          profile={state.profile}
          onChangeDistrict={(districtId) =>
            setState((prev) => ({
              ...prev,
              profile: {
                ...prev.profile,
                districtId,
                taluk:
                  prev.profile.districtId === districtId
                    ? prev.profile.taluk
                    : '',
              },
            }))
          }
          activePlan={activePlan}
          journal={state.journal}
          onNavigate={handleNavigate}
          onStartNewPlan={handleOpenNewPlan}
        />
      )}

      {view === 'weather' && (
        <WeatherView
          language={state.language}
          profile={state.profile}
          onChangeDistrict={(districtId) =>
            setState((prev) => ({
              ...prev,
              profile: {
                ...prev.profile,
                districtId,
                taluk:
                  prev.profile.districtId === districtId
                    ? prev.profile.taluk
                    : '',
              },
            }))
          }
        />
      )}

      {view === 'plan' && (
        <FarmPlanView
          key={`${planStartMode}-${activePlan.cropId}`}
          plans={state.plans}
          activeCropId={activePlan.cropId}
          initialMode={planStartMode}
          onSelectCrop={(cropId) =>
            setState((prev) => ({ ...prev, activeCropId: cropId }))
          }
          onCreatePlan={handleCreatePlan}
          onToggleTask={handleToggleTask}
          onAddTask={handleAddTask}
          onDeleteTask={handleDeleteTask}
        />
      )}

      {view === 'journal' && (
        <JournalView
          entries={state.journal}
          onAddEntry={handleAddJournal}
          onDeleteEntry={handleDeleteJournal}
        />
      )}

      {view === 'market' && <MarketView />}

      {view === 'disease' && <DiseaseLabView />}

      {view === 'soil' && <SoilLabView />}

      {view === 'support' && <LocalSupportView profile={state.profile} />}

      {view === 'rentals' && (
        <RentalsView
          drafts={state.rentalDrafts}
          onSaveDraft={handleSaveRentalDraft}
          onDeleteDraft={handleDeleteRentalDraft}
        />
      )}

      {view === 'schemes' && <SchemesView />}

      {view === 'finance' && (
        <FinanceView
          finance={state.finance}
          onChangeFinance={(finance) => setState((prev) => ({ ...prev, finance }))}
        />
      )}

      {view === 'chat' && <ChatView profile={state.profile} language={state.language} />}

      {view === 'settings' && (
        <SettingsView
          profile={state.profile}
          onUpdateProfile={(profile) => setState((prev) => ({ ...prev, profile }))}
          language={state.language}
          onSetLanguage={(language) => setState((prev) => ({ ...prev, language }))}
          theme={state.theme}
          onSetTheme={(theme) => setState((prev) => ({ ...prev, theme }))}
          onResetDemoData={handleResetDemoData}
        />
      )}
    </WorkspaceShell>
  );
}
