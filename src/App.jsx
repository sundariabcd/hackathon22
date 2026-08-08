import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import ReminderModal from './components/ReminderModal';
import TaskModal from './components/TaskModal';

import LoginPage from './pages/LoginPage';
import SignUpPage from './pages/SignUpPage';
import HomePage from './pages/HomePage';
import WhatNextPage from './pages/WhatNextPage';
import ProfilePage from './pages/ProfilePage';
import SchedulePage from './pages/SchedulePage';
import TaskEditPage from './pages/TaskEditPage';
import HistoryPage from './pages/HistoryPage';
import AiRecommendationsPage from './pages/AiRecommendationsPage';

import { initialUser, initialTasks } from './data/mockData';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentPage, setCurrentPage] = useState('login');
  
  const [user, setUser] = useState(initialUser);
  const [tasks, setTasks] = useState(initialTasks);

  // Modal States
  const [isReminderOpen, setIsReminderOpen] = useState(false);
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [modalInitialDate, setModalInitialDate] = useState('');

  // Handler: Update User Fixed Routine
  const handleUpdateRoutine = (newRoutine) => {
    setUser(prev => ({ ...prev, routine: newRoutine }));
  };

  // Handler: Add AI Generated Schedule Tasks
  const handleAddGeneratedTasks = (newTasks) => {
    setTasks(prev => [...newTasks, ...prev]);
  };

  // Handler: Toggle Task Done
  const handleToggleTask = (taskId) => {
    setTasks(prev => prev.map(t => t.id === taskId ? { ...t, completed: !t.completed } : t));
  };

  // Handler: Save Task (Create or Update)
  const handleSaveTask = (taskData) => {
    if (editingTask) {
      setTasks(prev => prev.map(t => t.id === editingTask.id ? { ...t, ...taskData } : t));
    } else {
      const newTask = {
        ...taskData,
        id: `t-${Date.now()}`,
        completed: false
      };
      setTasks(prev => [newTask, ...prev]);
    }
    setEditingTask(null);
  };

  // Handler: Delete Task
  const handleDeleteTask = (taskId) => {
    setTasks(prev => prev.filter(t => t.id !== taskId));
  };

  // Handler: Accept Proposed AI Reschedule Plan
  const handleAcceptAiPlan = (proposedPlan) => {
    setTasks(prev => {
      const proposedMap = new Map(proposedPlan.map(p => [p.id, p.proposedTime]));
      return prev.map(t => {
        if (proposedMap.has(t.id)) {
          return { ...t, startTime: proposedMap.get(t.id) };
        }
        return t;
      });
    });
  };

  // Auth Handlers
  const handleLogin = (credentials) => {
    setIsAuthenticated(true);
    setCurrentPage('home');
  };

  const handleRegister = async (newUserData) => {
    try {
        const response = await fetch('http://localhost:8000/api/auth/signup', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(newUserData)
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.detail || 'Signup failed');
        }

        // Use the user returned by the backend
        setUser(prev => ({
            ...prev,
            ...data.user
        }));

        setIsAuthenticated(true);
        setCurrentPage('home');

    } catch (error) {
        console.error('Signup error:', error);
        alert('Signup failed: ' + error.message);
    }
};

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentPage('login');
  };

  // Helper Stats
  const todayStr = new Date().toISOString().split('T')[0];
  const todaysTasks = tasks.filter(t => t.date === todayStr);
  const completedToday = todaysTasks.filter(t => t.completed).length;
  const pendingTodayCount = todaysTasks.length - completedToday;

  // Unauthenticated Auth Routing
  if (!isAuthenticated) {
    if (currentPage === 'signup') {
      return (
        <SignUpPage 
          onRegister={handleRegister}
          onNavigateToLogin={() => setCurrentPage('login')}
        />
      );
    }
    return (
      <LoginPage 
        onLogin={handleLogin}
        onNavigateToSignup={() => setCurrentPage('signup')}
      />
    );
  }

  // Main Authenticated Dashboard Layout
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-indigo-500 selection:text-white">
      
      {/* Top Header Navbar */}
      <Navbar 
        user={user}
        onNavigate={(page) => setCurrentPage(page)}
        currentPage={currentPage}
        taskStats={{ total: todaysTasks.length, completed: completedToday }}
      />

      {/* Body Layout with Left Sidebar & Main Content */}
      <div className="flex-1 max-w-7xl w-full mx-auto flex flex-col lg:flex-row">
        
        {/* Left Sidebar Dashboard */}
        <Sidebar 
          currentPage={currentPage}
          onNavigate={(page) => setCurrentPage(page)}
          onOpenReminder={() => setIsReminderOpen(true)}
          onLogout={handleLogout}
          pendingCount={pendingTodayCount}
        />

        {/* Dynamic Main View Area */}
        <main className="flex-1 p-4 lg:p-8 overflow-y-auto">
          {currentPage === 'home' && (
            <HomePage 
              tasks={tasks}
              onToggleTask={handleToggleTask}
              userRoutine={user.routine}
              onAddGeneratedTasks={handleAddGeneratedTasks}
            />
          )}

          {currentPage === 'what-next' && (
            <WhatNextPage 
              tasks={tasks}
              onNavigate={(page) => setCurrentPage(page)}
            />
          )}

          {currentPage === 'profile' && (
            <ProfilePage 
              user={user}
              onUpdateRoutine={handleUpdateRoutine}
            />
          )}

          {currentPage === 'schedule' && (
            <SchedulePage 
              tasks={tasks}
              onAddTask={(date) => {
                setEditingTask(null);
                setModalInitialDate(date);
                setIsTaskModalOpen(true);
              }}
            />
          )}

          {currentPage === 'task-edit' && (
            <TaskEditPage 
              tasks={tasks}
              onAddTask={(date) => {
                setEditingTask(null);
                setModalInitialDate(date);
                setIsTaskModalOpen(true);
              }}
              onEditTask={(task) => {
                setEditingTask(task);
                setIsTaskModalOpen(true);
              }}
              onDeleteTask={handleDeleteTask}
              onToggleTask={handleToggleTask}
              onAcceptAiPlan={handleAcceptAiPlan}
            />
          )}

          {currentPage === 'history' && (
            <HistoryPage 
              tasks={tasks}
            />
          )}

          {currentPage === 'ai-recommendations' && (
            <AiRecommendationsPage 
              tasks={tasks}
            />
          )}
        </main>

      </div>

      {/* Global Modals */}
      <ReminderModal 
        isOpen={isReminderOpen}
        onClose={() => setIsReminderOpen(false)}
        tasks={tasks}
        onToggleTask={handleToggleTask}
      />

      <TaskModal 
        isOpen={isTaskModalOpen}
        onClose={() => setIsTaskModalOpen(false)}
        onSave={handleSaveTask}
        editingTask={editingTask}
        initialDate={modalInitialDate}
      />

    </div>
  );
}
