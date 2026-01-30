import { supabase, isSupabaseAvailable, getUserId } from '../lib/supabase';

// ==========================
// QUESTIONS SERVICE
// ==========================

/**
 * Get random questions for a quiz
 * @param {string} objectiveId - e.g., 'ai-1', 'ai-2'
 * @param {number} count - Number of questions to fetch (default 3)
 * @returns {Promise<Array>} Array of question objects
 */
export const getRandomQuestions = async (objectiveId, count = 3) => {
  if (!isSupabaseAvailable()) {
    console.warn('Supabase not available, returning empty array');
    return [];
  }

  try {
    // Get all questions for this objective
    const { data, error } = await supabase
      .from('questions')
      .select('*')
      .eq('objective_id', objectiveId);

    if (error) throw error;

    if (!data || data.length === 0) {
      console.warn(`No questions found for objective: ${objectiveId}`);
      return [];
    }

    // Shuffle and pick random questions
    const shuffled = [...data].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, Math.min(count, shuffled.length));
  } catch (error) {
    console.error('Error fetching questions:', error);
    return [];
  }
};

/**
 * Get all questions for an objective (for admin/review)
 */
export const getAllQuestions = async (objectiveId) => {
  if (!isSupabaseAvailable()) return [];

  try {
    const { data, error } = await supabase
      .from('questions')
      .select('*')
      .eq('objective_id', objectiveId)
      .order('created_at', { ascending: true });

    if (error) throw error;
    return data || [];
  } catch (error) {
    console.error('Error fetching all questions:', error);
    return [];
  }
};

// ==========================
// QUIZ ATTEMPTS SERVICE
// ==========================

/**
 * Save a quiz attempt
 * @param {Object} attemptData - { objectiveId, score, totalQuestions, questionsAsked, userAnswers }
 */
export const saveQuizAttempt = async (attemptData) => {
  if (!isSupabaseAvailable()) {
    console.warn('Supabase not available, cannot save attempt');
    return null;
  }

  const userId = getUserId();

  try {
    const { data, error } = await supabase
      .from('quiz_attempts')
      .insert({
        user_id: userId,
        objective_id: attemptData.objectiveId,
        score: attemptData.score,
        total_questions: attemptData.totalQuestions || 3,
        questions_asked: attemptData.questionsAsked, // Array of question IDs
        user_answers: attemptData.userAnswers // Object { questionId: answerIndex }
      })
      .select()
      .single();

    if (error) throw error;

    // Update user progress
    await updateUserProgress(attemptData.objectiveId, attemptData.score, attemptData.totalQuestions);

    return data;
  } catch (error) {
    console.error('Error saving quiz attempt:', error);
    return null;
  }
};

/**
 * Get user's quiz history for an objective
 */
export const getQuizHistory = async (objectiveId) => {
  if (!isSupabaseAvailable()) return [];

  const userId = getUserId();

  try {
    const { data, error } = await supabase
      .from('quiz_attempts')
      .select('*')
      .eq('user_id', userId)
      .eq('objective_id', objectiveId)
      .order('completed_at', { ascending: false });

    if (error) throw error;
    return data || [];
  } catch (error) {
    console.error('Error fetching quiz history:', error);
    return [];
  }
};

// ==========================
// USER PROGRESS SERVICE
// ==========================

/**
 * Update user progress after quiz attempt
 */
export const updateUserProgress = async (objectiveId, score, totalQuestions) => {
  if (!isSupabaseAvailable()) return null;

  const userId = getUserId();
  const percentage = Math.round((score / totalQuestions) * 100);

  try {
    // Check if progress record exists
    const { data: existing } = await supabase
      .from('user_progress')
      .select('*')
      .eq('user_id', userId)
      .eq('objective_id', objectiveId)
      .single();

    const now = new Date().toISOString();

    if (existing) {
      // Update existing progress
      const newTimesAttempted = (existing.times_attempted || 0) + 1;
      const newBestScore = Math.max(existing.best_score || 0, score);
      
      // Calculate new average
      const oldTotal = (existing.average_score || 0) * (existing.times_attempted || 0);
      const newAverage = ((oldTotal + score) / newTimesAttempted).toFixed(2);

      const { data, error } = await supabase
        .from('user_progress')
        .update({
          times_attempted: newTimesAttempted,
          best_score: newBestScore,
          average_score: parseFloat(newAverage),
          last_attempt_at: now
        })
        .eq('id', existing.id)
        .select()
        .single();

      if (error) throw error;
      return data;
    } else {
      // Create new progress record
      const { data, error } = await supabase
        .from('user_progress')
        .insert({
          user_id: userId,
          objective_id: objectiveId,
          completed: false,
          times_attempted: 1,
          best_score: score,
          average_score: score,
          first_attempt_at: now,
          last_attempt_at: now
        })
        .select()
        .single();

      if (error) throw error;
      return data;
    }
  } catch (error) {
    console.error('Error updating user progress:', error);
    return null;
  }
};

/**
 * Mark objective as completed
 */
export const markObjectiveCompleted = async (objectiveId) => {
  if (!isSupabaseAvailable()) return null;

  const userId = getUserId();
  const now = new Date().toISOString();

  try {
    // Get or create progress record
    const { data: existing } = await supabase
      .from('user_progress')
      .select('*')
      .eq('user_id', userId)
      .eq('objective_id', objectiveId)
      .single();

    if (existing) {
      const { data, error } = await supabase
        .from('user_progress')
        .update({
          completed: true,
          completed_at: now
        })
        .eq('id', existing.id)
        .select()
        .single();

      if (error) throw error;
      return data;
    } else {
      // Create new record
      const { data, error } = await supabase
        .from('user_progress')
        .insert({
          user_id: userId,
          objective_id: objectiveId,
          completed: true,
          completed_at: now
        })
        .select()
        .single();

      if (error) throw error;
      return data;
    }
  } catch (error) {
    console.error('Error marking objective completed:', error);
    return null;
  }
};

/**
 * Get all user progress
 */
export const getUserProgress = async () => {
  if (!isSupabaseAvailable()) return {};

  const userId = getUserId();

  try {
    const { data, error } = await supabase
      .from('user_progress')
      .select('*')
      .eq('user_id', userId);

    if (error) throw error;

    // Convert to object keyed by objective_id for easy lookup
    const progressMap = {};
    (data || []).forEach(item => {
      progressMap[item.objective_id] = item;
    });

    return progressMap;
  } catch (error) {
    console.error('Error fetching user progress:', error);
    return {};
  }
};

/**
 * Get statistics for dashboard
 */
export const getUserStats = async () => {
  if (!isSupabaseAvailable()) return null;

  const userId = getUserId();

  try {
    // Get all progress
    const { data: progress } = await supabase
      .from('user_progress')
      .select('*')
      .eq('user_id', userId);

    // Get all attempts
    const { data: attempts } = await supabase
      .from('quiz_attempts')
      .select('*')
      .eq('user_id', userId);

    const stats = {
      totalObjectives: progress?.length || 0,
      completedObjectives: progress?.filter(p => p.completed).length || 0,
      totalAttempts: attempts?.length || 0,
      averageScore: 0,
      bestPerformingTopic: null,
      weakestTopic: null,
      recentActivity: []
    };

    if (attempts && attempts.length > 0) {
      const totalScore = attempts.reduce((sum, a) => sum + (a.score / a.total_questions * 100), 0);
      stats.averageScore = Math.round(totalScore / attempts.length);

      // Recent activity (last 5 attempts)
      stats.recentActivity = attempts
        .sort((a, b) => new Date(b.completed_at) - new Date(a.completed_at))
        .slice(0, 5);
    }

    if (progress && progress.length > 0) {
      // Find best and weakest topics
      const sorted = [...progress].sort((a, b) => (b.average_score || 0) - (a.average_score || 0));
      stats.bestPerformingTopic = sorted[0];
      stats.weakestTopic = sorted[sorted.length - 1];
    }

    return stats;
  } catch (error) {
    console.error('Error fetching user stats:', error);
    return null;
  }
};

// ==========================
// SETTINGS SERVICE
// ==========================

/**
 * Save user settings
 */
export const saveUserSettings = async (settings) => {
  if (!isSupabaseAvailable()) {
    // Fallback to localStorage
    localStorage.setItem('user-settings', JSON.stringify(settings));
    return settings;
  }

  const userId = getUserId();

  try {
    const { data: existing } = await supabase
      .from('user_settings')
      .select('*')
      .eq('user_id', userId)
      .single();

    if (existing) {
      const { data, error } = await supabase
        .from('user_settings')
        .update(settings)
        .eq('user_id', userId)
        .select()
        .single();

      if (error) throw error;
      return data;
    } else {
      const { data, error } = await supabase
        .from('user_settings')
        .insert({
          user_id: userId,
          ...settings
        })
        .select()
        .single();

      if (error) throw error;
      return data;
    }
  } catch (error) {
    console.error('Error saving settings:', error);
    // Fallback to localStorage
    localStorage.setItem('user-settings', JSON.stringify(settings));
    return settings;
  }
};

/**
 * Get user settings
 */
export const getUserSettings = async () => {
  if (!isSupabaseAvailable()) {
    // Fallback to localStorage
    const saved = localStorage.getItem('user-settings');
    return saved ? JSON.parse(saved) : null;
  }

  const userId = getUserId();

  try {
    const { data, error } = await supabase
      .from('user_settings')
      .select('*')
      .eq('user_id', userId)
      .single();

    if (error && error.code !== 'PGRST116') throw error; // PGRST116 = not found
    return data;
  } catch (error) {
    console.error('Error fetching settings:', error);
    return null;
  }
};
