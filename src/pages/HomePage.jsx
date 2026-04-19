import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import Background from '../components/Background'

const CATEGORIES = [
  { value: '', label: 'Any Category' },
  { value: '9', label: 'General Knowledge' },
  { value: '10', label: 'Entertainment: Books' },
  { value: '11', label: 'Entertainment: Film' },
  { value: '12', label: 'Entertainment: Music' },
  { value: '13', label: 'Entertainment: Musicals & Theatres' },
  { value: '14', label: 'Entertainment: Television' },
  { value: '15', label: 'Entertainment: Video Games' },
  { value: '16', label: 'Entertainment: Board Games' },
  { value: '17', label: 'Science & Nature' },
  { value: '18', label: 'Science: Computers' },
  { value: '19', label: 'Science: Mathematics' },
  { value: '20', label: 'Mythology' },
  { value: '21', label: 'Sports' },
  { value: '22', label: 'Geography' },
  { value: '23', label: 'History' },
  { value: '24', label: 'Politics' },
  { value: '25', label: 'Art' },
  { value: '26', label: 'Celebrities' },
  { value: '27', label: 'Animals' },
  { value: '28', label: 'Vehicles' },
  { value: '29', label: 'Entertainment: Comics' },
  { value: '30', label: 'Science: Gadgets' },
  { value: '31', label: 'Entertainment: Japanese Anime & Manga' },
  { value: '32', label: 'Entertainment: Cartoon & Animations' },
]

const DIFFICULTIES = [
  { value: '', label: 'Any Difficulty' },
  { value: 'easy', label: 'Easy' },
  { value: 'medium', label: 'Medium' },
  { value: 'hard', label: 'Hard' },
]

const TYPES = [
  { value: '', label: 'Any Type' },
  { value: 'multiple', label: 'Multiple Choice' },
  { value: 'boolean', label: 'True / False' },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.2 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
}

const selectClass =
  'w-full px-4 py-3 rounded-xl font-body text-sm font-medium text-white outline-none transition-all duration-200 cursor-pointer ' +
  'bg-white/[0.06] border border-white/10 hover:border-violet-500/50 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 appearance-none'

const labelClass = 'block text-xs font-display font-semibold uppercase tracking-widest text-violet-300 mb-2'

export default function HomePage() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    amount: 10,
    category: '',
    difficulty: '',
    type: '',
  })

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    sessionStorage.setItem('amount', form.amount)
    sessionStorage.setItem('category', form.category)
    sessionStorage.setItem('difficulty', form.difficulty)
    sessionStorage.setItem('type', form.type)
    navigate('/quiz')
  }

  return (
    <div className="relative min-h-screen flex items-center justify-center px-4 py-16">
      <Background />

      <div className="relative z-10 w-full max-w-lg">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Header */}
          <motion.div variants={itemVariants} className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-violet-500/15 border border-violet-500/25 text-violet-300 text-xs font-display font-semibold uppercase tracking-widest mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
              Trivia Challenge
            </div>
            <h1 className="font-display text-5xl sm:text-6xl font-black tracking-tight leading-none whitespace-nowrap">
              <span className="text-white">Quiz</span>
              <span className="bg-gradient-to-r from-violet-400 to-pink-400 bg-clip-text text-transparent"> Game</span>
            </h1>
            <p className="mt-3 text-white/40 font-body text-sm">
              Configure your quiz and test your knowledge
            </p>
          </motion.div>

          {/* Form Card */}
          <motion.div variants={itemVariants} className="glass-card p-8">
            <form onSubmit={handleSubmit} className="space-y-6">

              {/* Number of Questions */}
              <motion.div variants={itemVariants}>
                <label className={labelClass}>Number of Questions</label>
                <div className="relative">
                  <input
                    type="number"
                    name="amount"
                    min="1"
                    max="50"
                    value={form.amount}
                    onChange={handleChange}
                    className={selectClass + ' pr-12'}
                    style={{ colorScheme: 'dark' }}
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 text-xs font-display font-bold">
                    /50
                  </span>
                </div>
              </motion.div>

              {/* Category */}
              <motion.div variants={itemVariants}>
                <label className={labelClass}>Category</label>
                <div className="relative">
                  <select name="category" value={form.category} onChange={handleChange} className={selectClass + ' pr-10'}>
                    {CATEGORIES.map((c) => (
                      <option key={c.value} value={c.value} className="bg-[#1a1625] text-white">
                        {c.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown />
                </div>
              </motion.div>

              {/* Difficulty + Type side by side */}
              <motion.div variants={itemVariants} className="grid grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Difficulty</label>
                  <div className="relative">
                    <select name="difficulty" value={form.difficulty} onChange={handleChange} className={selectClass + ' pr-8 text-xs'}>
                      {DIFFICULTIES.map((d) => (
                        <option key={d.value} value={d.value} className="bg-[#1a1625] text-white">
                          {d.label}
                        </option>
                      ))}
                    </select>
                    <ChevronDown />
                  </div>
                </div>
                <div>
                  <label className={labelClass}>Type</label>
                  <div className="relative">
                    <select name="type" value={form.type} onChange={handleChange} className={selectClass + ' pr-8 text-xs'}>
                      {TYPES.map((t) => (
                        <option key={t.value} value={t.value} className="bg-[#1a1625] text-white">
                          {t.label}
                        </option>
                      ))}
                    </select>
                    <ChevronDown />
                  </div>
                </div>
              </motion.div>

              {/* Submit */}
              <motion.div variants={itemVariants} className="pt-2">
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-4 rounded-xl font-display font-bold text-base tracking-wide text-white relative overflow-hidden group"
                  style={{
                    background: 'linear-gradient(135deg, #7c5af6, #a855f7)',
                  }}
                >
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    Start Quiz
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </span>
                  <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors duration-200" />
                </motion.button>
              </motion.div>
            </form>
          </motion.div>

          {/* Footer note */}
          <motion.p variants={itemVariants} className="text-center mt-6 text-white/20 text-xs font-body">
            Powered by Open Trivia Database
          </motion.p>
        </motion.div>
      </div>
    </div>
  )
}

function ChevronDown() {
  return (
    <svg
      className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 pointer-events-none"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  )
}
