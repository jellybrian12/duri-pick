import './App.css'

const places = [
  {
    id: 'yeonnam-forest',
    name: '연남동 포레스트',
    region: '연남',
    category: '카페',
    address: '서울특별시 마포구 연남동 239-14',
    description: '연남동 골목에 있는 식물 가득한 카페예요. 넓은 창으로 햇살이 잘 들어와 조용히 쉬어 가기 좋아요.',
    tags: ['조용한', '감성적인', '식물', '데이트'],
  },
  {
    id: 'seongsu-art-factory',
    name: '성수 아트팩토리',
    region: '성수',
    category: '전시·문화',
    address: '서울특별시 성동구 성수이로 78',
    tags: ['감각적인', '트렌디한', '전시'],
  },
  {
    id: 'yeonnam-vintage-house',
    name: '연남 빈티지하우스',
    region: '연남',
    category: '카페',
    address: '서울특별시 마포구 연남로 31',
    tags: ['아늑한', '빈티지', '데이트'],
  },
]



function PlaceList() {
  return (
    <>
      {/* 장소 검색 */}
      <div className="place-search" role="search" aria-label="장소 검색">
        <input type="search" aria-label="장소 이름" placeholder="장소 이름을 검색해 보세요" />
        <button type="button">검색</button>
      </div>
      {/* 카테고리 필터 */}
      <div className="place-filters">
        {/* 지역 필터 */}
        <label>지역
          <select>
            <option>전체 지역</option>
            <option>연남</option>
            <option>성수</option>
          </select>
        </label>
        {/* 카테고리 필터 */}
        <label>카테고리
          <select>
            <option>전체 카테고리</option>
            <option>카페</option>
            <option>전시·문화</option>
          </select>
        </label>
        {/* 분위기 필터 */}
        <div className="mood-options">
          <strong>분위기</strong>
          <span className="active-pill">전체</span>
          <span>조용한</span>
          <span>감성적인</span>
          <span>식물</span>
          <span>데이트</span>
        </div>
      </div>

      {/* 데이트 카드 리스트 */}
      <h1 className="results-heading">검색 결과</h1>
      <ul className="place-grid">
        <li className="place-card">
          <a href='/places/yeonnam-forest'>
            <div className="photo-placeholder card-photo" aria-hidden="true" />
            <div className="card-content">
              <div className="place-labels">
                <span>지역</span>
                <span>카테고리</span>
              </div>
              <h2>장소이름</h2>
              <p className="place-address">주소</p>
              <ul className="place-tags" aria-label="장소 태그">
                <li>태그1</li>
                <li>태그2</li>
                <li>태그3</li>
              </ul>
            </div>
          </a>
        </li>
      </ul>
    </>
  )
}

function PlaceDetail() {
  return (
    <>
      <a className="back-link" href="/places">← 목록으로</a>
      <div className="place-detail">
        <div className="photo-placeholder detail-photo" aria-hidden="true" />
        <div className="place-info">
          <div className="place-labels">
            <span>지역</span>
            <span>카테고리</span>
          </div>
          <h1>장소이름</h1>
          <p className="place-address">주소</p>
          <p>소개글</p>
          <ul className="place-tags" aria-label="장소 태그">
            <li>태그1</li>
            <li>태그2</li>
            <li>태그3</li>
          </ul>
          <div className="map-buttons">
            <button type="button">네이버지도</button>
            <button type="button">카카오맵</button>
          </div>
          <section className="nearby-places" aria-labelledby="nearby-heading">
            <h2 id="nearby-heading">주변 장소 <small>(반경 1km 이내)</small></h2>
            <button type="button">주변 장소 찾기</button>
          </section>
        </div>
      </div>
    </>
  )
}

function App() {
  // /\/$/ 은 정규식표현 , replace(/\/$/, '') 문자열의 마지막에 있는 / 를 제거하는 역할
  const path = window.location.pathname.replace(/\/$/, '')
  const isList = path === '' || path === '/places'
  const place = places.find(({ id }) => path === `/places/${id}`)

  return (
    <div className={isList ? 'place-panel place-panel--list' : 'place-panel'} lang="ko">
      <header className="site-header">
        <a className="site-brand" href="/places">♡ 두리픽</a>
        <nav className="site-nav" aria-label="주 메뉴">
          <a href="/places">홈</a>
          <span>최근 조회</span>
        </nav>
      </header>
      <main className="place-content">
        {isList && <PlaceList />}
        {place && <PlaceDetail />}
      </main>
    </div>
  )
}

export default App
