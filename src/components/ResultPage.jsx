import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.06, delayChildren: 0.2 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
}

export default function ResultPage({ correctAnswers, userAnswers, timeTaken, total }) {
  const navigate = useNavigate()
  const score = userAnswers.filter((a, i) => a === correctAnswers[i]).length
  const pct = Math.round((score / total) * 100)
  const [expanded, setExpanded] = useState(null)

  const grade =
    pct >= 90 ? { label: 'Excellent!', color: '#22c55e', emoji: '🏆' }
    : pct >= 70 ? { label: 'Great Job!', color: '#7c5af6', emoji: '🎉' }
    : pct >= 50 ? { label: 'Not Bad!', color: '#f59e0b', emoji: '👍' }
    : { label: 'Keep Practicing', color: '#ef4444', emoji: '📚' }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="w-full max-w-2xl mx-auto"
    >
      {/* Score Card */}
      <motion.div
        variants={itemVariants}
        className="glass-card p-8 mb-6 text-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.3 }}
          className="text-5xl mb-3"
        >
          {grade.emoji}
        </motion.div>
        <h2 className="font-display text-3xl font-black mb-1" style={{ color: grade.color }}>
          {grade.label}
        </h2>
        <p className="text-white/40 text-sm font-body mb-6">
          Time taken: {timeTaken}s
        </p>

        {/* Score ring */}
        <div className="flex items-center justify-center gap-8 mb-6">
          <div className="text-center">
            <div className="font-display text-5xl font-black text-white">{score}</div>
            <div className="text-white/40 text-xs font-body uppercase tracking-widest mt-1">Correct</div>
          </div>
          <div className="w-px h-12 bg-white/10" />
          <div className="text-center">
            <div className="font-display text-5xl font-black text-white/30">{total - score}</div>
            <div className="text-white/40 text-xs font-body uppercase tracking-widest mt-1">Wrong</div>
          </div>
          <div className="w-px h-12 bg-white/10" />
          <div className="text-center">
            <div className="font-display text-5xl font-black" style={{ color: grade.color }}>{pct}%</div>
            <div className="text-white/40 text-xs font-body uppercase tracking-widest mt-1">Score</div>
          </div>
        </div>

        {/* Score bar */}
        <div className="h-2 bg-white/10 rounded-full overflow-hidden">
          <motion.div
            className="h-full rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${pct}%` }}
            transition={{ duration: 1, ease: 'easeOut', delay: 0.5 }}
            style={{ background: `linear-gradient(90deg, #7c5af6, ${grade.color})` }}
          />
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => navigate('/')}
          className="mt-6 px-8 py-3 rounded-xl font-display font-bold text-sm text-white flex items-center gap-2 mx-auto"
          style={{ background: 'linear-gradient(135deg, #7c5af6, #a855f7)' }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
            <path d="M3 3v5h5" />
          </svg>
          Play Again
        </motion.button>
      </motion.div>

      {/* Question Review */}
      <motion.div variants={itemVariants}>
        <h3 className="font-display text-lg font-bold text-white/60 uppercase tracking-widest mb-4 px-1">
          Review Answers
        </h3>
        <div className="space-y-3">
          {correctAnswers.map((correct, i) => {
            const isCorrect = userAnswers[i] === correct
            const isOpen = expanded === i
            return (
              <motion.div
                key={i}
                variants={itemVariants}
                className="glass-card overflow-hidden cursor-pointer"
                onClick={() => setExpanded(isOpen ? null : i)}
              >
                <div className="p-4 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <span
                      className="flex-shrink-0 w-7 h-7 rounded-lg flex items-center justify-center text-xs font-display font-black"
                      style={{
                        background: isCorrect ? 'rgba(34,197,94,0.2)' : 'rgba(239,68,68,0.2)',
                        color: isCorrect ? '#22c55e' : '#ef4444',
                      }}
                    >
                      {isCorrect ? '✓' : '✗'}
                    </span>
                    <span className="text-sm font-body text-white/70 font-medium truncate">
                      Q{i + 1}. {correct}
                    </span>
                  </div>
                  <motion.svg
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                    strokeWidth="2" className="text-white/30 flex-shrink-0"
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </motion.svg>
                </div>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeOut' }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 pb-4 pt-0 space-y-2 border-t border-white/5">
                        <div className="flex gap-2 mt-3">
                          <span className="text-white/40 text-xs font-body">Your answer:</span>
                          <span
                            className="text-xs font-body font-semibold"
                            style={{ color: isCorrect ? '#22c55e' : '#ef4444' }}
                            dangerouslySetInnerHTML={{ __html: userAnswers[i] || '<em>No answer</em>' }}
                          />
                        </div>
                        {!isCorrect && (
                          <div className="flex gap-2">
                            <span className="text-white/40 text-xs font-body">Correct:</span>
                            <span
                              className="text-xs font-body font-semibold text-green-400"
                              dangerouslySetInnerHTML={{ __html: correct }}
                            />
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )
          })}
        </div>
      </motion.div>
    </motion.div>
  )
}
