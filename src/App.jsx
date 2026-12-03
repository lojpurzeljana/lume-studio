import { useEffect } from 'react';
import { getEmployees, getServices } from './services/api';
import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Booking from './components/Booking';
import Footer from './components/Footer';



function App() {
    useEffect(() => {
    async function loadData() {
      try {
        const employees = await getEmployees();
        const services = await getServices();

        console.log('Employees:', employees);
        console.log('Services:', services);
      } catch (error) {
        console.error('API error:', error);
      }
    }

    loadData();
  }, []);
  return (
    <>
      <Navbar />
      <Hero />
      <Services />
      <About />
      <Booking />
      <Footer />
    </>
  );
}

export default App;


