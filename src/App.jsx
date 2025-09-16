// Paso 1: Importar el provider del contexto
import { UserProvider } from './Contexts/UserContext';

// Paso 2: Importar todos los componentes
import Header from './components/Header';
import Input from './components/input';
import Profile from './components/Profile';
import ProfileChild from './components/ProfileChild';
import ProfileGrandchild from './components/ProfileGrandchild';
import Footer from './components/Footer';

function App() {
  return (
    // Paso 3: Agrupar los componentes con el provider
    <UserProvider>
      <Header />
      <Input />
      <Profile />
      <ProfileChild />
      <ProfileGrandchild />
      <Footer />
    </UserProvider>
  );
}

export default App;
