import React from 'react';
import { createRoot } from 'react-dom/client';
const subjectFiles = import.meta.glob('./data/*.json', { eager: true, import: 'default' });
import './styles.css';

// JSON files provide either a question bank or a study guide.
const subjects = Object.entries(subjectFiles)
  .map(([filePath, data]) => {
    const fileName = filePath.split('/').pop().replace(/\.json$/i, '');
    const id = fileName.toLowerCase();
    const name = fileName.replace(/[-_]+/g, ' ').replace(/\b\p{L}/gu, (letter) => letter.toUpperCase());
    return {
      id,
      name,
      questions: Array.isArray(data) ? data : [],
      guide: data.type === 'study-guide' ? data : null,
    };
  })
  .sort((a, b) => a.name.localeCompare(b.name, 'id'));
for (const guide of subjects.filter((subject) => subject.guide?.after)) {
  const previous = subjects.find((subject) => subject.id === guide.guide.after);
  if (!previous || previous === guide) continue;
  subjects.splice(subjects.indexOf(guide), 1);
  subjects.splice(subjects.indexOf(previous) + 1, 0, guide);
}
const STORAGE_KEY = 'bank-soal-state-v1';

function loadState() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; }
  catch { return {}; }
}
function shuffle(items) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
function getSubjectId() {
  const id = window.location.pathname.split('/').filter(Boolean)[0];
  return subjects.some((subject) => subject.id === id) ? id : null;
}

function StudyGuide({ guide }) {
  return (
    <article className="study-guide">
      <p>{guide.intro}</p>
      <nav aria-label="Daftar isi">
        <h2>Daftar isi</h2>
        <ol>
          {guide.sections.map(({ id, title }) => <li key={id}><a href={`#${id}`}>{title}</a></li>)}
        </ol>
      </nav>
      {guide.sections.map(({ id, title, notes, source }) => (
        <section className="question-card" id={id} key={id}>
          <h2>{title}</h2>
          {notes.map((note) => <p className="essay-explanation" key={note}>{note}</p>)}
          <p className="source">Bahan belajar: {source}</p>
        </section>
      ))}
    </article>
  );
}

function App() {
  const [saved, setSaved] = React.useState(loadState);
  const [subjectSearch, setSubjectSearch] = React.useState('');
  const [, rerender] = React.useState(0);
  const subjectId = getSubjectId();
  const subject = subjects.find((item) => item.id === subjectId);
  const isHome = !subject;

  React.useEffect(() => {
    const handleBackForward = () => rerender((value) => value + 1);
    window.addEventListener('popstate', handleBackForward);
    return () => window.removeEventListener('popstate', handleBackForward);
  }, []);
  React.useEffect(() => { localStorage.setItem(STORAGE_KEY, JSON.stringify(saved)); }, [saved]);

  function navigate(path) {
    window.history.pushState({}, '', path);
    rerender((value) => value + 1);
    window.scrollTo(0, 0);
  }
  function orderFor(item) {
    const valid = new Set(item.questions.map((question) => question.id));
    const stored = (saved.orders?.[item.id] || []).filter((id) => valid.has(id));
    const missing = item.questions.filter((question) => !stored.includes(question.id)).map((question) => question.id);
    return [...stored, ...missing].map((id) => item.questions.find((question) => question.id === id)).filter(Boolean);
  }
  function resetCurrentBank() {
    setSaved((state) => ({
      ...state,
      orders: { ...state.orders, [subject.id]: shuffle(subject.questions).map((question) => question.id) },
      answers: { ...state.answers, [subject.id]: {} },
    }));
  }
  function answerQuestion(questionId, optionIndex) {
    setSaved((state) => ({
      ...state,
      answers: {
        ...state.answers,
        [subject.id]: { ...state.answers?.[subject.id], [questionId]: optionIndex },
      },
    }));
  }

  const answers = subject ? (saved.answers?.[subject.id] || {}) : {};
  const orderedQuestions = subject ? orderFor(subject) : [];
  const visibleSubjects = subjects.filter((item) => item.name.toLocaleLowerCase('id').includes(subjectSearch.trim().toLocaleLowerCase('id')));

  return (
    <main className="page">
      <header className="header"><button className="home-link" onClick={() => navigate('/')}>Bank Soal</button></header>

      {isHome ? (
        <section className="content">
          <h1 className="page-title">Mata kuliah</h1>
          <label className="search-label" htmlFor="subject-search">Cari mata kuliah</label>
          <input id="subject-search" className="subject-search" type="search" placeholder="Ketik nama mata kuliah…" value={subjectSearch} onChange={(event) => setSubjectSearch(event.target.value)} />
          <ul className="subject-list">
            {visibleSubjects.map((item) => <li key={item.id}><button className="subject-link" onClick={() => navigate(`/${item.id}`)}><span>{item.name}</span><span className="subject-arrow">›</span></button></li>)}
          </ul>
          {visibleSubjects.length === 0 && <p className="empty-state">Mata kuliah tidak ditemukan.</p>}
        </section>
      ) : (
        <section className="content">
          <button className="back-button" onClick={() => navigate('/')}>← Kembali ke mata kuliah</button>
          <div className="title-row">
            <h1>{subject.name}</h1>
            {subject.questions.length > 0 && <button className="reset-button" onClick={resetCurrentBank}>Reset nomor &amp; jawaban</button>}
          </div>
          {subject.guide ? <StudyGuide guide={subject.guide} /> : orderedQuestions.length === 0 ? <p className="empty-state">Belum ada soal untuk mata kuliah ini.</p> : (
            <ol className="question-list">
              {orderedQuestions.map((question, index) => {
                if (question.type === 'essay') {
                  const revealed = answers[question.id] === true;
                  return (
                    <li className="question-card" key={question.id}>
                      <div className="question-heading"><span className="list-number">{index + 1}.</span><h2>{question.question}</h2></div>
                      <div className="essay-answer">
                        <button className="reset-button" aria-expanded={revealed} onClick={() => answerQuestion(question.id, !revealed)}>{revealed ? 'Sembunyikan pembahasan' : 'Lihat jawaban dan pembahasan'}</button>
                        {revealed && <div className="feedback essay-feedback"><h3>Jawaban dan pembahasan</h3><p className="essay-explanation">{question.explanation}</p><p className="source">Sumber: {question.source}</p></div>}
                      </div>
                    </li>
                  );
                }
                const selected = answers[question.id];
                const answered = selected !== undefined;
                const correct = selected === question.answerIndex;
                return (
                  <li className="question-card" key={question.id}>
                    <div className="question-heading"><span className="list-number">{index + 1}.</span><h2>{question.question}</h2></div>
                    <div className="answer-options" role="group" aria-label={`Pilihan jawaban soal ${index + 1}`}>
                      {question.options.map((option, optionIndex) => {
                        const isCorrectOption = optionIndex === question.answerIndex;
                        const isSelectedWrong = answered && selected === optionIndex && !isCorrectOption;
                        let className = 'answer-option';
                        if (answered && isCorrectOption) className += ' is-correct';
                        else if (isSelectedWrong) className += ' is-wrong';
                        return (
                          <button key={option} className={className} onClick={() => answerQuestion(question.id, optionIndex)}>
                            <span className="letter">{String.fromCharCode(65 + optionIndex)}.</span>
                            <span>{option}</span>
                            {answered && isCorrectOption && <span className="mark">✓ Benar</span>}
                            {isSelectedWrong && <span className="mark">✕ Pilihanmu</span>}
                          </button>
                        );
                      })}
                    </div>
                    {answered && (
                      <div className={`feedback ${correct ? 'feedback-correct' : 'feedback-wrong'}`}>
                        <h3>{correct ? 'Benar!' : 'Salah.'}</h3>
                        <p><strong>Jawaban: {String.fromCharCode(65 + question.answerIndex)}. {question.options[question.answerIndex]}</strong></p>
                        <p>{question.explanation}</p>
                        <p className="source">Sumber: {question.source}</p>
                      </div>
                    )}
                  </li>
                );
              })}
            </ol>
          )}
        </section>
      )}
      <footer>Latihan pribadi</footer>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
