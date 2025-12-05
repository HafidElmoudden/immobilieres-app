import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Header } from '@/components/Header/Header';
import { ListPage } from '@/pages/ListPage/ListPage';
import { DetailPage } from '@/pages/DetailPage/DetailPage';
import { FormPage } from '@/pages/FormPage/FormPage';
import '@/styles/globals.css';

export function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<ListPage />} />
        <Route path="/property/:id" element={<DetailPage />} />
        <Route path="/create" element={<FormPage />} />
        <Route path="/edit/:id" element={<FormPage />} />
      </Routes>
    </BrowserRouter>
  );
}
