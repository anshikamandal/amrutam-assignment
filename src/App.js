import Home from './pages/Home';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Ingredient_List_Pg from './pages/IngredientListPage';
import GeneralInfoPage from './pages/GeneralInfoPage';
import BenifitsPage from './pages/BenifitsPage';
import PropertiesPage from './pages/PropertiesPage';
import OtherPages from './pages/OtherPages';
import OverviewPage from './pages/OverviewPage';


function App() {
  return (

    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/ingredient-list" element={<Ingredient_List_Pg />} />
        <Route path="/add-ingredients" element={<GeneralInfoPage />} />
        <Route path="/add-ingredients/benifits" element={<BenifitsPage />} />
        <Route path="/add-ingredients/benifits/properties" element={<PropertiesPage />} />
        <Route path="/add-ingredients/benifits/properties/other" element={<OtherPages />} />
        <Route path="/add-ingredients/benifits/properties/other/overview" element={<OverviewPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
