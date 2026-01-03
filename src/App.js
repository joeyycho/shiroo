import './App.css';

function App() {
  // 샘플 데이터 (나중에 API로 대체)
  const samplePosts = [
    {
      id: 1,
      date: '2024-01-15',
      time: '07:30',
      image: null,
      speech: '오늘 아침도 산책 가고 싶어요! 햇살이 너무 좋아서 기분이 최고예요 🐕'
    },
    {
      id: 2,
      date: '2024-01-14',
      time: '19:45',
      image: null,
      speech: '저녁 산책은 제일 좋아해요. 주인님과 함께 걷는 시간이 행복해요!'
    },
    {
      id: 3,
      date: '2024-01-14',
      time: '08:15',
      image: null,
      speech: '아침 식사 맛있게 먹었어요. 이제 놀 시간이에요!'
    }
  ];

  return (
    <div className="App">
      <header className="app-header">
        <h1 className="app-title">🐾 Shiroo</h1>
        <p className="app-subtitle">강아지의 마음을 들려드립니다</p>
      </header>

      <main className="app-main">
        <div className="posts-container">
          {samplePosts.map((post) => (
            <article key={post.id} className="post-card">
              {/* 날짜와 시각 */}
              <div className="post-header">
                <div className="date-time">
                  <span className="date">{post.date}</span>
                  <span className="time">{post.time}</span>
                </div>
              </div>

              {/* 강아지 사진 */}
              <div className="post-image">
                <div className="image-placeholder">
                  <span className="placeholder-icon">🐕</span>
                  <p className="placeholder-text">강아지 사진</p>
                </div>
              </div>

              {/* 강아지의 말 */}
              <div className="post-speech">
                <div className="speech-bubble">
                  <p className="speech-text">{post.speech}</p>
                </div>
              </div>
            </article>
          ))}

          {/* 무한 스크롤 로딩 인디케이터 */}
          <div className="loading-indicator">
            <div className="spinner"></div>
            <p>더 많은 이야기를 불러오는 중...</p>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
