import { Routes, Route } from 'react-router-dom'
import { Layout } from '@/components/layout/Layout'
import { Home } from '@/pages/Home'
import { Cards } from '@/pages/Cards'

function App() {
  return (
    <Layout>
      <Routes>
        <Route
          path="/"
          element={<Home />}
        />
        <Route
          path="/cartas"
          element={<Cards />}
        />
      </Routes>
    </Layout>
  )
}

export default App
