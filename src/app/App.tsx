import { Link, Route, Routes } from 'react-router-dom'

function BootstrapPage() {
  return (
    <main className="mx-auto max-w-xl px-6 py-16">
      <h1 className="text-3xl font-bold text-orange-700">FoodOrder</h1>
      <p className="mt-3 text-slate-600">개발 초기 화면입니다. 음식점 조회, 로그인 및 주문 기능은 아직 구현되지 않았습니다.</p>
    </main>
  )
}

export function App() {
  return (
    <Routes>
      <Route path="/" element={<BootstrapPage />} />
      <Route path="*" element={<main className="mx-auto max-w-xl px-6 py-16"><h1>페이지를 찾을 수 없습니다.</h1><Link className="text-orange-700 underline" to="/">홈으로</Link></main>} />
    </Routes>
  )
}
