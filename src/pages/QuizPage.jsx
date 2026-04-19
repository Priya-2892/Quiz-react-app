import { useState, useEffect, useCallback, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import Background from '../components/Background'
import QuestionCard from '../components/QuestionCard'
import ResultPage from '../components/ResultPage'
import Timer from '../components/Timer'
import { fetchQuestions } from '../utils/triviaApi'

function shuffleArray(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export default function QuizPage() {
  const navigate = useNavigate()
  const [questions, setQuestions] = useState([])
  const [options, setOptions] = useState([])
  const [correctAnswers, setCorrectAnswers] = useState([])
  const [userAnswers, setUserAnswers] = useState([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const [loading, setLoading] = useState(true)
  const [loadingMsg, setLoadingMsg] = useState('Fetching questions…')
  const [error, setError] = useState(null)
  const [done, setDone] = useState(false)
  const [timeTaken, setTimeTaken] = useState(0)
  const timeRef = useRef(0)
  const hasFetched = useRef(false)

  const amount = sessionStorage.getItem('amount') || 10
  const category = sessionStorage.getItem('category') || ''
  const difficulty = sessionStorage.getItem('difficulty') || ''
  const type = sessionStorage.getItem('type') || ''

  const loadQuestions = useCallback(async () => {
    setLoading(true)
    setError(null)
    setLoadingMsg('Fetching questions…')

    let cancelled = false

    // Show friendly status messages while retries happen
    const t1 = setTimeout(() => {
      if (!cancelled) setLoadingMsg('Rate limited — retrying shortly…')
    }, 3500)
    const t2 = setTimeout(() => {
      if (!cancelled) setLoadingMsg('Almost there, waiting on the API…')
    }, 9000)

    try {
      const results = await fetchQuestions({ amount, category, difficulty, type })
      clearTimeout(t1)
      clearTimeout(t2)
      if (cancelled) return

      const answers = results.map((q) => decodeURIComponent(q.correct_answer))
      const allOpts = results.map((q) => {
        const opts = [
          decodeURIComponent(q.correct_answer),
          ...q.incorrect_answers.map((a) => decodeURIComponent(a)),
        ].filter((o) => o !== 'undefined')
        return shuffleArray(opts)
      })
      setQuestions(results)
      setCorrectAnswers(answers)
      setOptions(allOpts)
      setUserAnswers(new Array(results.length).fill(''))
      setLoading(false)
    } catch (err) {
      clearTimeout(t1)
      clearTimeout(t2)
      if (!cancelled) {
        setError(err.message)
        setLoading(false)
      }
    }

    return () => { cancelled = true }
  }, [amount, category, difficulty, type])

  useEffect(() => {
    // Guard against React Strict Mode double-invoke
    if (hasFetched.current) return
    hasFetched.current = true
    loadQuestions()
  }, [loadQuestions])

  const handleTimeUp = useCallback(() => {
    setTimeTaken(timeRef.current)
    setDone(true)
  }, [])

  const handleSelect = (option) => {
    setUserAnswers((prev) => {
      const next = [...prev]
      next[currentIndex] = option
      return next
    })
  }

  const goNext = () => {
    if (currentIndex < questions.length - 1) {
      setDirection(1)
      setCurrentIndex((i) => i + 1)
    } else {
      setTimeTaken(timeRef.current)
      setDone(true)
    }
  }

  const goBack = () => {
    if (currentIndex > 0) {
      setDirection(-1)
      setCurrentIndex((i) => i - 1)
    }
  }

  // Track elapsed time
  useEffect(() => {
    if (loading || done) return
    const interval = setInterval(() => {
      timeRef.current += 1
    }, 1000)
    return () => clearInterval(interval)
  }, [loading, done])

  // ── Loading screen ─────────────────────────────────────────────────────────
  if (loading) {
    return (
      <div className="relative min-h-screen flex items-center justify-center">
        <Background />
        <motion.div
          className="relative z-10 text-center px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div className="flex items-center justify-center gap-2 mb-5">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="w-3 h-3 rounded-full bg-violet-500"
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 0.7, repeat: Infinity, delay: i * 0.15 }}
              />
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.p
              key={loadingMsg}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.3 }}
              className="text-white/40 font-display text-sm uppercase tracking-widest"
            >
              {loadingMsg}
            </motion.p>
          </AnimatePresence>
        </motion.div>
      </div>
    )
  }

  // ── Error screen ───────────────────────────────────────────────────────────
  if (error) {
    return (
      <div className="relative min-h-screen flex items-center justify-center px-4">
        <Background />
        <motion.div
          className="relative z-10 glass-card p-10 text-center max-w-md"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="text-4xl mb-4">⚠️</div>
          <h2 className="font-display text-xl font-bold text-white mb-2">Something went wrong</h2>
          <p className="text-white/50 text-sm font-body mb-6 leading-relaxed">{error}</p>
          <div className="flex gap-3 justify-center">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => {
                hasFetched.current = false
                loadQuestions()
              }}
              className="px-6 py-3 rounded-xl font-display font-bold text-sm text-white border border-violet-500/40 hover:border-violet-500 transition-colors"
            >
              Try Again
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate('/')}
              className="px-6 py-3 rounded-xl font-display font-bold text-sm text-white"
              style={{ background: 'linear-gradient(135deg, #7c5af6, #a855f7)' }}
            >
              Go Back
            </motion.button>
          </div>
        </motion.div>
      </div>
    )
  }

  // ── Quiz / Result screen ───────────────────────────────────────────────────
  return (
    <div className="relative min-h-screen flex flex-col px-4 py-8">
      <Background />

      <div className="relative z-10 w-full max-w-2xl mx-auto flex flex-col flex-1">

        {/* Top bar */}
        {!done && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center justify-between mb-8"
          >
            <button
              onClick={() => navigate('/')}
              className="flex items-center gap-2 text-white/30 hover:text-white/60 transition-colors text-sm font-body"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
              Exit
            </button>

            <Timer duration={30} onTimeUp={handleTimeUp} paused={done} />
          </motion.div>
        )}

        {/* Main content */}
        <AnimatePresence mode="wait" custom={direction}>
          {done ? (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <ResultPage
                correctAnswers={correctAnswers}
                userAnswers={userAnswers}
                timeTaken={timeTaken}
                total={questions.length}
              />
            </motion.div>
          ) : (
            <div key="quiz" className="flex flex-col flex-1">
              <div className="glass-card p-6 sm:p-8 flex-1">
                <AnimatePresence mode="wait" custom={direction}>
                  <QuestionCard
                    key={currentIndex}
                    index={currentIndex}
                    total={questions.length}
                    question={decodeURIComponent(questions[currentIndex].question)}
                    options={options[currentIndex]}
                    selected={userAnswers[currentIndex]}
                    onSelect={handleSelect}
                    direction={direction}
                  />
                </AnimatePresence>
              </div>

              {/* Navigation */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex items-center justify-between mt-4 gap-4"
              >
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={goBack}
                  disabled={currentIndex === 0}
                  className="flex-1 py-3 rounded-xl font-display font-bold text-sm text-white/50 border border-white/10 hover:border-white/20 hover:text-white/70 disabled:opacity-30 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M19 12H5M12 19l-7-7 7-7" />
                  </svg>
                  Back
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={goNext}
                  className="flex-1 py-3 rounded-xl font-display font-bold text-sm text-white flex items-center justify-center gap-2"
                  style={{ background: 'linear-gradient(135deg, #7c5af6, #a855f7)' }}
                >
                  {currentIndex === questions.length - 1 ? 'Finish' : 'Next'}
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </motion.button>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
