import './App.css'
import DashboardLayout from './components/DashboardLayout'

function App() {
  return (
    <>
      <DashboardLayout>
        <h1 className="text-3xl font-bold mb-4">Welcome to the Weather Application</h1>
        <p className="text-gray-700">Get the latest weather updates and forecasts for your favorite locations.</p>
      </DashboardLayout>
    </>
  )
}

export default App
