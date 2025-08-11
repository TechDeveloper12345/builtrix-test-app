import 'src/global.css';
import { Router } from 'src/routes/sections';
import { useScrollToTop } from 'src/hooks/use-scroll-to-top';
import { ThemeProvider } from 'src/theme/theme-provider';
import { useAuthStore } from './redux/feature/authSlice';
import { setToken } from './service/axiosClient';


// ----------------------------------------------------------------------

export default function App() {
  const { loginAdminInfo } = useAuthStore();
  setToken(loginAdminInfo.token);

  useScrollToTop();
  return (
    <ThemeProvider>
      <Router />
    </ThemeProvider>
  );
}
