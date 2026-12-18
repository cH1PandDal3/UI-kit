import { useState, useEffect } from 'react';
import { Button } from './components/Button/Button';
import { Input } from './components/Input/Input';
import { Form } from './components/Form/Form';
import { Pagination } from './components/Pagination/Pagination';
import { Modal } from './components/Modal/Modal';
import { Route, Link, useRouter } from './components/Route/Router';
import { INITIAL_MATCHES } from './data/matches';

const ITEMS_PER_PAGE = 4;

const EVENTS_LIST = [
  { id: 1, title: 'PGL Major Singapore 2026', prize: '$1,250,000', status: 'Завершён', winner: 'FURIA' },
  { id: 2, title: 'Digital Crusade DraculaN Season 8', prize: '$50,000', status: 'Идёт сейчас', winner: '—' },
  { id: 3, title: 'IEM Kraków 2027 Stage 1', prize: '$1,000,000', status: 'Скоро', winner: '—' },
  { id: 4, title: 'BLAST Bounty 2027 Season 1', prize: '$500,000', status: 'Скоро', winner: '—' },
];

export default function App() {
  const [theme, setTheme] = useState('dark');
  const [matches, setMatches] = useState(INITIAL_MATCHES);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [page, setPage] = useState(1);
  const [selectedMatch, setSelectedMatch] = useState(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const { currentPath, navigate } = useRouter();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const filteredMatches = matches.filter((m) => {
    const query = search.toLowerCase();
    const matchesSearch =
      m.team1.toLowerCase().includes(query) ||
      m.team2.toLowerCase().includes(query) ||
      m.event.toLowerCase().includes(query);
    const matchesStatus = statusFilter === 'ALL' || m.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const totalPages = Math.max(1, Math.ceil(filteredMatches.length / ITEMS_PER_PAGE));
  const currentMatches = filteredMatches.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE
  );

  const handleAddMatch = ({ team1, team2, event }) => {
    const newMatch = {
      id: Date.now(),
      team1,
      tag1: team1.slice(0, 3).toUpperCase(),
      team2,
      tag2: team2.slice(0, 3).toUpperCase(),
      score: 'vs',
      status: 'UPCOMING',
      event,
      format: 'BO3',
      time: 'Добавлено пользователем',
      maps: ['Ожидается вето карт'],
      hltvUrl: 'https://hltv.org',
    };
    setMatches([newMatch, ...matches]);
    setIsAddModalOpen(false);
    setPage(1);
  };
  return (
    <div style={{ minHeight: '100vh' }}>
      <header style={{ backgroundColor: 'var(--bg-secondary)', borderBottom: '1px solid var(--border-color)', padding: '14px 24px' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
            <span style={{ fontWeight: 800, fontSize: '20px', color: 'var(--accent-color)' }}>
              CS2<span style={{ color: 'var(--text-primary)' }}>HUB</span>
            </span>
            <nav style={{ display: 'flex', gap: '8px' }}>
              <Link to="/" onNavigate={navigate}>Матчи</Link>
              <Link to="/events" onNavigate={navigate}>Турниры</Link>
            </nav>
          </div>
          <div style={{ display: 'flex', gap: '10px' }}>
            <Button variant="primary" onClick={() => setIsAddModalOpen(true)}>+ Добавить матч</Button>
            <Button variant="secondary" onClick={toggleTheme}>{theme === 'dark' ? '☀️ Светлая' : '🌙 Тёмная'}</Button>
          </div>
        </div>
      </header>

      <main style={{ maxWidth: '1000px', margin: '0 auto', padding: '24px' }}>
        <Route path="/" currentPath={currentPath}>
          <div style={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '16px', marginBottom: '20px' }}>
            <Input
              label="Поиск по команде или турниру"
              placeholder="Введите название (например: FURIA, NAVI, HEROIC)..."
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            />
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '8px' }}>
              {[
                { id: 'ALL', label: 'Все матчи' },
                { id: 'LIVE', label: '🔴 LIVE' },
                { id: 'UPCOMING', label: 'Предстоящие' },
                { id: 'FINISHED', label: 'Завершённые' },
              ].map((tab) => (
                <Button key={tab.id} variant={statusFilter === tab.id ? 'primary' : 'secondary'} onClick={() => { setStatusFilter(tab.id); setPage(1); }}>
                  {tab.label}
                </Button>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '24px' }}>
            {currentMatches.length === 0 ? (
              <div style={{ padding: '32px', textAlign: 'center', backgroundColor: 'var(--bg-secondary)', borderRadius: '8px', border: '1px solid var(--border-color)', color: 'var(--text-secondary)' }}>
                Матчи не найдены
              </div>
            ) : (
              currentMatches.map((match) => (
                <div
                  key={match.id}
                  onClick={() => setSelectedMatch(match)}
                  style={{
                    backgroundColor: 'var(--bg-secondary)',
                    border: '1px solid var(--border-color)',
                    borderLeft: match.status === 'LIVE' ? '4px solid var(--live-color)' : '1px solid var(--border-color)',
                    borderRadius: '8px',
                    padding: '16px 20px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    cursor: 'pointer',
                    flexWrap: 'wrap',
                    gap: '12px',
                  }}
                >
                  <div style={{ minWidth: '150px' }}>
                    <div style={{ fontSize: '12px', fontWeight: 700, color: match.status === 'LIVE' ? 'var(--live-color)' : 'var(--text-secondary)' }}>{match.time}</div>
                    <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '4px' }}>{match.format}</div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flex: 1, justifyContent: 'center' }}>
                    <span style={{ fontWeight: 600, fontSize: '16px', textAlign: 'right', minWidth: '130px' }}>{match.team1}</span>
                    <span style={{ padding: '4px 12px', borderRadius: '4px', backgroundColor: 'var(--bg-primary)', border: '1px solid var(--border-color)', fontWeight: 700 }}>{match.score}</span>
                    <span style={{ fontWeight: 600, fontSize: '16px', textAlign: 'left', minWidth: '130px' }}>{match.team2}</span>
                  </div>
                  <div style={{ minWidth: '180px', textAlign: 'right' }}>
                    <div style={{ fontSize: '13px', fontWeight: 500 }}>{match.event}</div>
                    <div style={{ fontSize: '12px', color: 'var(--accent-color)', marginTop: '4px' }}>Подробнее →</div>
                  </div>
                </div>
              ))
            )}
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
            <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>Показано {currentMatches.length} из {filteredMatches.length} матчей</span>
            <Pagination totalPages={totalPages} currentPage={page} onPageChange={setPage} />
          </div>
        </Route>

        <Route path="/events" currentPath={currentPath}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {EVENTS_LIST.map((ev) => (
              <div
                key={ev.id}
                style={{
                  backgroundColor: 'var(--bg-secondary)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '8px',
                  padding: '16px 20px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '12px',
                }}
              >
                <div>
                  <div style={{ fontWeight: 700, fontSize: '16px' }}>{ev.title}</div>
                  <div style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '4px' }}>
                    Статус: {ev.status} • Победитель: {ev.winner}
                  </div>
                </div>
                <div style={{ fontWeight: 700, color: 'var(--accent-color)', fontSize: '15px' }}>
                  {ev.prize}
                </div>
              </div>
            ))}
          </div>
        </Route>
      </main>

      <Modal isOpen={Boolean(selectedMatch)} onClose={() => setSelectedMatch(null)} title={selectedMatch ? `${selectedMatch.team1} vs ${selectedMatch.team2}` : ''}>
        {selectedMatch && (
          <div>
            <p>Турнир: <strong>{selectedMatch.event}</strong> ({selectedMatch.format})</p>
            <p style={{ fontSize: '20px', fontWeight: 700 }}>Счёт: {selectedMatch.score}</p>
            <div style={{ marginBottom: '16px' }}>
              {selectedMatch.maps.map((m, i) => (
                <div key={i} style={{ padding: '8px', backgroundColor: 'var(--bg-secondary)', borderRadius: '6px', marginBottom: '6px' }}>{m}</div>
              ))}
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <a href={selectedMatch.hltvUrl} target="_blank" rel="noreferrer" style={{ color: 'var(--accent-color)' }}>Открыть на HLTV.org ↗</a>
              <Button variant="secondary" onClick={() => setSelectedMatch(null)}>Закрыть</Button>
            </div>
          </div>
        )}
      </Modal>

      <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title="Новый матч">
        <Form onSubmit={handleAddMatch} />
      </Modal>
    </div>
  );
}
