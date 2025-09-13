import Navbar from '../Navbar';

export default function NavbarExample() {
  return (
    <div className="h-screen bg-gradient-to-r from-primary to-accent">
      <Navbar />
      <div className="pt-20 p-8">
        <p className="text-white">Navbar example with background for visibility testing</p>
      </div>
    </div>
  );
}