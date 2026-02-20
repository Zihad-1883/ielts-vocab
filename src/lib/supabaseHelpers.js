import { supabase } from './supabase'

export async function upsertWordStats(wordId, known) {
  try {
    const { data: existing } = await supabase
      .from('word_stats')
      .select('id, correct_count, wrong_count')
      .eq('word_id', wordId)
      .single()

    if (existing) {
      const updates = known
        ? { correct_count: (existing.correct_count || 0) + 1 }
        : { wrong_count: (existing.wrong_count || 0) + 1 }
      await supabase.from('word_stats').update(updates).eq('id', existing.id)
    } else {
      const inserts = known
        ? { word_id: wordId, correct_count: 1, wrong_count: 0 }
        : { word_id: wordId, correct_count: 0, wrong_count: 1 }
      await supabase.from('word_stats').insert(inserts)
    }
  } catch (err) {
    console.warn('Failed to save word stats:', err)
  }
}

export async function saveUserProgress(correctCount, totalCount) {
  try {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return

    await supabase.from('user_progress').insert({
      user_id: user.id,
      correct_count: correctCount,
      total_count: totalCount,
    })
  } catch (err) {
    console.warn('Failed to save user progress:', err)
  }
}
