import { Routes, Route } from "react-router-dom";
import HealthLibraryPreview from "./components/home/HealthLibraryPreview";
import HeroCarousel from "./components/home/HeroCarousel";
import TestimonialsCarousel from "./components/home/TestimonialsCarousel";
import Footer from "./components/layout/Footer";
import Navbar from "./components/layout/Navbar";
import StickyContactBar from "./components/layout/StickyContactBar";
import DoctorsPage from "./pages/DoctorsPage";
import DepartmentsPage from "./pages/DepartmentsPage" ;
import PackagesPage from "./pages/PackagesPage";
import HealthLibraryPage from "./pages/HealthLibraryPage";
import DoctorsCarousel from "./components/home/DoctorsCarousel";
import DepartmentCarousel from "./components/home/DepartmentCarousel";
import SearchBarSection from "./components/home/SearchBarSection";
import DoctorDetailPage from "./pages/DoctorDetailPage";
import DepartmentDetailPage from "./pages/DepartmentDetailPage";
// Home page component grouping your homepage sections
const Home = () => (
  <>
    <HeroCarousel />
    <SearchBarSection/>
    <DepartmentCarousel/>
    <DoctorsCarousel/>
    <TestimonialsCarousel />
    <HealthLibraryPreview />
  </>
)

function App() {
  return (
    <>
      <Navbar />
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/doctors" element={<DoctorsPage />} />
        <Route path="/departments" element={<DepartmentsPage />} />
        <Route path="/packages" element={<PackagesPage/>}/>
        <Route path="/health-library" element={<HealthLibraryPage/>}/>
        <Route path="/doctors/:slug" element={<DoctorDetailPage />} />
        <Route path="/departments/:slug" element={<DepartmentDetailPage />} />
        
      </Routes>

      <Footer />
      <StickyContactBar />
    </>
  )
}

export default App