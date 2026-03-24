import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import Football from './pages/Football.jsx'
import Rally from './pages/Rally.jsx'
import Athletics from './pages/Athletics.jsx'
import TeamSports from './pages/TeamSports.jsx'
import SchoolEvents from './pages/SchoolEvents.jsx'
import News from './pages/News.jsx'

function NotFound() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-24 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-clay">404</p>
      <h1 className="mt-3 font-display text-3xl font-bold text-ink">That page is off the pitch.</h1>
      <p className="mt-6">
        <Link to="/" className="font-semibold text-forest underline underline-offset-4">
          Back home
        </Link>
      </p>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="football" element={<Football />} />
          <Route path="rally" element={<Rally />} />
          <Route path="athletics" element={<Athletics />} />
          <Route path="team-sports" element={<TeamSports />} />
          <Route path="school-events" element={<SchoolEvents />} />
          <Route path="news" element={<News />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
