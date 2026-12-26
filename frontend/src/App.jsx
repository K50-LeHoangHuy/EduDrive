
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from 'react-router-dom'

import MainLayout from './components/layout/MainLayout'
import DocumentsPage from './pages/DocumentsPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route
            index
            element={
              <DocumentsPage
                key="documents"
                type="documents"
              />
            }
          />

          <Route
            path="shared"
            element={
              <DocumentsPage
                key="shared"
                type="shared"
              />
            }
          />

          <Route
            path="recent"
            element={
              <DocumentsPage
                key="recent"
                type="recent"
              />
            }
          />

          <Route
            path="favorites"
            element={
              <DocumentsPage
                key="favorites"
                type="favorites"
              />
            }
          />

          <Route
            path="trash"
            element={
              <DocumentsPage
                key="trash"
                type="trash"
              />
            }
          />

          <Route
            path="settings"
            element={
              <DocumentsPage
                key="settings"
                type="settings"
              />
            }
          />

          <Route
            path="*"
            element={<Navigate to="/" replace />}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
