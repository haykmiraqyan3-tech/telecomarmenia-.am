import { BrowserRouter, Routes, Route } from "react-router-dom";
import Anhatner from "./pages/Anhatner/anhatner";
import AndznakanGrasenyak from "./pages/AndznakanGrasenyak/andznakangrasenyak";
import Arajarkner from "./pages/Arajarkner/Arajarkner";
import Biznes from "./pages/Biznes/biznes";
import Eshop from "./pages/E-Shop/shop";
import Sakagner from "./pages/Sakagner/sakagner";
import Internet from "./pages/internet/internet";
import Tsarautyunner from "./pages/Tsarautyunner/Tsarautyunner";
import Rouming from "./pages/Rouming/rouming";
import ArcancXanutner from "./pages/Arcanc Xanut/arcancXanut";
import Ognutyun from "./pages/Ognutyun/ognutyun";
import Vcharumner from "./pages/Vcharumner/Vcharumner";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Anhatner />} />
                <Route path="/AndznakanGrasenyak" element={<AndznakanGrasenyak />} />
                <Route path="/Arajarkner" element={<Arajarkner />} />
                <Route path="/Biznes" element={<Biznes />} />
                <Route path="/E-Shop" element={<Eshop />} />
                <Route path="/Sakagner" element={<Sakagner />} />
                <Route path="/internet" element={<Internet />} />
                <Route path="/Tsarautyunner" element={<Tsarautyunner />} />
                <Route path="/Rouming" element={<Rouming />} />
                <Route path="/Arcanc Xanut" element={<ArcancXanutner />} />
                <Route path="/Ognutyun" element={<Ognutyun />} />
                <Route path="/Vcharumner" element={<Vcharumner />} />
            </Routes>
        </BrowserRouter>
    )
}

export default App;