import { useState } from 'react'
import MapComponent from './components/Map'
import ReviewMode from './components/ReviewMode'

function App() {
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);

    return (
        <div className="flex h-screen w-screen bg-neutral-900 text-white overflow-hidden">
            {/* Sidebar */}
            <aside className={`bg-neutral-950 border-r border-neutral-800 transition-all duration-300 ${isSidebarOpen ? 'w-80' : 'w-0'}`}>
                <div className="p-4 border-b border-neutral-800 flex justify-between items-center">
                    <h1 className="font-bold text-xl bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">TripAI</h1>
                    <button onClick={() => setIsSidebarOpen(false)} className="text-neutral-400 hover:text-white">&times;</button>
                </div>
                <div className="p-4 space-y-4">
                    <div className="bg-neutral-900 p-3 rounded-lg border border-neutral-800">
                        <label className="block text-xs font-medium text-neutral-400 mb-1">AI Trip Planner</label>
                        <textarea
                            className="w-full bg-neutral-950 border border-neutral-800 rounded p-2 text-sm text-neutral-300 focus:outline-none focus:border-blue-500"
                            placeholder="E.g., 3 days in Kyoto visiting temples..."
                            rows={3}
                        />
                        <button className="mt-2 w-full bg-blue-600 hover:bg-blue-500 text-white py-1 px-3 rounded text-sm font-medium transition-colors">
                            Generate Itinerary
                        </button>
                    </div>
                    {/* Itinerary List Mockup */}
                    <div className="space-y-2">
                        <div className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">Day 1</div>
                        <div className="flex items-center gap-3 p-2 hover:bg-neutral-900 rounded cursor-pointer group">
                            <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                            <div className="text-sm">Tokyo Tower</div>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Main Content (Map) */}
            <main className="flex-1 relative">
                {!isSidebarOpen && (
                    <button
                        onClick={() => setIsSidebarOpen(true)}
                        className="absolute top-4 left-4 z-10 bg-neutral-900/80 backdrop-blur p-2 rounded-md border border-neutral-800 text-white"
                    >
                        Menu
                    </button>
                )}
                <MapComponent />
                <ReviewMode />
            </main>
        </div>
    )
}

export default App
