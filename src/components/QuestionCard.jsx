import { motion } from 'framer-motion'

const variants = {
  enter: (dir) => ({
    x: dir > 0 ? 80 : -80,
    opacity: 0,
    scale: 0.97,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
  },
  exit: (dir) => ({
    x: dir > 0 ? -80 : 80,
    opacity: 0,
    scale: 0.97,
    transition: { duration: 0.25, ease: [0.55, 0, 1, 0.45] },
  }),
}

const optionLetters = ['A', 'B', 'C', 'D']

export default function QuestionCard({ question, options, selected, onSelect, index, total, direction }) {
  return (
    <motion.div
      key={index}
      custom={direction}
      variants={variants}
      initial="enter"
      animate="center"
      exit="exit"
      className="w-full"
    >
      {/* Progress bar */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <span className="text-violet-400 text-xs font-display font-bold uppercase tracking-widest">
            Question {index + 1}
          </span>
          <span className="text-white/30 text-xs font-body">
            {index + 1} / {total}
          </span>
        </div>
        <div className="h-1 bg-white/10 rounded-full overflow-hidden">
          <motion.div
            className="h-full rounded-full"
            style={{ background: 'linear-gradient(90deg, #7c5af6, #a855f7)' }}
            initial={{ width: `${(index / total) * 100}%` }}
            animate={{ width: `${((index + 1) / total) * 100}%` }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          />
        </div>
      </div>

      {/* Question */}
      <div
        className="mb-6 p-5 rounded-xl"
        style={{ background: 'rgba(124,90,246,0.08)', border: '1px solid rgba(124,90,246,0.2)' }}
      >
        <p
          className="font-body text-base font-medium text-white leading-relaxed"
          dangerouslySetInnerHTML={{ __html: question }}
        />
      </div>

      {/* Options */}
      <div className="space-y-3">
        {options.map((option, i) => (
          <motion.button
            key={i}
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.07, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={() => onSelect(option)}
            className={`option-btn flex items-center gap-4 group ${selected === option ? 'selected' : ''}`}
          >
            <span
              className={`flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center text-xs font-display font-black transition-colors duration-200 ${
                selected === option
                  ? 'bg-violet-500 text-white'
                  : 'bg-white/10 text-white/50 group-hover:bg-violet-500/30 group-hover:text-violet-300'
              }`}
            >
              {optionLetters[i]}
            </span>
            <span dangerouslySetInnerHTML={{ __html: option }} />
          </motion.button>
        ))}
      </div>
    </motion.div>
  )
}
