import type { Theme, SxProps, Breakpoint } from '@mui/material/styles';
import Alert from '@mui/material/Alert';
import { stylesMode } from 'src/theme/styles';
import { Logo } from 'src/components/logo';
import { Main } from './main';
import { HeaderSection } from '../core/header-section';
import { LayoutSection } from '../core/layout-section';
import { Box } from '@mui/material';

// ----------------------------------------------------------------------

export type AuthLayoutProps = {
    sx?: SxProps<Theme>;
    children: React.ReactNode;
    header?: {
        sx?: SxProps<Theme>;
    };
};

export function PolicyLayout({ sx, children, header }: AuthLayoutProps) {
    const layoutQuery: Breakpoint = 'md';

    return (
        <LayoutSection
            // headerSection={
            //     <Box sx={{ p: 1, }}>
            //         <Logo />
            //     </Box>
            // }
            /** **************************************
             * Footer
             *************************************** */
            footerSection={null}
            /** **************************************
             * Style
             *************************************** */
            cssVars={{ '--layout-auth-content-width': '420px' }}
            sx={{
                '&::before': {
                    width: 1,
                    height: 1,
                    zIndex: -1,
                    content: "''",
                    opacity: 0.24,
                    position: 'fixed',
                    backgroundSize: 'cover',
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'center center',
                    backgroundImage: `url(/assets/background/overlay.jpg)`,
                    [stylesMode.dark]: { opacity: 0.08 },
                },
                ...sx,
            }}
        >
            <Main layoutQuery={layoutQuery}>{children}</Main>
        </LayoutSection>
    );
}
