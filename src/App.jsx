import { BrowserRouter, Routes, Route } from "react-router-dom";
import Anhatner from "./pages/Anhatner/anhatner";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Anhatner />} />
            </Routes>
        </BrowserRouter>
    )
}

export default App;