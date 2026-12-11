import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import AdminLayout from './pages/AdminLayout';
import AdminDashboard from './pages/AdminDashboard';
import Login from './pages/Login';
import ProtectedRoute from './components/ProtectedRoute';
import UserManagement from './pages/UserManagement';
import GalleryPage from './pages/GalleryPage';
import ArchivePage from './pages/ArchivePage';
import ArchiveDetail from './pages/ArchiveDetail';

import GalleryManagement from './pages/GalleryManagement';
import NewsManagement from './pages/NewsManagement';
import SplashScreen from './components/SplashScreen';
import EventsManagement from './pages/EventsManagement';
import ProjectsManagement from './pages/ProjectsManagement';
import ApplicationsManagement from './pages/ApplicationsManagement';
import EventApplicationsManagement from './pages/EventApplicationsManagement';

import NewsDetail from './pages/NewsDetail';
import EventDetail from './pages/EventDetail';
import ProjectDetail from './pages/ProjectDetail';
import { CartProvider } from './context/CartContext';
import ShopPage from './pages/ShopPage';
import ProductDetail from './pages/ProductDetail';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import OrderResultPage from './pages/OrderResultPage';
import ProductsManagement from './pages/ProductsManagement';
import OrdersManagement from './pages/OrdersManagement';
import ArchiveManagement from './pages/ArchiveManagement';

export default function App() {
  return (
    <CartProvider>
      <SplashScreen />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/galeri" element={<GalleryPage />} />
        <Route path="/arsiv" element={<ArchivePage />} />
        <Route path="/arsiv/:id" element={<ArchiveDetail />} />
        <Route path="/haber/:id" element={<NewsDetail />} />
        <Route path="/etkinlik/:id" element={<EventDetail />} />
        <Route path="/proje/:id" element={<ProjectDetail />} />
        <Route path="/magaza" element={<ShopPage />} />
        <Route path="/urun/:id" element={<ProductDetail />} />
        <Route path="/sepet" element={<CartPage />} />
        <Route path="/odeme" element={<CheckoutPage />} />
        <Route path="/siparis-sonuc" element={<OrderResultPage />} />
        
        <Route element={<ProtectedRoute />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="users" element={<UserManagement />} />
          <Route path="gallery" element={<GalleryManagement />} />
          <Route path="news" element={<NewsManagement />} />
          <Route path="events" element={<EventsManagement />} />
          <Route path="event-applications" element={<EventApplicationsManagement />} />
          <Route path="projects" element={<ProjectsManagement />} />
          <Route path="applications" element={<ApplicationsManagement />} />
          <Route path="products" element={<ProductsManagement />} />
          <Route path="orders" element={<OrdersManagement />} />
          <Route path="archive" element={<ArchiveManagement />} />
        </Route>
      </Route>
    </Routes>
    </CartProvider>
  );
}

