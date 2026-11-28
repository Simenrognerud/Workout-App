import React, { useState, useEffect } from 'react';
import { Play, Pause, Plus, Trash2, Camera, Clock, Calendar, TrendingUp, RotateCcw} from 'lucide-react';

export default function WorkoutTracker() {
  const [view, setView] = useState('home');
  const [isWorkoutActive, setIsWorkoutActive] = useState(false);
  const [workoutTime, setWorkoutTime] = useState(0);
  const [showWorkoutSelection, setShowWorkoutSelection] = useState(false);
  const [currentWorkout, setCurrentWorkout] = useState({
    exercises: [],
    photos: [],
    startTime: null,
    endTime: null,
    workoutType: null
  });
  const [workoutHistory, setWorkoutHistory] = useState([]);
  const [newExercise, setNewExercise] = useState({ name: '', sets: [] });

  // Timer effect
  useEffect(() => {
    let interval;
    if (isWorkoutActive) {
      interval = setInterval(() => {
        setWorkoutTime(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isWorkoutActive]);

  // Load workout history from memory on mount
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('workoutHistory') || '[]');
    setWorkoutHistory(saved);
  }, []);

  const formatTime = (seconds) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const startWorkout = (workoutType) => {
    setIsWorkoutActive(true);
    setShowWorkoutSelection(false);
    setCurrentWorkout({
      ...currentWorkout,
      startTime: new Date().toISOString(),
      workoutType : workoutType
    });
  };

  const pauseWorkout = () => {
    setIsWorkoutActive(false);
  };

  const addSet = () => {
    setNewExercise({
      ...newExercise,
      sets: [...newExercise.sets, { reps: '', weight: '' }]
    });
  };

  const updateSet = (setIndex, field, value) => {
    const updatedSets = [...newExercise.sets];
    updatedSets[setIndex][field] = value;
    setNewExercise({ ...newExercise, sets: updatedSets });
  };

  const removeSet = (setIndex) => {
    const updatedSets = newExercise.sets.filter((_, i) => i !== setIndex);
    setNewExercise({ ...newExercise, sets: updatedSets });
  };

  const saveExercise = () => {
    if (newExercise.name && newExercise.sets.length > 0) {
      setCurrentWorkout({
        ...currentWorkout,
        exercises: [...currentWorkout.exercises, { ...newExercise, id: Date.now() }]
      });
      setNewExercise({ name: '', sets: [] });
    }
  };

  const removeExercise = (exerciseId) => {
    setCurrentWorkout({
      ...currentWorkout,
      exercises: currentWorkout.exercises.filter(ex => ex.id !== exerciseId)
    });
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setCurrentWorkout({
          ...currentWorkout,
          photos: [...currentWorkout.photos, reader.result]
        });
      };
      reader.readAsDataURL(file);
    }
  };
  //reset started workout
  const resetWorkout = () => {
  setIsWorkoutActive(false);
  setWorkoutTime(0);
  setCurrentWorkout({ exercises: [], photos: [], startTime: null, endTime: null });
  setNewExercise({ name: '', sets: [] });
};

  const finishWorkout = () => {
    if (currentWorkout.exercises.length === 0) {
      alert('Add at least one exercise before finishing!');
      return;
    }

    const completedWorkout = {
      ...currentWorkout,
      endTime: new Date().toISOString(),
      duration: workoutTime,
      id: Date.now()
    };

    const updatedHistory = [completedWorkout, ...workoutHistory];
    setWorkoutHistory(updatedHistory);
    localStorage.setItem('workoutHistory', JSON.stringify(updatedHistory));

    // Reset
    setCurrentWorkout({ exercises: [], photos: [], startTime: null, endTime: null });
    setWorkoutTime(0);
    setIsWorkoutActive(false);
    setView('history');
  };

  const deleteWorkout = (workoutId) => {
    const updatedHistory = workoutHistory.filter(w => w.id !== workoutId);
    setWorkoutHistory(updatedHistory);
    localStorage.setItem('workoutHistory', JSON.stringify(updatedHistory));
  };

  const calculateStats = () => {
    const totalWorkouts = workoutHistory.length;
    const totalTime = workoutHistory.reduce((sum, w) => sum + (w.duration || 0), 0);
    const totalExercises = workoutHistory.reduce((sum, w) => sum + w.exercises.length, 0);
    
    return { totalWorkouts, totalTime, totalExercises };
  };

  const stats = calculateStats();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      {/* Header */}
      <header className="bg-black bg-opacity-30 backdrop-blur-sm border-b border-purple-500 border-opacity-30">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
             Workout Tracker
          </h1>
        </div>
      </header>

      {/* Navigation */}
      <div className="max-w-4xl mx-auto px-4 py-4">
        <div className="flex gap-2 bg-black bg-opacity-30 backdrop-blur-sm rounded-lg p-1">
          <button
            onClick={() => setView('home')}
            className={`flex-1 py-2 px-4 rounded-md transition-all ${
              view === 'home' 
                ? 'bg-purple-600 text-white' 
                : 'text-gray-300 hover:bg-purple-600 hover:bg-opacity-20'
            }`}
          >
            <Clock className="inline w-4 h-4 mr-2" />
            Workout
          </button>
          <button
            onClick={() => setView('history')}
            className={`flex-1 py-2 px-4 rounded-md transition-all ${
              view === 'history' 
                ? 'bg-purple-600 text-white' 
                : 'text-gray-300 hover:bg-purple-600 hover:bg-opacity-20'
            }`}
          >
            <Calendar className="inline w-4 h-4 mr-2" />
            History
          </button>
          <button
            onClick={() => setView('progress')}
            className={`flex-1 py-2 px-4 rounded-md transition-all ${
              view === 'progress' 
                ? 'bg-purple-600 text-white' 
                : 'text-gray-300 hover:bg-purple-600 hover:bg-opacity-20'
            }`}
          >
            <TrendingUp className="inline w-4 h-4 mr-2" />
            Progress
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 pb-8">
        {view === 'home' && (
          <div className="space-y-6">
            {/* Timer Card */}
            <div className="bg-black bg-opacity-40 backdrop-blur-sm rounded-xl p-6 border border-purple-500 border-opacity-30">
              <div className="text-center mb-6">
                <div className="text-6xl font-mono font-bold text-purple-300 mb-4">
                  {formatTime(workoutTime)}
                </div>
                {/* show selection buttons if no workout is active */}
                {!showWorkoutSelection &&(
                  <button 
                    onClick={() => setShowWorkoutSelection(true)}>
                    Start new Workout
                  </button>
                )}

                {
                  showWorkoutSelection && (
                    <div className="flex gap-4 justify-center">
                      <button className="bg-gradient-to-r from-yellow-500 to-orange-600 hover:from-yellow-600 hover:to-orange-700 px-8 py-3 rounded-lg font-semibold flex items-center gap-2 transition-all transform hover:scale-105" onClick ={() => startWorkout('strength')}>Strength
                      </button>
                      <button className="bg-gradient-to-r from-yellow-500 to-orange-600 hover:from-yellow-600 hover:to-orange-700 px-8 py-3 rounded-lg font-semibold flex items-center gap-2 transition-all transform hover:scale-105" onClick ={() => startWorkout('cardio')}>Cardio</button>
                      <button className="bg-gradient-to-r from-yellow-500 to-orange-600 hover:from-yellow-600 hover:to-orange-700 px-8 py-3 rounded-lg font-semibold flex items-center gap-2 transition-all transform hover:scale-105" onClick ={() => startWorkout('flexibility')}>Flexibility</button>
                    </div>
                  )
                }
                  {isWorkoutActive && (
                    <div className="flex gap-4 justify-center">
                      <button
                        onClick={pauseWorkout}
                        className="bg-gradient-to-r from-yellow-500 to-orange-600 hover:from-yellow-600 hover:to-orange-700 px-8 py-3 rounded-lg font-semibold flex items-center gap-2 transition-all transform hover:scale-105"
                      >
                        <Pause className="w-5 h-5" />
                       Pause
                      </button>
                      <button
                        onClick={resetWorkout}
                        className="bg-red-600 hover:bg-red-700 px-8 py-3 rounded-lg font-semibold flex items-center gap-2 transition-all transform hover:scale-105"
                     >
                        <RotateCcw className="w-5 h-5" />
                        Reset Workout
                    </button>
                 </div>
                  )}
              </div>
            </div>

            {/* Add Exercise Form */}
            {currentWorkout.startTime && (
              <div className="bg-black bg-opacity-40 backdrop-blur-sm rounded-xl p-6 border border-purple-500 border-opacity-30">
                <h3 className="text-xl font-semibold mb-4 text-purple-300">Add Exercise</h3>
                <input
                  type="text"
                  placeholder="Exercise name (e.g., Bench Press)"
                  value={newExercise.name}
                  onChange={(e) => setNewExercise({ ...newExercise, name: e.target.value })}
                  className="w-full bg-slate-800 border border-purple-500 border-opacity-30 rounded-lg px-4 py-3 mb-4 focus:outline-none focus:border-purple-500"
                />

                {newExercise.sets.map((set, idx) => (
                  <div key={idx} className="flex gap-2 mb-3">
                    <span className="bg-purple-600 px-3 py-2 rounded-lg font-semibold">
                      {idx + 1}
                    </span>
                    <input
                      type="number"
                      placeholder="Reps"
                      value={set.reps}
                      onChange={(e) => updateSet(idx, 'reps', e.target.value)}
                      className="flex-1 bg-slate-800 border border-purple-500 border-opacity-30 rounded-lg px-4 py-2 focus:outline-none focus:border-purple-500"
                    />
                    <input
                      type="number"
                      placeholder="Weight (kg)"
                      value={set.weight}
                      onChange={(e) => updateSet(idx, 'weight', e.target.value)}
                      className="flex-1 bg-slate-800 border border-purple-500 border-opacity-30 rounded-lg px-4 py-2 focus:outline-none focus:border-purple-500"
                    />
                    <button
                      onClick={() => removeSet(idx)}
                      className="bg-red-600 hover:bg-red-700 px-3 py-2 rounded-lg transition-all"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}

                <div className="flex gap-2">
                  <button
                    onClick={addSet}
                    className="flex-1 bg-purple-600 hover:bg-purple-700 py-2 rounded-lg font-semibold flex items-center justify-center gap-2 transition-all"
                  >
                    <Plus className="w-4 h-4" />
                    Add Set
                  </button>
                  <button
                    onClick={saveExercise}
                    className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 py-2 rounded-lg font-semibold transition-all"
                  >
                    Save Exercise
                  </button>
                </div>
              </div>
            )}

            {/* Current Exercises */}
            {currentWorkout.exercises.length > 0 && (
              <div className="bg-black bg-opacity-40 backdrop-blur-sm rounded-xl p-6 border border-purple-500 border-opacity-30">
                <h3 className="text-xl font-semibold mb-4 text-purple-300">Today's Exercises</h3>
                {currentWorkout.exercises.map((exercise) => (
                  <div key={exercise.id} className="mb-4 bg-slate-800 rounded-lg p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-semibold text-lg">{exercise.name}</h4>
                      <button
                        onClick={() => removeExercise(exercise.id)}
                        className="text-red-400 hover:text-red-300"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    {exercise.sets.map((set, idx) => (
                      <div key={idx} className="text-gray-300 text-sm">
                        Set {idx + 1}: {set.reps} reps × {set.weight} kg
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            )}

            {/* Photo Upload */}
            {currentWorkout.startTime && (
              <div className="bg-black bg-opacity-40 backdrop-blur-sm rounded-xl p-6 border border-purple-500 border-opacity-30">
                <h3 className="text-xl font-semibold mb-4 text-purple-300">Add Photos</h3>
                <label className="cursor-pointer bg-purple-600 hover:bg-purple-700 py-3 px-6 rounded-lg font-semibold flex items-center justify-center gap-2 transition-all">
                  <Camera className="w-5 h-5" />
                  Upload Photo
                  <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
                </label>
                {currentWorkout.photos.length > 0 && (
                  <div className="grid grid-cols-3 gap-2 mt-4">
                    {currentWorkout.photos.map((photo, idx) => (
                      <img key={idx} src={photo} alt={`Workout ${idx + 1}`} className="rounded-lg w-full h-24 object-cover" />
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Finish Workout Button */}
            {currentWorkout.startTime && (
              <button
                onClick={finishWorkout}
                className="w-full bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 py-4 rounded-xl font-bold text-lg transition-all transform hover:scale-105"
              >
                Finish Workout
              </button>
            )}
          </div>
        )}

        {view === 'history' && (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold mb-4 text-purple-300">Workout History</h2>
            {workoutHistory.length === 0 ? (
              <div className="bg-black bg-opacity-40 backdrop-blur-sm rounded-xl p-8 text-center border border-purple-500 border-opacity-30">
                <p className="text-gray-400">No workouts yet. Start your first workout!</p>
              </div>
            ) : (
              workoutHistory.map((workout) => (
                <div key={workout.id} className="bg-black bg-opacity-40 backdrop-blur-sm rounded-xl p-6 border border-purple-500 border-opacity-30">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <p className="text-sm text-gray-400">
                        {new Date(workout.startTime).toLocaleDateString()} at {new Date(workout.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                      <p className="text-purple-300 font-semibold">Duration: {formatTime(workout.duration)}</p>
                    </div>
                    <button
                      onClick={() => deleteWorkout(workout.id)}
                      className="text-red-400 hover:text-red-300"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                  
                  {workout.exercises.map((exercise, idx) => (
                    <div key={idx} className="mb-3 bg-slate-800 rounded-lg p-3">
                      <h4 className="font-semibold mb-1">{exercise.name}</h4>
                      {exercise.sets.map((set, setIdx) => (
                        <div key={setIdx} className="text-sm text-gray-300">
                          Set {setIdx + 1}: {set.reps} reps × {set.weight} kg
                        </div>
                      ))}
                    </div>
                  ))}

                  {workout.photos.length > 0 && (
                    <div className="grid grid-cols-4 gap-2 mt-3">
                      {workout.photos.map((photo, idx) => (
                        <img key={idx} src={photo} alt={`Workout ${idx + 1}`} className="rounded-lg w-full h-20 object-cover" />
                      ))}
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        )}

        {view === 'progress' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold mb-4 text-purple-300">Your Progress</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-gradient-to-br from-purple-600 to-purple-800 rounded-xl p-6 border border-purple-400 border-opacity-30">
                <div className="text-4xl font-bold mb-2">{stats.totalWorkouts}</div>
                <div className="text-purple-200">Total Workouts</div>
              </div>
              
              <div className="bg-gradient-to-br from-pink-600 to-pink-800 rounded-xl p-6 border border-pink-400 border-opacity-30">
                <div className="text-4xl font-bold mb-2">{formatTime(stats.totalTime)}</div>
                <div className="text-pink-200">Time Trained</div>
              </div>
              
              <div className="bg-gradient-to-br from-indigo-600 to-indigo-800 rounded-xl p-6 border border-indigo-400 border-opacity-30">
                <div className="text-4xl font-bold mb-2">{stats.totalExercises}</div>
                <div className="text-indigo-200">Total Exercises</div>
              </div>
            </div>

            {workoutHistory.length > 0 && (
              <div className="bg-black bg-opacity-40 backdrop-blur-sm rounded-xl p-6 border border-purple-500 border-opacity-30">
                <h3 className="text-xl font-semibold mb-4">Recent Activity</h3>
                <div className="space-y-2">
                  {workoutHistory.slice(0, 5).map((workout) => (
                    <div key={workout.id} className="flex justify-between items-center py-2 border-b border-purple-500 border-opacity-20">
                      <div>
                        <div className="font-semibold">{new Date(workout.startTime).toLocaleDateString()}</div>
                        <div className="text-sm text-gray-400">{workout.exercises.length} exercises</div>
                      </div>
                      <div className="text-purple-300 font-semibold">{formatTime(workout.duration)}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}