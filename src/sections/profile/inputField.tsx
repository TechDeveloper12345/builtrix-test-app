import { Label, Visibility, VisibilityOff } from "@mui/icons-material";
import { Button, FormControl, IconButton, Input, InputAdornment, InputLabel, OutlinedInput, OutlinedInputProps, TextField, Typography, useTheme } from "@mui/material";
import { styled } from "@mui/material";
import { useField } from "formik";


export const VisuallyHiddenInput = styled('input')({
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    opacity: 0,
    cursor: 'pointer',
    zIndex: 2
});
export function InputField(props: any) {
    const [field, meta] = useField(props);
    return <>
        <FormControl fullWidth>
            <TextField
                fullWidth
                size="medium"
                color='primary'
                {...field}
                {...props}
                error={!!meta.error && meta.touched}
            />
        </FormControl>
        {meta.error && meta.touched ? (
            <Typography variant="body2" color="error" fontSize={14} sx={{ mt: "0 !important" }}>
                {meta.error}
            </Typography>
        ) : (
            ""
        )}
    </>
}

export const SubmitButton = styled(Button)(({ theme }) => ({
    width: '100%',
    [theme.breakpoints.up('md')]: {
        width: 'auto'
    }
})
);
type PasswordFieldProps = OutlinedInputProps & {
    showPassword: boolean;
    setShowPassword: (value: boolean) => void;
};

export function PasswordField({ showPassword, setShowPassword, label, value, name, ...props }: PasswordFieldProps) {

    const [field, meta] = useField(name!);
    return (
        <>
            <FormControl sx={{ mt: 2 }} variant="outlined">
                <InputLabel>{label}</InputLabel>
                <OutlinedInput
                    id="outlined-adornment-password"
                    type={showPassword ? 'text' : 'password'}
                    {...props}
                    label={label}
                    endAdornment={
                        <InputAdornment position="end">
                            <IconButton
                                aria-label={showPassword ? 'hide the password' : 'display the password'}
                                onClick={() => setShowPassword(!showPassword)}
                                edge="end"
                            >
                                {showPassword ? <VisibilityOff /> : <Visibility />}
                            </IconButton>
                        </InputAdornment>
                    }
                />
            </FormControl>
            {meta.error && meta.touched ? (
                <Typography variant="body2" color="error" fontSize={14} marginLeft={.5}>
                    {meta.error}
                </Typography>
            ) : (
                ""
            )}
        </>
    );
}
