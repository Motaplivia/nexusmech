import Navbar from './components/navbar';

export default function PublicLayout({ children }) {
  return (
    <div className="public-layout">
      <Navbar />
      {children}
    </div>
  );
}
