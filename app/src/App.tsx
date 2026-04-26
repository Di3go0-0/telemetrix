import { RouterProvider } from 'react-router';
import { ThemeProvider } from './Contexts/Theme';
import { AuthProvider } from './Contexts/Auth';
import { router } from './Router';

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <RouterProvider router={router} />
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
