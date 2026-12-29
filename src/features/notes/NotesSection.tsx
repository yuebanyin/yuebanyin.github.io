import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { useState } from 'react'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { notes } from '@/data/notes'
import { text } from '@/lib/localization'

export function NotesSection() {
  const [selectedIndex, setSelectedIndex] = useState(0)
  const selectedNote = notes[selectedIndex]

  return (
    <section className="section page-width notes-section" id="notes">
      <SectionHeader
        eyebrow="03 — FIELD NOTES"
        title="从实践里留下方法"
        description="从公开工程笔记与已脱敏工作复盘中，挑出可以复用的判断。每条都标明材料性质，并链接回原文。"
      />
      <div className="notes-feature">
        <div className="note-story" id="selected-note" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.article
              className="note-story-content"
              key={selectedNote.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
            >
              <div className="note-story-meta">
                <span className="mono-label">
                  0{selectedIndex + 1} / 0{notes.length}
                </span>
                <span className="note-material">
                  {text(selectedNote.materialType)}
                </span>
              </div>
              <span className="note-topic">{text(selectedNote.topic)}</span>
              <h3>{text(selectedNote.title)}</h3>
              <p className="note-excerpt">{text(selectedNote.excerpt)}</p>
              <ol className="note-pipeline" aria-label="方法流程">
                {selectedNote.diagramSteps.map((step, index) => (
                  <li key={`${selectedNote.id}-${index}`}>
                    <span className="note-pipeline-node">0{index + 1}</span>
                    <strong>{text(step)}</strong>
                  </li>
                ))}
                <span className="note-pipeline-signal" aria-hidden="true" />
              </ol>
              <a
                className="note-source-link"
                href={selectedNote.sourceUrl}
                target="_blank"
                rel="noreferrer"
              >
                {text(selectedNote.sourceLabel)}
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </motion.article>
          </AnimatePresence>
        </div>
        <div className="note-picker" role="group" aria-label="精选笔记">
          <p className="eyebrow">SELECT A NOTE</p>
          {notes.map((note, index) => (
            <button
              className={`note-picker-item${index === selectedIndex ? ' is-active' : ''}`}
              type="button"
              key={note.id}
              aria-pressed={index === selectedIndex}
              aria-controls="selected-note"
              onClick={() => setSelectedIndex(index)}
            >
              <span className="note-picker-index">0{index + 1}</span>
              <span className="note-picker-copy">
                <span className="mono-label">{text(note.topic)}</span>
                <strong>{text(note.title)}</strong>
              </span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </button>
          ))}
          <p className="note-disclosure">
            技术文档内容为个人方法论样例，不代表芯片产品的实施经历。
          </p>
        </div>
      </div>
    </section>
  )
}
