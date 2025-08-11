
import { Container } from '@mui/material';
import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';
import DashboardPage from 'src/sections/dashboard/dashboard-view';



// ----------------------------------------------------------------------

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {`Dashboard - ${CONFIG.appName}`}</title>
        <meta name="keywords" content="react,material,kit,application,dashboard,admin,template" />
      </Helmet>
      <Container>

        <DashboardPage />
      </Container>
    </>
  );
}
