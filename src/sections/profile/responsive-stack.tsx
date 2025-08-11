import { Stack, StackProps } from '@mui/material';
import { ResponsiveStyleValue } from '@mui/system';

type ResponsiveStackProps = {
    direction?: ResponsiveStyleValue<'row' | 'column' | 'row-reverse' | 'column-reverse'>;
    spacing?: number;
    justifyContent?: StackProps['justifyContent'];
    mt?: StackProps['mt'];
    p?: StackProps['p'];
    columnGap?: StackProps['columnGap'];
    rowGap?: StackProps['rowGap'];
    paddingRight?: StackProps['paddingRight'];
    children: React.ReactNode;
};

const ResponsiveStack = ({
    children,
    direction = { xs: 'column', sm: 'row' },
    spacing = 3,
    justifyContent,
    mt,
    p,
    columnGap,
    rowGap,
    paddingRight,
}: ResponsiveStackProps) => (
    <Stack
        flexDirection={direction}
        spacing={spacing}
        justifyContent={justifyContent}
        mt={mt}
        p={p}
        columnGap={columnGap}
        rowGap={rowGap}
        paddingRight={paddingRight}
    >
        {children}
    </Stack>
);

export default ResponsiveStack;
